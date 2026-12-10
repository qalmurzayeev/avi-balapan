const local = (name) => `./assets/cognition/${name}.webp`;
const object = (name) => `./assets/words/objects/${name}.webp`;

export const pictures = {
  ball: { name: 'Доп', image: object('ball') },
  book: { name: 'Кітап', image: local('book') },
  doll: { name: 'Қуыршақ', image: object('doll') },
  apple: { name: 'Алма', image: object('apple') },
  car: { name: 'Машина', image: local('car') },
  cat: { name: 'Мысық', image: object('cat') },
  dog: { name: 'Ит', image: object('dog') },
  rabbit: { name: 'Қоян', image: local('rabbit') },
  bear: { name: 'Аю', image: local('bear') },
  fox: { name: 'Түлкі', image: local('fox') },
  pear: { name: 'Алмұрт', image: object('pear') },
  banana: { name: 'Банан', image: local('banana') },
  strawberry: { name: 'Құлпынай', image: local('strawberry') },
  orange: { name: 'Апельсин', image: local('orange') },
  carrot: { name: 'Сәбіз', image: object('carrot') },
  cucumber: { name: 'Қияр', image: object('cucumber') },
  tomato: { name: 'Қызанақ', image: local('tomato') },
  cow: { name: 'Сиыр', image: object('cow') },
  horse: { name: 'Жылқы', image: local('horse') },
  wolf: { name: 'Қасқыр', image: local('wolf') },
  flower: { name: 'Гүл', image: object('tulip') },
  tree: { name: 'Ағаш', image: object('oak') },
  table: { name: 'Үстел', shape: true },
  coat: { name: 'Тон', image: local('coat') },
  gloves: { name: 'Қолғап', image: local('gloves') },
  winterhat: { name: 'Жылы бас киім', shape: true },
  shirt: { name: 'Футболка', image: local('shirt') },
  sandals: { name: 'Сандал', image: local('sandals') },
  shorts: { name: 'Шолақ шалбар', image: local('shorts') },
  sunhat: { name: 'Жазғы бас киім', image: local('sunhat') },
  warmboot: { name: 'Қалың етік', image: object('boot') },
  jacket: { name: 'Күртеше', image: object('jacket') },
  rainboots: { name: 'Етік', image: local('rainboots') },
  sweater: { name: 'Жемпір', shape: true },
  swimsuit: { name: 'Шомылу киімі', image: local('swimsuit') },
  dress: { name: 'Жазғы көйлек', image: object('dress') },
  spoon: { name: 'Қасық', image: object('spoon') },
  cup: { name: 'Кесе', image: object('cup') },
  plate: { name: 'Тәрелке', image: object('plate') },
  fork: { name: 'Шанышқы', image: local('fork') },
  teapot: { name: 'Шәйнек', image: object('teapot') },
  knife: { name: 'Пышақ', image: local('knife') },
};

const story = (name, scenes) => scenes.map((alt, index) => ({ image: local(`${name}-${index + 1}`), alt }));

