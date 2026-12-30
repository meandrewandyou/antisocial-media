<p align="center">
  <img src="assets/splash-icon.png" width="260" alt="Antisocial Media icon: a drooling head staring at a phone inside a red prohibition sign">
</p>

<h3 align="center">First step for those who can't control the thumb but want to quit social media</h3>

# Antisocial Media

Yes, you still swipe. But the info you get is noticeably heavier than "I've lost my memory so now I can rewatch this
masterpiece" bullshit kind of videos. It burns your doomscrolling energy much faster, reducing your screen time and
raising your chances to win "Who Wants to Be a Millionaire".

<p align="center">
  <img src="docs/screenshots/1_categories.png" width="200" alt="The category list, each with a progress bar">
  <img src="docs/screenshots/2_fact.png" width="200" alt="A fact card with a header and two paragraphs">
  <img src="docs/screenshots/3_days.png" width="200" alt="The day picker: twelve months and the days of the chosen one">
  <img src="docs/screenshots/4_day.png" width="200" alt="One day: who was born and what happened">
</p>

## What's inside

- **3,200 facts in 32 categories**, from space and insects to money and mythology. Each one is a header and two
  paragraphs, so you get to practise reading again.
- **Swipe right to save, left for the next one.** Read one category or everything shuffled.
- **What happened on that day.** Once a day the app greets you with famous births and events of the date. Pick any
  other day in the Days tab.
- **An end.** Every category has a progress bar, and when it's full, you're done. No infinite feed.
- **English and Russian**, light and dark themes, three text sizes.
- **Fully offline.** No account, no ads, no tracking. The app doesn't even ask for internet access.

There are no politics or wars in it. You've had enough of those elsewhere.

## Is it all true?

The facts are checked at about the "Wikipedia" level. Still, no promises that everything here is 100% true. If you find
a mistake, [open an issue](https://github.com/meandrewandyou/antisocial-media/issues).

## Install

Add `https://github.com/meandrewandyou/antisocial-media` in [Obtainium](https://github.com/ImranR98/Obtainium) to get
the app and its updates, or download the APK from
[Releases](https://github.com/meandrewandyou/antisocial-media/releases). Android only.

## Development

Built with Expo, React Native, NativeWind and gluestack-ui. You need Node and Android Studio.

```sh
npm install
npx expo run:android
```

| Command | What it does |
|---|---|
| `npm run facts -- --complete` | Checks the texts in `content/` and rebuilds the database |
| `npm run colors` | Checks that every category's text is readable on its colour |
| `npm run typecheck`, `npm run lint` | Check the code |
| `npm run build:apk` | Builds the release APK into `builds/` |

How to write and add facts is described in [content/README.md](content/README.md).

## Credits

The photos are CC0 or in the public domain; their sources are listed in
[assets/photos/SOURCES.md](assets/photos/SOURCES.md). The fonts are Fira Sans and Literata, under the SIL Open Font
License. The icon is a drawing based on the Wojak meme.

## Licence

[GPL-3.0](LICENSE)
