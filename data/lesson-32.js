/* Урок 32 · по учебнику ov2 Test 2 (текст «George Enescu») + ov2 U6 (condițional perfect); прошедшее сослагательное, сожаление. */
COURSE.lesson({
  id: 'L32',
  num: 32,
  title: 'Прошедшее сослагательное. Сожаление',
  intro: '«Тебе <b>следовало бы</b> позвонить» — <i><b>Ar fi trebuit</b> să mă suni</i>. «Не помню, <b>чтобы просил</b> об этом» — <i>Nu-mi amintesc <b>să fi cerut</b> asta</i>. В уроке 22 было <i>aș fi făcut</i>; теперь — как выразить сожаление, упрёк и предположение о прошлом. Новая форма — <i>să fi</i> + причастие. Тема — музыка: Джордже Энеску.',

  grammar: `
<h3 class="sub">1. Conjunctiv perfect: să fi + причастие</h3>
<p>Одна форма для всех лиц — удобно:</p>
<table class="rule small conj1">
  <tbody>
    <tr><th>eu</th><td>să fi plecat</td></tr>
    <tr><th>tu</th><td>să fi plecat</td></tr>
    <tr><th>el / ea</th><td>să fi plecat</td></tr>
    <tr><th>noi</th><td>să fi plecat</td></tr>
    <tr><th>voi</th><td>să fi plecat</td></tr>
    <tr><th>ei / ele</th><td>să fi plecat</td></tr>
  </tbody>
</table>
<ul>
  <li>Предположение: <i>El trebuie <b>să fi ajuns</b> la stație.</i> — Он, должно быть, уже дошёл.</li>
  <li>После «не помню / возможно / не может быть»: <i>Este posibil <b>să fi făcut</b> o greșeală?</i></li>
  <li>Упрёк: <i>Trebuia <b>să fi telefonat</b> înainte.</i> — Надо было позвонить заранее.</li>
</ul>

<h3 class="sub">2. Сожаление и упрёк</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>следовало бы</th><td><b>Ar fi trebuit să</b> știu! N-ar fi trebuit să spun asta.</td></tr>
    <tr><th>мог бы</th><td><b>Ai fi putut</b> să mă avertizezi. Aș fi putut muri.</td></tr>
    <tr><th>надо было (разг.)</th><td><b>Trebuia să</b> plec. Nu trebuia să vii astăzi.</td></tr>
    <tr><th>если бы тогда</th><td><b>Dacă aș fi avut</b> timp, <b>aș fi mers</b> la film.</td></tr>
  </tbody>
</table>
<p class="cmp"><i>trebuie să fi…</i> — «должно быть, (уже) …» (предположение); <i>ar fi trebuit să…</i> — «следовало бы» (упрёк). Различай!</p>
`,

  words: [
    { group: 'Музыка', items: [
      ['o vioară – două viori', 'скрипка', 'Tom era bun la vioară.', 'Том хорошо играл на скрипке.', 'T12298484'],
      ['un compozitor – doi compozitori', 'композитор', 'Compozitorii creează muzică.', 'Композиторы создают музыку.', 'T8428060'],
      ['un muzician – doi muzicieni', 'музыкант', 'Tatăl lui Tom e muzician.', 'Отец Тома — музыкант.', 'T5084353'],
      ['un concert – două concerte', 'концерт', 'Cum a fost concertul?', 'Как прошёл концерт?', 'T5198693'],
      ['o operă – două opere', 'опера; произведение', 'Mary urăște opera.', 'Мэри ненавидит оперу.', 'T8859364'],
      ['o orchestră – două orchestre', 'оркестр'],
      ['o simfonie – două simfonii', 'симфония'],
      ['un dirijor – doi dirijori', 'дирижёр'],
      ['un violonist – doi violoniști', 'скрипач'],
      ['conservator (ср.; мн. conservatoare)', 'консерватория'],
      ['un turneu – două turnee', 'турне, гастроли'],
      ['o compoziție – două compoziții', 'композиция, сочинение'],
      ['o premieră – două premiere', 'премьера'],
      ['un elev – doi elevi', 'ученик'],
      ['o copilărie', 'детство'],
      ['un pian – două piane', 'фортепиано'],
      ['un cântec – două cântece', 'песня'],
      ['o piesă – două piese', 'пьеса; произведение'],
      ['un public', 'публика'],
      ['a compune (compun)', 'сочинять'],
      ['a dirija (dirijez)', 'дирижировать'],
      ['a interpreta (interpretez)', 'исполнять'],
      ['a debuta (debutez)', 'дебютировать'],
      ['a se stinge din viață', 'скончаться'],
      ['silitor, silitoare', 'прилежный'],
      ['conștiincios, conștiincioasă', 'добросовестный'],
    ]},
    { group: 'Сожаление, предположение', items: [
      ['ar fi trebuit să', 'следовало бы', 'Ar fi trebuit să mă asculți.', 'Тебе следовало меня послушать.', 'T2536637'],
      ['n-ar fi trebuit să', 'не следовало бы', 'N-ar fi trebuit să spun asta.', 'Мне не стоило этого говорить.', 'T6623270'],
      ['ai fi putut', 'ты мог бы', 'Ai fi putut să o faci.', 'Ты мог бы это сделать.', 'T6543325'],
      ['am fi putut', 'мы могли бы', 'L-am fi putut ajuta pe Tom.', 'Мы могли бы помочь Тому.', 'T8935632'],
      ['trebuia să', 'надо было; должен был', 'Trebuia să-i urmăm sfatul.', 'Надо было последовать его совету.', 'T1327042'],
      ['trebuie să fi', 'должно быть, (уже)', 'El trebuie să fi ajuns la stație.', 'Он, должно быть, уже дошёл до станции.', 'T5133966'],
      ['să fi făcut', 'чтобы (я) сделал', 'Nu îmi amintesc deloc să fi făcut asta.', 'Совсем не помню, чтобы я это делал.', 'T9098179'],
      ['este posibil să', 'возможно, что', 'Este posibil să fi făcut o greșeală?', 'Возможно, мы ошиблись?', 'T10008536'],
      ['nu se poate să', 'не может быть, чтобы', 'Nu se poate să fi spus Jane așa ceva.', 'Не может быть, чтобы Джейн такое сказала.', 'T4538884'],
      ['a avertiza (avertizez)', 'предупреждать', 'M-ai fi putut avertiza.', 'Ты мог бы меня предупредить.', 'T9952606'],
      ['a regreta (regret)', 'сожалеть'],
      ['un regret – două regrete', 'сожаление'],
      ['în prealabil', 'заранее'],
      ['până acum', 'до сих пор, к этому времени', 'Ar trebui să fi terminat până acum.', 'Он уже должен был закончить.', 'T1153836'],
    ]},
  ],

  texts: [
    { title: 'George Enescu (Джордже Энеску)', src: ['ov2', 'Test 2, I C'],
      task: 'Найди плюсквамперфект (primise) и настоящее историческое (studiază, debutează). Чем Энеску отличался в детстве? Кто его самый знаменитый ученик?',
      paras: [
        ['George Enescu a fost compozitor, violonist, pedagog, pianist și dirijor. Este considerat cel mai important muzician român.',
          'Джордже Энеску был композитором, скрипачом, педагогом, пианистом и дирижёром. Его считают самым важным румынским музыкантом.'],
        ['George Enescu, născut la 19 august 1881, în județul Botoșani, a fost pasionat de muzică încă din copilărie, începând să cânte la vioară la vârsta de 4 ani, iar la vârsta de 5 ani a apărut în primul său concert și a studiat compoziția sub îndrumarea lui Eduard Caudella. Primele îndrumări muzicale le primise de la părinții săi și de la un vestit lăutar, Niculae Chioru.',
          'Джордже Энеску, родившийся 19 августа 1881 года в жудеце Ботошань, с детства был увлечён музыкой: в 4 года начал играть на скрипке, в 5 лет выступил на первом концерте и изучал композицию под руководством Эдуарда Кауделлы. Первые музыкальные уроки он получил от родителей и от знаменитого лэутара (народного музыканта) Никулае Кьору.'],
        ['„Eram, dacă-mi amintesc bine, un copil silitor și chiar destul de conștiincios. La patru ani știam să citesc, să scriu, să adun și să scad. Nu era meritul meu, căci îmi plăcea învățătura și aveam groază de aproape toate jocurile, mai cu seamă de cele brutale.”',
          '«Я был, если правильно помню, прилежным и даже довольно добросовестным ребёнком. В четыре года я умел читать, писать, складывать и вычитать. Это не моя заслуга: мне нравилось учиться, а почти все игры, особенно грубые, вызывали у меня ужас».'],
        ['Între anii 1888 și 1894 studiază la Conservatorul din Viena. Se încadrează rapid în viața muzicală a Vienei, concertele sale, în care interpretează compoziții de Johannes Brahms, Pablo de Sarasate și alții, entuziasmând presa și publicul, deși avea doar 12 ani.',
          'С 1888 по 1894 год он учится в Венской консерватории. Быстро входит в музыкальную жизнь Вены: его концерты, где он исполняет произведения Брамса, Сарасате и других, приводят в восторг прессу и публику, хотя ему всего 12 лет.'],
        ['Activitatea sa pedagogică este de o importanță considerabilă. Printre elevii săi se numără și Yehudi Menuhin, virtuoz cu o profundă cultură umanistă, cel care a păstrat un adevărat cult și o profundă afecțiune pentru Enescu, considerându-l părintele său spiritual.',
          'Его педагогическая деятельность имеет огромное значение. Среди его учеников — Иегуди Менухин, виртуоз с глубокой гуманитарной культурой, который хранил настоящий культ и глубокую привязанность к Энеску, считая его своим духовным отцом.'],
      ],
      notes: [
        ['sub îndrumarea lui', 'под руководством'],
        ['un lăutar', 'народный музыкант (скрипач)'],
        ['a avea groază de', 'испытывать ужас перед'],
        ['mai cu seamă', 'особенно'],
        ['studiază, se încadrează', 'настоящее историческое — рассказ о прошлом'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'should', type: 'choice', title: 'Упрёк: следовало бы',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Ar fi ___ să știu!', opts: ['trebuit', 'trebui', 'trebuie'], a: 'trebuit' },
        { q: 'Tom n-ar fi trebuit să ___.', opts: ['plece', 'plecat', 'pleacă'], a: 'plece' },
        { q: 'Ar fi trebuit să mă ___.', opts: ['suni', 'sunat', 'suna'], a: 'suni' },
        { q: 'Trebuia să-i ___ sfatul.', opts: ['urmăm', 'urmat', 'urmam'], a: 'urmăm' },
        { q: 'Ai fi ___ să mă avertizezi.', opts: ['putut', 'putea', 'poți'], a: 'putut' },
        { q: 'Aș fi putut să ___ mai bine.', opts: ['cânt', 'cântat', 'cântam'], a: 'cânt' },
      ] },
    { id: 'conjp', type: 'choice', title: 'să fi + причастие',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Nu-mi amintesc să fi ___ asta.', opts: ['cerut', 'cere', 'ceri'], a: 'cerut' },
        { q: 'El trebuie să ___ ajuns la stație.', opts: ['fi', 'fie', 'a'], a: 'fi' },
        { q: 'Este posibil să fi ___ o greșeală?', opts: ['făcut', 'face', 'facem'], a: 'făcut' },
        { q: 'Nu se poate să fi ___ Jane așa ceva.', opts: ['spus', 'spune', 'zis-o'], a: 'spus' },
        { q: 'Trebuia să fi ___ înainte.', opts: ['telefonat', 'telefona', 'telefonezi'], a: 'telefonat' },
      ] },
    { id: 'if', type: 'choice', title: 'Если бы тогда…',
      help: 'Из учебника (ov2, U6, упр. 9) и Tatoeba.',
      items: [
        { q: 'Aș fi mers la film dacă ___ timp.', opts: ['aș fi avut', 'aș avea', 'am avut'], a: 'aș fi avut' },
        { q: 'Aș fi plecat la munte dacă aș fi ___ bani.', opts: ['avut', 'avea', 'având'], a: 'avut' },
        { q: 'Eu ___ pe la tine, dacă aș fi știut că te găsesc acasă.', opts: ['aș fi trecut', 'aș trece', 'am trecut'], a: 'aș fi trecut' },
        { q: 'Voi ați fi rămas acasă, dacă ___ la timp.', opts: ['nu ați fi venit', 'nu veniți', 'nu ați venit'], a: 'nu ați fi venit' },
        { q: 'El ___, dacă nu ar fi văzut acest documentar.', opts: ['ar fi regretat', 'regretă', 'a regretat'], a: 'ar fi regretat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Ar fi trebuit', 'să', 'mă', 'asculți.'], a: 'Ar fi trebuit să mă asculți.' },
        { words: ['L-am fi putut', 'ajuta', 'pe Tom.'], a: 'L-am fi putut ajuta pe Tom.' },
        { words: ['Poate că', 'ar fi trebuit', 'să fac asta', 'singur.'], a: 'Poate că ar fi trebuit să fac asta singur.' },
        { words: ['Nu-mi amintesc', 'să fi', 'cerut', 'asta.'], a: 'Nu-mi amintesc să fi cerut asta.' },
      ] },
  ],

  sentences: [
    ['Мне следовало знать!', 'Ar fi trebuit să știu!'],
    ['Тебе следовало это сделать.', 'Ar fi trebuit să o faci.'],
    ['Тому следовало позвонить.', 'Tom ar fi trebuit să sune.'],
    ['Мне следовало это сделать.', 'Ar fi trebuit să fac asta.'],
    ['Тебе стоило это увидеть.', 'Ar fi trebuit să-l fi văzut.'],
    ['Тому не следовало уходить.', 'Tom n-ar fi trebuit să plece.'],
    ['Я мог умереть.', 'Aș fi putut muri.'],
    ['Ты мог бы меня предупредить.', 'M-ai fi putut avertiza.'],
    ['Как я мог бы их спасти?', 'Cum aș fi putut să-i salvez?'],
    ['Они могли бы начать ещё вчера.', 'Ar fi putut începe de ieri.'],
    ['Мне надо было идти.', 'Trebuia să plec.'],
    ['Я должен был это знать?', 'Trebuia să știu asta?'],
    ['Мне не следовало этого говорить.', 'Nu trebuia să spun asta.'],
    ['Тебе не нужно было приходить сегодня.', 'Nu trebuia să vii astăzi.'],
    ['Не помню, чтобы я просил об этом.', 'Nu-mi amintesc să fi cerut asta.'],
    ['Том вряд ли уснул.', 'Tom e puțin probabil să fi adormit.'],
    ['Тому следовало запереть дверь.', 'Ar fi trebuit ca Tom să fi închis ușa.'],
    ['Если бы я знал, я бы не пришёл.', 'Dacă aș fi știut, nu aș fi venit.'],
    ['Я бы пошёл в кино, если бы у меня было время.', 'Aș fi mers la film dacă aș fi avut timp.'],
    ['Как прошёл концерт?', 'Cum a fost concertul?'],
    ['Эйнштейн любил играть на скрипке.', 'Lui Einstein îi plăcea sa cânte la vioară.'],
  ],
});
