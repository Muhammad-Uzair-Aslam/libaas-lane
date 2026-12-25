// Every name here must exactly match a name in the Sanity Studio dropdown
// (sanity-studio-schema/product.js → colorNames → options.list). If you add
// a new colour name in the Studio, add its hex code here too, otherwise it
// will fall back to a plain grey swatch on the website.

export const COLOR_HEX_MAP: Record<string, string> = {
  Black: '#1a1a1a',
  White: '#ffffff',
  Ivory: '#efe5d8',
  Cream: '#fdfaf6',
  Beige: '#e3d5c0',
  Grey: '#9a9a9a',
  Charcoal: '#3a3a3a',
  Espresso: '#5a3c2e',
  Brown: '#6f4a37',
  Rust: '#a85a3a',
  Red: '#c0392b',
  Maroon: '#6b2331',
  Wine: '#7a2f3b',
  Pink: '#e8a6c1',
  Blush: '#dda89e',
  'Rose Clay': '#c48a7a',
  Coral: '#e0836a',
  Peach: '#e8b99a',
  Orange: '#e08a3c',
  Mustard: '#c99a3e',
  Gold: '#c9a227',
  Yellow: '#e0c23c',
  Sunflower: '#e0b25c',
  Green: '#3f7d4f',
  Olive: '#6f7a4f',
  Sage: '#9fae94',
  'Bottle Green': '#2f4d3e',
  Emerald: '#2f5d4f',
  'Sea Mint': '#a9c6b8',
  Mint: '#b9dfc8',
  Blue: '#3f6fa8',
  Navy: '#233a5e',
  Sky: '#a9c3d6',
  'Powder Blue': '#b9c9d6',
  Midnight: '#2c2a3e',
  Purple: '#6f4d8f',
  Lilac: '#c9b6d6',
  Champagne: '#d9c3a3',
  Silver: '#c4c4c4',
}

export function hexForColorName(name: string): string {
  return COLOR_HEX_MAP[name] || '#a1a1a1'
}