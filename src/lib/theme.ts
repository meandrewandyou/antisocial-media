import { useColorScheme } from 'react-native';

/** Hex twins of the CSS tokens, for icons and navigation, which cannot take class names. */
export function useColors() {
  const dark = useColorScheme() === 'dark';
  return dark
    ? { dark, bg: '#121113', fg: '#F6F4F1', muted: '#A5A1A8', onPrimary: '#121113' }
    : { dark, bg: '#FFFFFF', fg: '#17151A', muted: '#6A666E', onPrimary: '#FFFFFF' };
}
