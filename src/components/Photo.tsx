import { Image } from 'expo-image';
import { memo } from 'react';
import type { Category } from '@/data/categories';
import { PHOTOS, THUMBS } from '@/data/photos';

/** '#RRGGBB' with an opacity from 0 to 1. */
export const alpha = (hex: string, a: number) => hex + Math.round(a * 255).toString(16).padStart(2, '0');

/** Decorative category photo that fills its parent. Sources and licences: assets/photos/SOURCES.md. */
export const Photo = memo(function Photo({ category, small }: { category: Category; small?: boolean }) {
  return <Image source={(small ? THUMBS : PHOTOS)[category.id]} contentFit="cover" style={{ width: '100%', height: '100%' }} accessible={false} />;
});
