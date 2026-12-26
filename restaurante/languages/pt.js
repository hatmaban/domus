// Brazilian Portuguese. Sound files are in audio/pt/, named after the keys.
// Beto acts silly here too, but his jokes are only written in Spanish so far.
const food = { sopa: ['a sopa', 'soup', 'sopa'], peixe: ['o peixe', 'fish', 'peixe'], arroz: ['o arroz', 'rice', 'arroz'], feijao: ['o feijão', 'beans', 'feijão'], salada: ['a salada', 'salad', 'salada'], suco: ['o suco', 'juice', 'suco'] };
const table = { garfo: ['o garfo', 'fork'], faca: ['a faca', 'knife'], colher: ['a colher', 'spoon'], copo: ['o copo', 'glass'], prato: ['o prato', 'plate'] };
export default {
  code: 'pt', place: 'Restaurante no Rio', language: 'Brazilian Portuguese', model: '../voice-test/model.tar.gz', decor: 'rio', welcome: ['Bem-vindo!', 'Welcome!'],
  menu: 'Cardápio', bill: ['A conta', 'Obrigado!'], perfect: 'Perfeito! Nothing left to practise.', drinkHint: 'Order water, or "um suco" for juice:',
  food, table,
  ask: name => `Onde está ${name}?`,
  tell: name => `Isso é ${name}.`,
  say: { tarde: ['Boa tarde!', 'Good afternoon!', 'l-tarde', 'tarde'], cardapio: ['O cardápio, por favor.', 'The menu, please.', 'l-cardapio', 'cardápio'],
    agua: ['Uma água, por favor.', 'A water, please.', 'l-agua', 'água'], suco: ['Um suco, por favor.', 'A juice, please.', 'l-suco', 'suco'], conta: ['A conta, por favor.', 'The bill, please.', 'l-conta', 'conta'] },
  order: name => `Eu queria ${name}, por favor.`,
  beto: {
    ola: ['Boa tarde! Tudo bem?', 'Good afternoon! How are you?'], cardapio: ['Aqui está o cardápio.', 'Here is the menu.'], querer: ['O que você vai querer?', 'What would you like?'],
    beber: ['E para beber?', 'And to drink?'], apetite: ['Aqui está. Bom apetite!', 'Here you are. Enjoy your meal!'], mais: ['Mais alguma coisa?', 'Anything else?'],
    conta: ['Aqui está a conta. Obrigado! Até logo!', 'Here is the bill. Thank you! See you soon!'], repetir: ['Desculpe, pode repetir?', 'Sorry, can you repeat that?']
  }
};
