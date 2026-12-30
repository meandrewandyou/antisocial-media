import { getLocales } from 'expo-localization';
import {
  deleteDatabaseAsync, importDatabaseFromAssetAsync, openDatabaseSync, type SQLiteDatabase,
} from 'expo-sqlite';
import { useSyncExternalStore } from 'react';
import { CATEGORIES } from '@/data/categories';
import { FACTS_VERSION } from '@/data/factsVersion';
import { type Lang, type TKey, translate } from './i18n';

export type Fact = { id: string; cat: string; title: string; body: string };
export type DayItem = { kind: 'b' | 'e'; year: number; name: string; text: string };
export type Prefs = {
  lang: Lang;
  theme: 'system' | 'light' | 'dark';
  textSize: 's' | 'm' | 'l';
  haptics: boolean;
  /** Categories switched off in the mixed feed. */
  muted: string[];
};
type State = {
  prefs: Prefs;
  /** Total facts shipped per category. */
  totals: Record<string, number>;
  seen: ReadonlySet<string>;
  seenCount: Record<string, number>;
  /** Most recent first. */
  saved: readonly string[];
};

// Facts ship read-only and are replaced on content updates; the profile lives in its own
// database, so new content never touches progress.
let facts: SQLiteDatabase;
let user: SQLiteDatabase;
let dayShown: string | undefined;
let catOf = new Map<string, string>();
let state: State;
const listeners = new Set<() => void>();

const set = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};
export const useStore = () => useSyncExternalStore(subscribe, () => state);
export const getState = () => state;

const countSeen = (seen: Iterable<string>) => {
  const out: Record<string, number> = {};
  for (const id of seen) {
    const cat = catOf.get(id);
    if (cat) out[cat] = (out[cat] ?? 0) + 1;
  }
  return out;
};

export async function initStore() {
  if (state) return;
  user = openDatabaseSync('profile.db');
  user.execSync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS seen (id TEXT PRIMARY KEY NOT NULL, at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS saved (id TEXT PRIMARY KEY NOT NULL, at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);
  `);
  const kv = Object.fromEntries(
    user.getAllSync<{ key: string; value: string }>('SELECT key, value FROM kv').map((r) => [r.key, r.value]),
  );

  dayShown = kv.dayShown;

  const name = `facts-${FACTS_VERSION}.db`;
  await importDatabaseFromAssetAsync(name, { assetId: require('../../assets/db/facts.db') });
  facts = openDatabaseSync(name);
  if (kv.factsDb && kv.factsDb !== name) await deleteDatabaseAsync(kv.factsDb).catch(() => {});
  if (kv.factsDb !== name) user.runSync('INSERT OR REPLACE INTO kv VALUES (?, ?)', 'factsDb', name);

  const rows = facts.getAllSync<{ id: string; cat: string }>('SELECT id, cat FROM facts');
  catOf = new Map(rows.map((r) => [r.id, r.cat]));
  const totals: Record<string, number> = {};
  rows.forEach((r) => (totals[r.cat] = (totals[r.cat] ?? 0) + 1));

  const seen = new Set(user.getAllSync<{ id: string }>('SELECT id FROM seen').map((r) => r.id));
  const defaults: Prefs = {
    lang: getLocales()[0]?.languageCode === 'ru' ? 'ru' : 'en',
    theme: 'system', textSize: 'm', haptics: true, muted: [],
  };
  state = {
    prefs: { ...defaults, ...(kv.prefs ? JSON.parse(kv.prefs) : {}) },
    totals,
    seen,
    seenCount: countSeen(seen),
    saved: user.getAllSync<{ id: string }>('SELECT id FROM saved ORDER BY at DESC').map((r) => r.id)
      .filter((id) => catOf.has(id)),
  };
}

export function setPrefs(patch: Partial<Prefs>) {
  const prefs = { ...state.prefs, ...patch };
  user.runSync('INSERT OR REPLACE INTO kv VALUES (?, ?)', 'prefs', JSON.stringify(prefs));
  set({ prefs });
}

const setSeen = (seen: Set<string>) => set({ seen, seenCount: countSeen(seen) });

export function setSaved(id: string, on: boolean) {
  if (on) user.runSync('INSERT OR REPLACE INTO saved VALUES (?, ?)', id, Date.now());
  else user.runSync('DELETE FROM saved WHERE id = ?', id);
  const rest = state.saved.filter((x) => x !== id);
  set({ saved: on ? [id, ...rest] : rest });
}

/** Records a swipe and returns a function that undoes exactly what it changed. */
export function swipe(id: string, save: boolean) {
  const wasSaved = state.saved.includes(id);
  user.runSync('INSERT OR REPLACE INTO seen VALUES (?, ?)', id, Date.now());
  setSeen(new Set(state.seen).add(id));
  if (save && !wasSaved) setSaved(id, true);
  return () => {
    user.runSync('DELETE FROM seen WHERE id = ?', id);
    const seen = new Set(state.seen);
    seen.delete(id);
    setSeen(seen);
    if (save && !wasSaved) setSaved(id, false);
  };
}

/** Marks a category (or everything) unread. Saved facts are kept. */
export function resetProgress(cat?: string) {
  if (!cat) {
    user.runSync('DELETE FROM seen');
    setSeen(new Set());
    return;
  }
  const gone = [...state.seen].filter((id) => catOf.get(id) === cat);
  user.withTransactionSync(() => gone.forEach((id) => user.runSync('DELETE FROM seen WHERE id = ?', id)));
  const drop = new Set(gone);
  setSeen(new Set([...state.seen].filter((id) => !drop.has(id))));
}

export const activeCats = (s: State, cat: string) =>
  cat === 'all' ? CATEGORIES.map((c) => c.id).filter((id) => !s.prefs.muted.includes(id)) : [cat];

/** Unread fact ids for a deck, shuffled. */
export function buildDeck(cat: string): string[] {
  const cats = new Set(activeCats(state, cat));
  const ids = [...catOf].filter(([id, c]) => cats.has(c) && !state.seen.has(id)).map(([id]) => id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}

export function getFacts(ids: readonly string[], lang: Lang): Fact[] {
  if (!ids.length) return [];
  // lang is a closed union, so it is safe to use in column names.
  const rows = facts.getAllSync<Fact>(
    `SELECT id, cat, title_${lang} AS title, body_${lang} AS body FROM facts WHERE id IN (SELECT value FROM json_each(?))`,
    JSON.stringify(ids),
  );
  const byId = new Map(rows.map((r) => [r.id, r]));
  return ids.flatMap((id) => byId.get(id) ?? []);
}

/** Births ('b') and events ('e') of a date, 'MM-DD', oldest first. */
export const getDay = (day: string, lang: Lang) => facts.getAllSync<DayItem>(
  `SELECT kind, year, name_${lang} AS name, text_${lang} AS text FROM days WHERE day = ? ORDER BY year`, day,
);

const two = (n: number) => String(n).padStart(2, '0');
export const monthDay = (d: Date) => `${two(d.getMonth() + 1)}-${two(d.getDate())}`;

/** True once per calendar day of the phone: the first call of a day answers yes and remembers it. */
export function claimToday() {
  const now = new Date();
  const today = `${now.getFullYear()}-${monthDay(now)}`;
  if (dayShown === today) return false;
  dayShown = today;
  user.runSync('INSERT OR REPLACE INTO kv VALUES (?, ?)', 'dayShown', today);
  return true;
}

export function useT() {
  const { prefs } = useStore();
  return (key: TKey, vars?: Record<string, string>) => translate(prefs.lang, key, vars);
}
