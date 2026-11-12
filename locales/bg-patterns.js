// Bulgarian for text the app assembles from parts (numbers, lesson titles).
// Each entry: [pattern for the English text, (match, t) => Bulgarian]; t translates a part.
const lower = (text) => text.charAt(0).toLocaleLowerCase('bg') + text.slice(1);
// Lesson titles appear mid-sentence in lower case ("What are tokens?").
const title = (text, t) => {
  const plain = text.replace(/^(an?|the) /i, '');
  const direct = t(plain);
  if (direct !== plain) return direct;
  const capital = plain.charAt(0).toUpperCase() + plain.slice(1);
  const translated = t(capital);
  return translated !== capital ? lower(translated) : plain;
};
const count = (n, one, many) => `${n} ${Number(n) === 1 ? one : many}`;
// Messages built from a template with {placeholders} (names, numbers the learner typed): the parts are kept as written.
const fromTemplate = ([english, bulgarian]) => {
  const names = [...english.matchAll(/\{(\w+)\}/g)].map((match) => match[1]);
  const source = english.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{\w+\\?\}/g, '(.+?)');
  return [new RegExp(`^${source}$`), (m) => bulgarian.replace(/\{(\w+)\}/g, (whole, name) => m[names.indexOf(name) + 1] ?? whole)];
};
// Python Trail: messages from the Python runner and the robot's world.
const trailTemplates = [
  ['This list has {length} items, so there is no item number {index}. Counting starts at 0.', 'Този списък има {length} елемента, затова няма елемент номер {index}. Броенето започва от 0.'],
  ['{name}() needs {expected} inside its brackets, but got {got}.', '{name}() има нужда от {expected} в скобите си, но получи {got}.'],
  ['“{word}” needs an “if” just above it, lined up the same.', '„{word}“ има нужда от „if“ точно над него, подравнен по същия начин.'],
  ['“{name}” is not a command, so it can’t be used with ( ).', '„{name}“ не е команда, затова не може да се използва със ( ).'],
  ['I don’t know the name “{name}”. Did you mean “{guess}”?', 'Не познавам името „{name}“. Може би имаше предвид „{guess}“?'],
  ['You can’t compare text with a number using “{op}”.', 'Не можеш да сравниш текст с число с „{op}“.'],
  ['{name}() takes nothing inside its brackets.', '{name}() не приема нищо в скобите си.'],
  ['You can’t use “{op}” with these two values.', 'Не можеш да използваш „{op}“ с тези две стойности.'],
  ['I don’t understand the symbol “{symbol}”.', 'Не разбирам символа „{symbol}“.'],
  ['int() can’t turn “{value}” into a number.', 'int() не може да превърне „{value}“ в число.'],
  ['To run a command, add brackets: {name}()', 'За да изпълниш команда, добави скоби: {name}()'],
  ['I don’t know “.{name}” for this value.', 'Не познавам „.{name}“ за тази стойност.'],
  ['“{word}” only works inside a loop.', '„{word}“ работи само вътре в цикъл.'],
  ['I don’t know the name “{name}”.', 'Не познавам името „{name}“.'],
  ['I didn’t expect “{word}” here.', 'Не очаквах „{word}“ тук.'],
  ['{name}() can’t use this value.', '{name}() не може да използва тази стойност.'],
  ['{name}() needs whole numbers.', '{name}() има нужда от цели числа.']
];