export const cognitionGames = [
  {
    id: 'missing', level: 2, title: 'Жоғалған затты тап', description: 'Суреттерді қарап, жоғалған затты таңда.',
    rounds: [
      { id: 'room', title: 'Бөлмедегі заттар', question: 'Қандай зат жоқ?', items: ['ball', 'book', 'doll', 'apple', 'car'], answer: 'doll', choices: ['apple', 'doll', 'car', 'book'] },
      { id: 'animals', title: 'Жануарлар', question: 'Қай жануар жоғалып кетті?', items: ['cat', 'dog', 'rabbit', 'bear', 'fox'], answer: 'fox', choices: ['fox', 'dog', 'cat', 'bear'] },
      { id: 'fruit', title: 'Жемістер', question: 'Қандай жеміс жоқ?', items: ['apple', 'pear', 'banana', 'strawberry', 'orange'], answer: 'banana', choices: ['strawberry', 'pear', 'banana', 'orange'] },
    ],
  },
  {
    id: 'sort', level: 2, title: 'Ажырату', description: 'Суреттерді екі топқа орналастыр.',
    rounds: [
      { id: 'produce', title: 'Жемістер мен көкөністер', groups: ['Жемістер', 'Көкөністер'], types: ['fruit', 'vegetable'], items: ['apple', 'banana', 'carrot', 'cucumber', 'tomato', 'pear'], answers: [0, 0, 1, 1, 1, 0] },
      { id: 'animals', title: 'Үй және жабайы жануарлар', groups: ['Үй жануарлары', 'Жабайы жануарлар'], types: ['house', 'wild'], items: ['cow', 'horse', 'dog', 'wolf', 'fox', 'bear'], answers: [0, 0, 0, 1, 1, 1] },
      { id: 'living', title: 'Жанды және жансыз заттар', groups: ['Жанды заттар', 'Жансыз заттар'], types: ['living', 'objects'], items: ['flower', 'tree', 'cat', 'ball', 'table', 'book'], answers: [0, 0, 0, 1, 1, 1] },
    ],
  },
  {
    id: 'clothes', level: 2, title: 'Жыл мезгіліне сай киімді таңда', description: 'Үш жыл мезгіліне киім таңда.',
    rounds: [
      { id: 'winter', title: 'Қыс', weather: '❄️', question: 'Қыста қандай киім киеміз?', items: ['shirt', 'coat', 'sandals', 'winterhat', 'shorts', 'gloves'], answers: ['coat', 'gloves', 'winterhat'] },
      { id: 'summer', title: 'Жаз', weather: '☀️', question: 'Жазда қандай киім киеміз?', items: ['gloves', 'sunhat', 'shorts', 'coat', 'shirt', 'warmboot'], answers: ['shirt', 'shorts', 'sunhat'] },
      { id: 'autumn', title: 'Күз', weather: '🍂', question: 'Күзде қандай киім киеміз?', items: ['jacket', 'swimsuit', 'sweater', 'sandals', 'dress', 'rainboots'], answers: ['jacket', 'rainboots', 'sweater'] },
    ],
  },
  {
    id: 'memory', level: 3, title: 'Не өзгерді? Жоғалған затты тап', description: 'Суреттерді 25 секунд есте сақта.',
    rounds: [
      { id: 'toys', title: 'Бөлмедегі заттар', question: 'Қандай зат жоқ?', items: ['apple', 'ball', 'book', 'car', 'doll'], answer: 'ball', choices: ['ball', 'apple', 'book', 'car'] },
      { id: 'animals', title: 'Жануарлар', question: 'Қай жануар жоғалып кетті?', items: ['cat', 'dog', 'rabbit', 'bear', 'fox', 'cow'], answer: 'rabbit', choices: ['rabbit', 'bear', 'cat', 'cow'] },
      { id: 'tableware', title: 'Асүйдегі заттар', question: 'Қандай зат жоқ?', items: ['spoon', 'cup', 'plate', 'fork', 'teapot', 'knife'], answer: 'teapot', choices: ['teapot', 'spoon', 'cup', 'knife'] },
    ],
  },
  {
    id: 'error', level: 3, title: 'Қатені тап', description: 'Сурет пен сөйлемді қарап, қатені түзет.',
    rounds: [
      { id: 'fish', title: 'Балық', image: local('error-fish'), alt: 'Ағаш бұтағында отырған балық', text: 'Балық ағашта өмір сүреді', question: 'Қай жері қате?', choices: ['Балық суда өмір сүреді.', 'Балық ағашта өмір сүреді.', 'Балық аспанда ұшады.'], answer: 0 },
      { id: 'bird', title: 'Құс', image: local('error-bird'), alt: 'Суда жүзіп жүрген құс', text: 'Құс суда балық сияқты өмір сүреді', question: 'Қатені тап', choices: ['Құс суда өмір сүреді.', 'Құс ұшады және ағашқа қонады.', 'Құс жер астында жүреді.'], answer: 1 },
      { id: 'cat', title: 'Мысық', image: local('error-cat'), alt: 'Сүйек кеміріп отырған мысық', text: 'Мысық сүйек жеп отыр', question: 'Бұл сөйлемдегі қатені түзет', choices: ['Мысық сәбіз жейді.', 'Мысық шөп жейді.', 'Ит сүйек кеміреді.'], answer: 2 },
    ],
  },
  {
    id: 'order', level: 3, title: 'Оқиғаны ретімен орналастыр', description: 'Төрт суреттен оқиға құрастыр.',
    rounds: [
      { id: 'wash', title: 'Қол жуу', cards: story('hands', ['Бала қолын сулайды', 'Қолына сабын жағады', 'Қолын сумен шаяды', 'Қолын сүлгімен сүртеді']) },
      { id: 'flower', title: 'Гүл өсіру', cards: story('plant', ['Бала топыраққа тұқым отырғызады', 'Тұқымға су құяды', 'Өсімдік өсе бастайды', 'Әдемі гүл ашылады']) },
      { id: 'morning', title: 'Таңертеңгі дайындық', cards: story('ready', ['Бала төсектен тұрады', 'Беті-қолын жуады', 'Киімін киеді', 'Мектепке шығады']) },
    ],
  },
];
