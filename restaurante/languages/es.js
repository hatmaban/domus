// Mexican Spanish. Sound files are in audio/es/, named after the keys.
const food = { sopa: ['la sopa', 'soup', 'sopa'], tacos: ['los tacos', 'tacos', 'tacos'], arroz: ['el arroz', 'rice', 'arroz'], feijao: ['los frijoles', 'beans', 'frijoles'], salada: ['la ensalada', 'salad', 'ensalada'], suco: ['el jugo', 'juice', 'jugo'] };
const table = { garfo: ['el tenedor', 'fork'], faca: ['el cuchillo', 'knife'], colher: ['la cuchara', 'spoon'], copo: ['el vaso', 'glass'], prato: ['el plato', 'plate'] };
const many = name => name.startsWith('los ');
export default {
  code: 'es', place: 'Restaurante en México', language: 'Mexican Spanish', model: 'listening/es.tar.gz', decor: 'mexico', welcome: ['¡Hola!', 'Hello!'],
  menu: 'Menú', bill: ['La cuenta', '¡Gracias!'], perfect: '¡Perfecto! Nothing left to practise.', drinkHint: 'Order water, or "un jugo" for juice:',
  food, table,
  ask: name => `¿Dónde ${many(name) ? 'están' : 'está'} ${name}?`,
  tell: name => `${many(name) ? 'Son' : 'Es'} ${name}.`,
  // What you can say: [Spanish, English, sound, the word that gives it away]
  say: { tarde: ['¡Buenas tardes!', 'Good afternoon!', 'l-tarde', 'tardes'], cardapio: ['El menú, por favor.', 'The menu, please.', 'l-cardapio', 'menú'],
    agua: ['Un agua, por favor.', 'A water, please.', 'l-agua', 'agua'], suco: ['Un jugo, por favor.', 'A juice, please.', 'l-suco', 'jugo'], conta: ['La cuenta, por favor.', 'The bill, please.', 'l-conta', 'cuenta'] },
  order: name => `Quisiera ${name}, por favor.`,
  // What Beto says: [Spanish, English]
  beto: {
    entra: ['¡Uy, uy, uy! ¡Aquí estoy!', 'Whoa, whoa! Here I am!'], ola: ['¡Buenas tardes! ¿Cómo está?', 'Good afternoon! How are you?'],
    soy: ['Soy Beto, el mejor mesero del mundo. ¡Y el único aquí!', "I'm Beto, the best waiter in the world. And the only one here!"],
    cardapio: ['Aquí está el menú.', 'Here is the menu.'], reves: ['¡Ay! ¡Está al revés!', "Oh! It's upside down!"],
    querer: ['¿Qué le gustaría comer?', 'What would you like to eat?'], broma: ['¿Zapatos con limón? ¡No, no! ¡Es broma!', "Shoes with lime? No, no! I'm joking!"],
    beber: ['¿Y para tomar?', 'And to drink?'], apetite: ['Aquí tiene. ¡Buen provecho!', 'Here you are. Enjoy your meal!'],
    perdi: ['¿Dónde está todo? ¡Soy un desastre!', "Where is everything? I'm a mess!"], mais: ['¿Algo más?', 'Anything else?'],
    conta: ['Aquí está la cuenta.', 'Here is the bill.'], achis: ['¡Achís! ¡Ay, mi bigote!', 'Achoo! Oh, my moustache!'], tchau: ['¡Muchas gracias! ¡Hasta luego!', 'Thank you very much! See you later!'],
    repetir: ['Perdón, tengo el bigote en las orejas. ¿Me lo repite?', 'Sorry, my moustache is in my ears. Can you repeat that?'],
    orelhas: ['¡Mis orejas están de vacaciones!', 'My ears are on vacation!'], confundo: ['Yo también me confundo.', 'I get mixed up too.'],
    bem1: ['¡Eso!', "That's it!"], bem2: ['¡Excelente!', 'Excellent!'], bem3: ['¡Bravo!', 'Bravo!'], bem4: ['¡Qué bien!', 'How good!']
  }
};
