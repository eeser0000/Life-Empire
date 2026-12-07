const artwork = {
  backgrounds: { Istanbul: 'istanbul.webp' },
  characters: { default: 'avatar.webp' },
  businesses: { Market: 'market.webp', Fabrika: 'factory.webp', Holding: 'holding.webp' },
  properties: { Emlak: 'property.webp' },
};

export function asset(group, key) {
  const file = artwork[group]?.[key];
  return file ? new URL(file, import.meta.url).href : null;
}

export const phoneModels = [
  { name: 'Nova A1', price: 3500, color: '#416887' },
  { name: 'Empire Pro', price: 18000, color: '#bba77d' },
];
