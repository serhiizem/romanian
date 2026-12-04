/* Урок 20 · по учебникам md2 5.1–6.3 «Sărbători fericite!», «Odihna» и ov1 U12 «Crăciunul în familie». Итог A2. */
COURSE.lesson({
  id: 'L20',
  num: 20,
  title: 'Праздники, традиции, свободное время',
  intro: 'Последний урок уровня A2 — повторение на теме праздников и отдыха. Новое: возвратные глаголы в повелительном (<i>Odihnește-te! Bucurați-vă! Nu te grăbi!</i>), занятия как существительные (<i>cititul, pescuitul, mersul pe bicicletă</i>) и слова для дней: <i>alaltăieri, poimâine, lunea</i>. Повторяем: <i>îi ofer, le urez</i> (датив) и одно действие в трёх временах.',

  grammar: `
<h3 class="sub">1. Возвратные глаголы в повелительном</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>tu</th><th>voi</th></tr></thead>
  <tbody>
    <tr><th>a se odihni</th><td>Odihnește<b>-te</b>!</td><td>Odihniți<b>-vă</b>!</td></tr>
    <tr><th>a se bucura</th><td>Bucură<b>-te</b>!</td><td>Bucurați<b>-vă</b>!</td></tr>
    <tr><th>a se relaxa</th><td>Relaxează<b>-te</b>!</td><td>Relaxați<b>-vă</b>!</td></tr>
    <tr><th>a se uita</th><td>Uită<b>-te</b>!</td><td>Uitați<b>-vă</b>!</td></tr>
    <tr><th>не…</th><td><b>Nu te</b> grăbi!</td><td><b>Nu vă</b> grăbiți!</td></tr>
  </tbody>
</table>
<p>В утвердительной форме <i>te / vă</i> — после глагола через дефис; в отрицательной — перед ним (как в уроке 17). С дательным: <i>Imaginează<b>-ți</b>! Fortifică<b>-ți</b> organismul!</i></p>

<h3 class="sub">2. Занятие как существительное</h3>
<p>Причастие + артикль <i>-ul</i>: <i>a citi → cititul</i> (чтение), <i>a găti → gătitul</i>, <i>a pescui → pescuitul</i>, <i>a picta → pictatul</i>, <i>a fotografia → fotografiatul</i>, <i>a merge → mersul</i>. Так говорят об увлечениях: <i>Pasiunea mea e pescuitul. Prefer mersul pe bicicletă.</i></p>

<h3 class="sub">3. Дни: от позавчера до послезавтра</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>alaltăieri</th><td>позавчера</td></tr>
    <tr><th>ieri</th><td>вчера</td></tr>
    <tr><th>azi / astăzi</th><td>сегодня</td></tr>
    <tr><th>mâine</th><td>завтра</td></tr>
    <tr><th>poimâine</th><td>послезавтра</td></tr>
  </tbody>
</table>
<p>День недели с артиклем = «по …»: <i><b>lunea</b></i> — по понедельникам, <i><b>joia</b></i> — по четвергам. А <i>luni, joi</i> — в (ближайший) понедельник, четверг. <i>Joia, noi bem bere. Nu merg la muncă lunea.</i></p>

<h3 class="sub">4. Повторение: одно действие — три времени</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>сейчас</th><td>Când citesc, mă odihnesc.</td></tr>
    <tr><th>прошлое</th><td>Când am citit, m-am odihnit.</td></tr>
    <tr><th>будущее</th><td>Când voi citi, mă voi odihni.</td></tr>
  </tbody>
</table>
<p>И кому: <i>Eu <b>îi</b> mulțumesc mamei pentru cadou. Noi <b>le</b> urăm tuturor Sărbători fericite!</i></p>
`,

  words: [
    { group: 'Праздники', items: [
      ['un brad – doi brazi', 'ель; bradul de Crăciun — ёлка'],
      ['Crăciun fericit!', 'Счастливого Рождества!', 'Ce faci de obicei de Crăciun?', 'Что ты обычно делаешь на Рождество?', 'T6609808'],
      ['Moș Crăciun', 'Дед Мороз, Санта', 'A venit Moș Crăciun.', 'Пришёл Дед Мороз.', 'T7633965'],
      ['Anul Nou', 'Новый год', 'Ce faci de Anul Nou?', 'Что делаешь на Новый год?', 'T6824562'],
      ['Sărbători fericite!', 'Счастливых праздников!', 'Sărbători fericite!', 'Счастливых праздников!', 'T13089680'],
      ['o tradiție – două tradiții', 'традиция', 'Continui tradițiile familiei.', 'Я продолжаю семейные традиции.', 'T6537109'],
      ['un mărțișor – două mărțișoare', 'мэрцишор (весенний оберег)', 'Mărțișorul este simbolul primăverii.', 'Мэрцишор — символ весны.', 'T6695183'],
      ['o independență', 'независимость', 'Americanii au luptat pentru independență.', 'Американцы боролись за независимость.', 'T1186835'],
      ['o libertate', 'свобода', 'Avem libertate.', 'У нас есть свобода.', 'T9400450'],
      ['o pace', 'мир (не война)', 'Lasă-mă în pace!', 'Оставь меня в покое!', 'T1111140'],
      ['a felicita (felicit)', 'поздравлять', 'Te felicit de Ziua Programatorilor.', 'Поздравляю тебя с Днём программиста.', 'T2709525'],
      ['a ura (urez)', 'желать (поздравляя)'],
      ['a dărui (dăruiesc)', 'дарить'],
      ['a oferi (ofer)', 'предлагать; дарить', 'Îi ofer o cămașă din bumbac.', 'Дарю ему хлопковую рубашку.', 'T13798047'],
      ['a mulțumi (mulțumesc)', 'благодарить', 'Eram așa de bucuros încât am uitat să le mulțumesc.', 'Я так обрадовался, что забыл их поблагодарить.', 'T8605247'],
      ['a împodobi (împodobesc)', 'украшать'],
      ['o urare – două urări', 'пожелание'],
      ['o felicitare – două felicitări', 'поздравление, открытка'],
      ['un noroc', 'удача; Noroc! — Будем! / Привет!'],
      ['un pescar – doi pescari', 'рыбак'],
    ]},
    { group: 'Отдых', items: [
      ['a se odihni (mă odihnesc)', 'отдыхать', 'Odihnește-te.', 'Отдохни.', 'T7058768'],
      ['a se relaxa (mă relaxez)', 'расслабляться', 'Arată relaxat.', 'Он выглядит расслабленным.', 'T10787233'],
      ['a se bucura (mă bucur)', 'радоваться', 'Bucură-te!', 'Радуйся! (Наслаждайся!)', 'T7058711'],
      ['a se opri (mă opresc)', 'останавливаться', 'Oprește-te!', 'Стой!', 'T3610754'],
      ['a se teme (mă tem)', 'бояться', 'Nu te teme!', 'Не бойся!', 'T13668796'],
      ['un timp liber', 'свободное время'],
      ['o pasiune – două pasiuni', 'страсть, увлечение', 'Șahul este pasiunea mea.', 'Шахматы — моя страсть.', 'T11990366'],
      ['un hobby – două hobby-uri', 'хобби', 'Hobby-ul lor este pescuitul.', 'Их хобби — рыбалка.', 'T8435923'],
      ['cititul', 'чтение', 'Cititul activează creierul.', 'Чтение активирует мозг.', 'T13652848'],
      ['pescuitul', 'рыбалка', 'Îți place pescuitul?', 'Ты любишь рыбалку?', 'T10784418'],
      ['mersul pe bicicletă', 'езда на велосипеде', 'Prefer mersul pe bicicletă.', 'Я предпочитаю ездить на велосипеде.', 'T1186834'],
      ['a picta (pictez)', 'рисовать красками', 'Cine a pictat acest tablou?', 'Кто написал эту картину?', 'T5120372'],
      ['a schia (schiez)', 'кататься на лыжах', 'Pot să schiez.', 'Я умею кататься на лыжах.', 'T7058857'],
      ['a înota (înot)', 'плавать', 'El înoată bine.', 'Он хорошо плавает.', 'T2708466'],
      ['o plajă – două plaje', 'пляж', 'Eu voi merge la plajă.', 'Я пойду на пляж.', 'T2639263'],
      ['un munte – doi munți', 'гора; la munte — в горы, в горах', 'Mă duc la munte.', 'Я еду в горы.', 'T4831882'],
    ]},
    { group: 'Дни', items: [
      ['alaltăieri', 'позавчера', 'Am cumpărat o valiză nouă alaltăieri.', 'Позавчера я купил новый чемодан.', 'T13626365'],
      ['poimâine', 'послезавтра', 'Poimâine am interviul de angajare.', 'Послезавтра у меня собеседование.', 'T13903672'],
      ['lunea', 'по понедельникам', 'Nu merg la muncă lunea.', 'По понедельникам я не хожу на работу.', 'T9140020'],
      ['joia', 'по четвергам', 'Joia, noi bem bere.', 'По четвергам мы пьём пиво.', 'T12023278'],
      ['duminica', 'по воскресеньям', 'Rar iese duminica.', 'По воскресеньям он редко выходит.', 'T1153818'],
    ]},
  ],

  texts: [
    { title: 'La mulți ani! (С Новым годом!)', src: ['md2', 'урок 5.2, упр. 1'],
      task: 'Что ждут дети, а что — взрослые? Как украшают ёлку?',
      paras: [
        ['Luna decembrie este bogată în sărbători. Decembrie este și luna cadourilor, este luna care unește acasă familia și pe cei dragi. Toți așteptăm cu nerăbdare iarna. Copiii îndeosebi așteaptă să primească cadouri de la Sfântul Nicolae și de la Moș Crăciun.',
          'Декабрь богат праздниками. Декабрь — ещё и месяц подарков, месяц, который собирает дома семью и близких. Все мы с нетерпением ждём зиму. Особенно дети ждут подарков от Святого Николая и Деда Мороза.'],
        ['Adulții întâmpină Anul Nou cu urarea LA MULȚI ANI! și așteaptă un viitor mai bun, mai fericit, mai norocos. Toată lumea caută cadouri și le aleg pe cele mai originale.',
          'Взрослые встречают Новый год пожеланием «Многая лета!» и ждут лучшего, более счастливого и удачного будущего. Все ищут подарки и выбирают самые оригинальные.'],
        ['Împodobitul bradului are un farmec deosebit. Atârnăm jucării și globuri colorate, punem beteala și aprindem luminițele. Este magia sărbătorilor de iarnă, care încântă toată lumea.',
          'Украшение ёлки имеет особое очарование. Вешаем игрушки и цветные шары, кладём мишуру и зажигаем огоньки. Это волшебство зимних праздников, которое восхищает всех.'],
      ],
      notes: [
        ['împodobitul bradului', 'украшение ёлки (сущ. от a împodobi)'],
        ['beteala', 'мишура'],
        ['a întâmpina', 'встречать'],
      ],
    },
    { title: 'Mărțișorul (Мэрцишор)', src: ['md2', 'урок 5.3, упр. 6'],
      task: 'Что значат белый и красный цвета? До каких пор носят мэрцишор?',
      paras: [
        ['Vine primăvara și la 1 martie, de obicei, dăruim mărțișoare. Mărțișorul este un simbol al renașterii naturii. Noi oferim mărțișoare persoanelor dragi pentru a le aduce noroc.',
          'Приходит весна, и 1 марта обычно дарят мэрцишоры. Мэрцишор — символ возрождения природы. Мы дарим мэрцишоры близким, чтобы принести им удачу.'],
        ['De obicei, mărțișoarele se poartă la piept, dar firele albe și roșii răsucite pot fi purtate și la mână ca o brățară sau pot fi legate la geantă.',
          'Обычно мэрцишоры носят на груди, но скрученные белые и красные нити можно носить и на руке как браслет или привязать к сумке.'],
        ['Albul înseamnă puritate, energie, pace, iar roșul înseamnă dragoste, căldură, bucurie, pasiune.',
          'Белый означает чистоту, энергию, мир, а красный — любовь, тепло, радость, страсть.'],
      ],
      notes: [
        ['un fir – două fire', 'нить'],
        ['noroc', 'удача, везение'],
      ],
    },
    { title: 'Activități în timpul liber (Свободное время)', src: ['md2', 'урок 6.1, упр. 2 и 3'],
      task: 'Найди возвратные глаголы в повелительном (Odihniți-vă!…). Где отдыхают Борис и Ксения?',
      paras: [
        ['Dragi colegi și colege, vă spun că în timpul liber eu merg cu familia la diferite acțiuni culturale. Uneori ieșim cu prietenii la natură. Alteori mergem în excursie. Dar dvs. cum vă petreceți timpul liber?',
          'Дорогие коллеги, скажу вам, что в свободное время я хожу с семьёй на разные культурные мероприятия. Иногда выбираемся с друзьями на природу. Иногда ездим на экскурсии. А как вы проводите свободное время?'],
        ['Am câteva sfaturi pentru dvs. Odihniți-vă, când obosiți! Nu vă opuneți odihnei! Imaginați-vă ce vacanță de vis veți avea! Fortificați-vă organismul! Bucurați-vă de odihnă! Relaxați-vă!',
          'У меня для вас несколько советов. Отдыхайте, когда устанете! Не противьтесь отдыху! Представьте, какой сказочный отпуск у вас будет! Укрепляйте организм! Наслаждайтесь отдыхом! Расслабляйтесь!'],
        ['Mă numesc Boris. Iarna prefer odihna la munte. Și soția e pasionată de munte. Ne plac peisajele încântătoare de aici, aerul proaspăt și posibilitatea de a schia pe zăpada moale și sclipitoare.',
          'Меня зовут Борис. Зимой я предпочитаю отдыхать в горах. Жена тоже любит горы. Нам нравятся здешние чудесные пейзажи, свежий воздух и возможность кататься на лыжах по мягкому сверкающему снегу.'],
      ],
      notes: [
        ['a-și petrece timpul', 'проводить время'],
        ['a se opune', 'противиться'],
      ],
    },
  ],

  dialogues: [
    { title: 'Fiecare cu pasiunile sale', src: ['md2', 'урок 6.3, упр. 2'], lines: [
      ['Petru', 'Pasiunea mea e gătitul bucatelor. Consider că sunt un bucătar bun.', 'Моя страсть — готовка. Считаю себя хорошим поваром.'],
      ['Polina', 'Pasiunea mea e pictatul. Consider că sunt o pictoriță bună.', 'Моя страсть — живопись. Считаю себя хорошей художницей.'],
      ['Paul', 'Pasiunea mea e fotografiatul. Mă consider un fotograf profesionist.', 'Моя страсть — фотография. Считаю себя профессиональным фотографом.'],
      ['Pavel', 'Pasiunea mea e pescuitul. Nu există un pescar mai norocos ca mine.', 'Моя страсть — рыбалка. Нет рыбака удачливее меня.'],
      ['Patricia', 'Îmi place foarte mult mersul cu bicicleta. Și câinișorului îi place.', 'Я очень люблю кататься на велосипеде. И моей собачке нравится.'],
      ['Parascovia', 'Pasiunea mea e cititul. Prefer încă din copilărie lectura.', 'Моя страсть — чтение. С детства предпочитаю книги.'],
    ]},
  ],

  sets: [
    { id: 'refl', type: 'choice', title: 'Odihnește-te! Nu te grăbi!',
      help: 'Предложения — Tatoeba и учебник (md2, урок 6.1).',
      items: [
        { q: '___! (a se bucura, tu)', opts: ['Bucură-te', 'Te bucură', 'Bucuri-te'], a: 'Bucură-te' },
        { q: '___. (a se odihni, tu)', opts: ['Odihnește-te', 'Te odihnește', 'Odihnești-te'], a: 'Odihnește-te' },
        { q: '___! (a se opri, tu)', opts: ['Oprește-te', 'Opri-te', 'Te oprește'], a: 'Oprește-te' },
        { q: '___ grăbi. (не торопись)', opts: ['Nu te', 'Nu grăbește-te', 'Te nu'], a: 'Nu te' },
        { q: '___ teme! (не бойся)', opts: ['Nu te', 'Nu', 'Te'], a: 'Nu te' },
        { q: '___, când obosiți! (a se odihni, voi)', opts: ['Odihniți-vă', 'Vă odihniți', 'Odihnește-vă'], a: 'Odihniți-vă' },
        { q: '___ comozi. (a se face, voi)', opts: ['Faceți-vă', 'Vă faceți', 'Fă-te'], a: 'Faceți-vă' },
      ] },
    { id: 'dat', type: 'choice', opts: ['îți', 'îi', 'ne', 'vă', 'le'], title: 'Кому? (повторение)',
      help: 'Из учебника (md2, урок 5.2, упр. 7–9).',
      items: [
        { q: 'Eu (ei) ___ ofer un buchet de flori.', a: 'îi' },
        { q: 'El (nouă) ___ scrie de sărbători.', a: 'ne' },
        { q: 'Noi (vouă) ___ urăm un an plin de realizări frumoase.', a: 'vă' },
        { q: 'Eu (ție) ___ propun o plimbare prin centrul orașului.', a: 'îți' },
        { q: 'Ea (lor) ___ cumpără o enciclopedie.', a: 'le' },
        { q: 'Eu ___ mulțumesc mamei pentru cadou.', a: 'îi' },
        { q: 'Eu ___ urez tuturor colegilor Sărbători fericite!', a: 'le' },
      ] },
    { id: 'tense', type: 'choice', title: 'Одно действие — три времени',
      help: 'Из учебника (md2, урок 6.1, упр. 6).',
      items: [
        { q: 'Când citesc, ___.', opts: ['mă odihnesc', 'm-am odihnit', 'mă voi odihni'], a: 'mă odihnesc' },
        { q: 'Când am citit, ___.', opts: ['m-am odihnit', 'mă odihnesc', 'mă voi odihni'], a: 'm-am odihnit' },
        { q: 'Când voi citi, ___.', opts: ['mă voi odihni', 'm-am odihnit', 'mă odihnesc'], a: 'mă voi odihni' },
        { q: 'Când pictez, ___.', opts: ['mă relaxez', 'm-am relaxat', 'mă voi relaxa'], a: 'mă relaxez' },
        { q: 'Când am pictat, ___.', opts: ['m-am relaxat', 'mă relaxez', 'mă voi relaxa'], a: 'm-am relaxat' },
        { q: 'Când voi picta, ___.', opts: ['mă voi relaxa', 'mă relaxez', 'm-am relaxat'], a: 'mă voi relaxa' },
      ] },
    { id: 'days', type: 'choice', opts: ['alaltăieri', 'poimâine', 'lunea', 'joia'], title: 'Дни',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Am primit scrisoarea ta ___.', a: 'alaltăieri' },
        { q: '___ am interviul de angajare.', a: 'Poimâine' },
        { q: 'Nu merg la muncă ___.', a: 'lunea' },
        { q: '___, noi bem bere.', a: 'Joia' },
        { q: 'Aș vrea să vorbesc cu tine ___.', a: 'poimâine' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь?',
      help: 'Утверждения из учебника (md2, урок 6.1, упр. 4; урок 6.3, упр. 3).',
      items: [
        { q: 'E adevărat că Boris preferă să se odihnească la Paris? — ___', a: 'fals' },
        { q: 'E adevărat că Xenia se odihnește în fiecare vară la țară? — ___', a: 'fals' },
        { q: 'Lui Petru îi place foarte mult fotografiatul. — ___', a: 'fals' },
        { q: 'Patriciei îi place foarte mult mersul cu bicicleta. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Ce', 'faci', 'de obicei', 'de Crăciun?'], a: 'Ce faci de obicei de Crăciun?' },
        { words: ['I-ai', 'cumpărat', 'ceva', 'de Crăciun?'], a: 'I-ai cumpărat ceva de Crăciun?' },
        { words: ['Hobby-ul', 'lor', 'este', 'pescuitul.'], a: 'Hobby-ul lor este pescuitul.' },
        { words: ['Te rog', 'vino', 'vinerea', 'viitoare.'], a: 'Te rog vino vinerea viitoare.' },
      ] },
  ],

  sentences: [
    ['Счастливого Рождества!', 'Crăciun fericit!'],
    ['Счастливых праздников!', 'Sărbători fericite!'],
    ['Что делаешь на Новый год?', 'Ce faci de Anul Nou?'],
    ['Что твои родители хотят на Рождество?', 'Ce vor părinții tăi de Crăciun?'],
    ['Ты купил ей что-нибудь на Рождество?', 'I-ai cumpărat ceva de Crăciun?'],
    ['Пришёл Дед Мороз.', 'A venit Moș Crăciun.'],
    ['Мэрцишор — символ весны.', 'Mărțișorul este simbolul primăverii.'],
    ['Отдохни.', 'Odihnește-te.'],
    ['Радуйся!', 'Bucură-te!'],
    ['Стой!', 'Oprește-te!'],
    ['Не бойся!', 'Nu te teme!'],
    ['Не торопись.', 'Nu te grăbi.'],
    ['Посмотри!', 'Uită-te!'],
    ['Чувствуйте себя как дома.', 'Faceți-vă comozi.'],
    ['Ты любишь рыбалку?', 'Îți place pescuitul?'],
    ['Шахматы — моя страсть.', 'Șahul este pasiunea mea.'],
    ['Я умею кататься на лыжах.', 'Pot să schiez.'],
    ['Он хорошо плавает.', 'El înoată bine.'],
    ['Я пойду на пляж.', 'Eu voi merge la plajă.'],
    ['Позавчера я купил новый чемодан.', 'Am cumpărat o valiză nouă alaltăieri.'],
    ['По понедельникам я не хожу на работу.', 'Nu merg la muncă lunea.'],
  ],
});
