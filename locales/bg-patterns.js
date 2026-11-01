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
  [/^(\d+) concepts? match$/, (m) => Number(m[1]) === 1 ? '1 понятие съвпада' : `${m[1]} понятия съвпадат`],
  [/^(\d+) concepts · (\d+) checks · (\d+) missions$/, (m) => `${m[1]} понятия · ${m[2]} проверки · ${m[3]} мисии`],
  [/^(\d+) lessons$/, (m) => count(m[1], 'урок', 'урока')],
  [/^(\d+) questions left to answer$/, (m) => `Остават ${m[1]} въпроса`],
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
