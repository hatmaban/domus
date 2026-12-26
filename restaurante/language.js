// Picks the language: Spanish, unless the address ends in ?lang=pt
const code = new URLSearchParams(location.search).get('lang') === 'pt' ? 'pt' : 'es';
export const L = (await import(`./languages/${code}.js`)).default;