export const patterns = [
  [/^Lesson (\d+) \/ (\d+)$/, (m) => `Урок ${m[1]} / ${m[2]}`],
  [/^Step (\d+) of (\d+)$/i, (m) => m[0] === m[0].toUpperCase() ? `СТЪПКА ${m[1]} ОТ ${m[2]}` : `Стъпка ${m[1]} от ${m[2]}`],
  [/^Step (\d+) · (.+)$/i, (m, t) => `${m[0].startsWith('STEP') ? 'СТЪПКА' : 'Стъпка'} ${m[1]} · ${t(m[2])}`],
  [/^Step (\d+)\. (.+)$/, (m, t) => `Стъпка ${m[1]}. ${t(m[2])}`],
  [/^(\d+) of (\d+)$/, (m) => `${m[1]} от ${m[2]}`],
  [/^(\d+) of (\d+) completed$/, (m) => `${m[1]} от ${m[2]} завършени`],
  [/^(\d+) of (\d+) answered$/, (m) => `${m[1]} от ${m[2]} отговорени`],
  [/^(\d+) of (\d+) lessons · (\d+) answered$/, (m) => `${m[1]} от ${m[2]} урока · ${m[3]} отговорени`],
  [/^(\d+) of (\d+) lessons · last result (\d+) \/ (\d+)$/, (m) => `${m[1]} от ${m[2]} урока · последен резултат ${m[3]} / ${m[4]}`],
  [/^(\d+) of (\d+) missions completed$/, (m) => `${m[1]} от ${m[2]} мисии завършени`],
  [/^(\d+) concepts? match(?:es)?$/, (m) => Number(m[1]) === 1 ? '1 понятие съвпада' : `${m[1]} понятия съвпадат`],
  [/^(\d+) concepts · (\d+) checks · (\d+) missions$/, (m) => `${m[1]} понятия · ${m[2]} проверки · ${m[3]} мисии`],
  [/^(\d+) lessons$/, (m) => count(m[1], 'урок', 'урока')],
  [/^A free field guide to AI · (\d+) short lessons$/, (m) => `Безплатен наръчник за ИИ · ${m[1]} кратки урока`],
  [/^Harbor’s (\d+) lessons are laid out the same way\.$/, (m) => `И ${m[1]}-те урока на Harbor са подредени така.`],
  [/^Open all (\d+) lessons$/, (m) => `Отвори всичките ${m[1]} урока`],
  [/^(\d+) questions? left to answer$/, (m) => Number(m[1]) === 1 ? 'Остава 1 въпрос' : `Остават ${m[1]} въпроса`],
  [/^(\d\.\d), (.+)$/, (m, t) => `${m[1]}, ${t(m[2])}`],
  [/^(\d+) \/ (\d+) correct$/, (m) => `${m[1]} / ${m[2]} верни`],
  [/^(\d+) \/ (\d+) MISSIONS · SAVED HERE$/i, (m) => `${m[1]} / ${m[2]} мисии · запазено тук`],
  [/^(\d+) \/ (\d+) missions$/i, (m) => `${m[1]} / ${m[2]} мисии`],
  [/^(\d+) requests? handled$/, (m) => Number(m[1]) === 1 ? '1 обработена заявка' : `${m[1]} обработени заявки`],
  [/^Tokens in flight (\d+) · Nodes (\d+) · Links (\d+)$/, (m) => `Токени в движение ${m[1]} · Възли ${m[2]} · Връзки ${m[3]}`],
  [/^Stage (\d+) \/ 4 · (L\d–L\d) lit$/i, (m) => `Етап ${m[1]} / 4 · ${m[2]} светят`],
  [/^Stage (\d+)$/i, (m) => `Етап ${m[1]}`],
  [/^Mission (\d+)$/, (m) => `Мисия ${m[1]}`],
  [/^Mission (\d+) · (.+)$/, (m, t) => `Мисия ${m[1]} · ${t(m[2])}`],
  [/^Mission (\d+) \/ (\d+) · (.+)$/, (m, t) => `Мисия ${m[1]} / ${m[2]} · ${t(m[3])}`],
  [/^Mission (\d+): (.+)$/, (m, t) => `Мисия ${m[1]}: ${t(m[2])}`],
  [/^Try it in mission (\d+): (.+) →$/, (m, t) => `Опитай в мисия ${m[1]}: ${t(m[2])} →`],
  [/^Question (\d+) \/ (\d+)$/, (m) => `Въпрос ${m[1]} / ${m[2]}`],
  [/^Question (\d+): (.+?)(, answered)?$/, (m, t) => `Въпрос ${m[1]}: ${t(m[2])}${m[3] ? ', отговорен' : ''}`],
  [/^(\d+) · (.+)$/, (m, t) => `${m[1]} · ${t(m[2])}`],
  [/^(\d+)\/(\d+) · (.+)$/, (m, t) => `${m[1]}/${m[2]} · ${t(m[3])}`],
  [/^· (.+)$/, (m, t) => `· ${t(m[1])}`],
  [/^Next: (.+) →$/, (m, t) => `Напред: ${t(m[1])} →`],
  [/^Revisit (.+) →$/, (m, t) => `Към урока „${t(m[1])}“ →`],
  [/^— (.+) is now in your field notes\.$/, (m, t) => `— „${t(m[1])}“ вече е в бележките ти от терена.`],
  [/^What is (.+)\?$/, (m, t) => `Какво е ${title(m[1], t)}?`],
  [/^What are (.+)\?$/, (m, t) => `Какво представляват ${title(m[1], t)}?`],
  [/^(.+), in three steps$/, (m, t) => `${t(m[1])} в три стъпки`],
  [/^(.+) explained simply$/, (m, t) => `${t(m[1])}, обяснено просто`],
  [/^(.+) and similar terms$/, (m, t) => `${t(m[1])} и подобни термини`],
  [/^(.+) versus (.+): open the (.+) lesson$/, (m, t) => `${t(m[1])} срещу ${t(m[2])}: отвори урока „${t(m[3])}“`],
  [/^Understand (.+)$/, (m, t) => `Разбери: ${t(m[1])}`],
  [/^How (.+) fits$/, (m, t) => `Как се свързва ${t(m[1])}`],
  [/^(.+) completion$/, (m, t) => `Напредък: ${t(m[1])}`],
  [/^Only the (\d+) concepts from this route\.$/, (m) => `Само ${m[1]}-те понятия от този маршрут.`],
  [/^(\d+) practical decisions, one for each concept (in the full course|in this path)\. Revisit lessons and come back whenever you like\.$/,
    (m) => `${m[1]} практически решения, по едно за всяко понятие ${m[2] === 'in this path' ? 'в този път' : 'в целия курс'}. Връщай се към уроците, когато пожелаеш.`],
  [/^(.+) · Harbor$/, (m, t) => `${t(m[1])} · Harbor`],
  // Python Trail.
  // The line number comes off first, so the message templates below see only the message.
  [/^Line (\d+): (.+)$/s, (m, t) => `Ред ${m[1]}: ${t(m[2])}`],
  ...trailTemplates.map(fromTemplate),
  [/^You used (\d+) lines\. Three stars need (\d+) or fewer\.$/, (m) => `Използва ${m[1]} реда. За три звезди трябват ${m[2]} или по-малко.`],
  [/^It works! Now the same code on map (\d+)\.$/, (m) => `Работи! Сега същият код на карта ${m[1]}.`],
  [/^Map (\d+) of (\d+)$/i, (m) => m[0] === m[0].toUpperCase() ? `КАРТА ${m[1]} ОТ ${m[2]}` : `Карта ${m[1]} от ${m[2]}`],
  [/^New idea · (.+)$/i, (m, t) => `Нова идея · ${t(m[1])}`],
  // Bug Hunt.
  [/^Level (\d+) of (\d+) · (.+)$/, (m, t) => `Ниво ${m[1]} от ${m[2]} · ${t(m[3])}`],
  [/^Try it in Bug Hunt level (\d+): (.+?)( →)?$/, (m, t) => `Опитай в „Лов на бъгове“, ниво ${m[1]}: ${t(m[2])}${m[3] || ''}`],
  [/^Next level: (.+?)( →)?$/, (m, t) => `Следващо ниво: ${t(m[1])}${m[2] || ''}`],
  [/^Go to level (\d+): (.+?)( →)?$/, (m, t) => `Към ниво ${m[1]}: ${t(m[2])}${m[3] || ''}`],
  [/^(\d) of 3 stars$/, (m) => `${m[1]} от 3 звезди`],
  [/^SWEET10 applied: (\d+)% off\.$/, (m) => `SWEET10 е приложен: ${m[1]}% отстъпка.`],
  [/^World (\d+)$/i, (m) => m[0] === m[0].toUpperCase() ? `СВЯТ ${m[1]}` : `Свят ${m[1]}`],
  [/^World (\d+): (.+)$/, (m, t) => `Свят ${m[1]}: ${t(m[2])}`],
  [/^\/ par (\d+)$/, (m) => `/ норма ${m[1]}`],
  [/^That’s more than (\d+) moves\.$/, (m) => `Това са повече от ${m[1]} хода.`],
  [/^Find it within (\d+) moves to keep every star\.$/, (m) => `Намери го до ${m[1]} хода, за да запазиш всички звезди.`],
  [/^(\d+) \/ (\d+) levels$/, (m) => `${m[1]} / ${m[2]} нива`],
  [/^(\d+) \/ (\d+) STARS · SAVED HERE$/, (m) => `${m[1]} / ${m[2]} звезди · запазено тук`],
  [/^(\d+) LEVELS$/, (m) => `${m[1]} НИВА`],
  [/^(\d+) concepts · (\d+) checks · (\d+) levels$/, (m) => `${m[1]} понятия · ${m[2]} проверки · ${m[3]} нива`],
  [/^(Add|One less|One more|Remove) (Lemon cake|Brownie|Cheesecake|Cookie)$/, (m, t) => `${{Add: 'Добави', 'One less': 'С едно по-малко', 'One more': 'С едно повече', Remove: 'Махни'}[m[1]]} „${t(m[2])}“`],
  // Build studio.
  [/^You’ve completed (\d+) of (\d+)\.$/, (m) => `Завършил си ${m[1]} от ${m[2]}.`],
  [/^Go to (.+) →$/, (m, t) => `Към „${t(m[1])}“ →`],
  [/^Delete (.+)$/, (m, t) => `Изтрий „${t(m[1])}“`],
  // Counters inside activities and missions.
  [/^Mission (\d+) of (\d+)$/, (m) => `Мисия ${m[1]} от ${m[2]}`],
  [/^ROUTE \/ (\d+)$/i, (m) => `МАРШРУТ / ${m[1]}`],
  [/^(\d+) notes?$/, (m) => count(m[1], 'бележка', 'бележки')],
  [/^Notes added: (\d+)$/, (m) => `Добавени бележки: ${m[1]}`],
  [/^(\d+) blocks?$/, (m) => count(m[1], 'блок', 'блока')],
  [/^Practice examples: (\d+)$/, (m) => `Примери за упражнение: ${m[1]}`],
  [/^Illustrative bug score: (\d+)\/100$/, (m) => `Примерна оценка „бъг“: ${m[1]}/100`],
  [/^Uses: (\d+)$/, (m) => `Използвания: ${m[1]}`],
  [/^(\d+) of (\d+) used$/, (m) => `${m[1]} от ${m[2]} използвани`],
  [/^(\d+) commits?$/, (m) => count(m[1], 'къмит', 'къмита')],
  [/^Current branch: (.+)$/, (m) => `Текущ клон: ${m[1]}`],
  [/^Saved note records · (\d+) records?$/, (m) => `Запазени бележки · ${count(m[1], 'запис', 'записа')}`],
  [/^(\d+) records?$/, (m) => count(m[1], 'запис', 'записа')],
  [/^(\d+) valid records?$/, (m) => Number(m[1]) === 1 ? '1 валиден запис' : `${m[1]} валидни записа`],
  [/^(\d+) stored tasks?$/, (m) => Number(m[1]) === 1 ? '1 запазена задача' : `${m[1]} запазени задачи`],
  [/^(\d+) tasks?$/, (m) => count(m[1], 'задача', 'задачи')],
  [/^(\d+) matching notes?$/, (m) => Number(m[1]) === 1 ? '1 съвпадаща бележка' : `${m[1]} съвпадащи бележки`],
  [/^(\d+) sections? collected$/, (m) => Number(m[1]) === 1 ? '1 събран раздел' : `${m[1]} събрани раздела`],
  [/^(\d+) example pieces?$/, (m) => Number(m[1]) === 1 ? '1 примерно парче' : `${m[1]} примерни парчета`],
  [/^(\d+) predictions? made$/, (m) => Number(m[1]) === 1 ? '1 направено предсказание' : `${m[1]} направени предсказания`],
  [/^(\d+) training updates?$/, (m) => Number(m[1]) === 1 ? '1 обновяване от обучение' : `${m[1]} обновявания от обучение`],
  [/^Illustrative parameter (\d+)$/, (m) => `Примерен параметър ${m[1]}`],
  [/^Piece (\d+): (".*")$/, (m) => `Парче ${m[1]}: ${m[2]}`],
  [/^Viewpoint (-?\d+)° · light (on|off)$/, (m) => `Гледна точка ${m[1]}° · светлина ${m[2] === 'on' ? 'вкл.' : 'изкл.'}`],
  [/^You’ve completed (\d+) of (\d+)\.$/, (m) => `Завършил си ${m[1]} от ${m[2]}.`],
  [/^Saved: “(.+)”\.$/, (m, t) => `Запазено: „${t(m[1])}“.`],
];
