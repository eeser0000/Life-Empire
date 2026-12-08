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
  {name:'Nova A1',price:3500,description:'Mavi gövde · temel model'},
  {name:'Empire Pro',price:18000,description:'Altın metal gövde · premium model'},
  {name:'Atlas Green X',price:26500,description:'Zümrüt yeşili · cam gövde'},
  {name:'Luna Fold S',price:43500,description:'Gümüş metal · katlanabilir ekran'},
  {name:'Ahenk Mini',price:9900,description:'Grafit gövde · kompakt ekran'},
  {name:'Pera Vision',price:28500,description:'Gümüş çerçeve · geniş ekran'},
  {name:'Ova Arc',price:34200,description:'Zümrüt cam · geniş pil'},
  {name:'Mercek Studio',price:52800,description:'Mor metal · üç kameralı tasarım'},
];
