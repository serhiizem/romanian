/* Урок 8 · по учебнику md1 5.1–5.4 «În familie» (притяжательные, родительный падеж имён, acesta / acela). */
COURSE.lesson({
  id: 'L08',
  num: 8,
  title: 'Притяжательные. Семья',
  intro: '«Мой брат» по-румынски — <i>fratele meu</i>: существительное с артиклем, потом притяжательное слово, согласованное с ним в роде и числе. «Брат Сергея» — <i>fratele <b>lui</b> Sergiu</i>, «муж Анны» — <i>soțul <b>Anei</b></i>. Плюс указательные «этот / тот» и вся семья.',

  grammar: `
<h3 class="sub">1. Мой, твой, наш…</h3>
<p>Порядок: <b>существительное с артиклем + притяжательное</b>: <i>fratele meu, sora mea, frații mei, surorile mele</i>. Форма притяжательного зависит от того, <b>чьё</b> (лицо) и <b>что</b> (род и число предмета).</p>
<table class="rule small conj1">
  <thead><tr><th>чьё</th><th>м. / ср. ед.</th><th>ж. ед.</th><th>м. мн.</th><th>ж. / ср. мн.</th></tr></thead>
  <tbody>
    <tr><th>мой</th><td>meu</td><td>mea</td><td>mei</td><td>mele</td></tr>
    <tr><th>твой</th><td>tău</td><td>ta</td><td>tăi</td><td>tale</td></tr>
    <tr><th>его / её</th><td colspan="4">lui (его), ei (её) — не меняются; книжн. său / sa / săi / sale</td></tr>
    <tr><th>наш</th><td>nostru</td><td>noastră</td><td>noștri</td><td>noastre</td></tr>
    <tr><th>ваш</th><td>vostru</td><td>voastră</td><td>voștri</td><td>voastre</td></tr>
    <tr><th>их</th><td colspan="4">lor — не меняется</td></tr>
  </tbody>
</table>
<p class="cmp">Из учебника: <i>Fiica mea are 7 ani. Fratele meu are 36 de ani. Colegii mei sunt ingineri. Colegele tale sunt frizerițe.</i></p>
<p>Средний род: в ед. ч. как мужской, во мн. ч. как женский: <i>biroul meu — birourile mele</i>.</p>

<h3 class="sub">2. Чей? Родительный падеж имён</h3>
<ul>
  <li>Мужские имена и имена на согласную: <b>lui</b> + имя: <i>fiul lui Sergiu, soția lui Nicolai</i>.</li>
  <li>Женские имена на -a: окончание <b>-ei</b> (-ăi): <i>soțul Anei, fiul Elenei, Veronicăi</i>.</li>
  <li>Существительные с артиклем меняют окончание: <i>fratele → soția fratelui; sora → fiica surorii; verișoara → fiica verișoarei; copiii → cărțile copiilor; părinții → casa părinților</i>. Подробно — урок 15.</li>
</ul>

<h3 class="sub">3. Этот / тот</h3>
<table class="rule small">
  <thead><tr><th></th><th>м. ед.</th><th>ж. ед.</th><th>м. мн.</th><th>ж. мн.</th></tr></thead>
  <tbody>
    <tr><th>этот</th><td>acesta</td><td>aceasta</td><td>aceștia</td><td>acestea</td></tr>
    <tr><th>тот</th><td>acela</td><td>aceea</td><td>aceia</td><td>acelea</td></tr>
  </tbody>
</table>
<p><i>Acesta este Sergiu. Aceea este Taisia, cumnata lui. Aceștia sunt colegii mei.</i></p>
`,

  words: [
    { group: 'Семья', items: [
      ['o familie – două familii', 'семья', 'Aceasta este familia ta?', 'Это твоя семья?', 'T2705544'],
      ['o mamă – două mame', 'мама, мать', 'Aceasta este mama mea.', 'Это моя мама.', 'T698950'],
      ['un tată – doi tați', 'папа, отец (с артиклем: tatăl)', 'Ce este tatăl lui?', 'Кто его отец?', 'T5908780'],
      ['un părinte – doi părinți', 'родитель', 'Eu nu sunt părinte.', 'Я не родитель.', 'T5406457'],
      ['un frate – doi frați', 'брат', 'Acesta este fratele meu.', 'Это мой брат.', 'T12106564'],
      ['o soră – două surori', 'сестра', 'Mary este sora lui Tom.', 'Мэри — сестра Тома.', 'T1064315'],
      ['un fiu – doi fii', 'сын', 'Acesta e fiul meu.', 'Это мой сын.', 'T5352167'],
      ['o fiică – două fiice', 'дочь', 'Am o fiică.', 'У меня есть дочь.', 'T2705125'],
      ['un copil – doi copii', 'ребёнок', 'Am doi copii.', 'У меня двое детей.', 'T12704254'],
      ['un soț – doi soți', 'муж', 'Mary nu are soț.', 'У Мэри нет мужа.', 'T4829017'],
      ['o soție – două soții', 'жена', 'Ea este soția mea.', 'Это моя жена.', 'T5908765'],
      ['un bunic – doi bunici', 'дедушка', 'Bunicul meu are un câine.', 'У моего дедушки есть собака.', 'T11998732'],
      ['o bunică – două bunici', 'бабушка', 'Bunica mea are o pisică.', 'У моей бабушки есть кошка.', 'T11998747'],
      ['un unchi – doi unchi', 'дядя', 'El e unchiul meu.', 'Это мой дядя.', 'T5138093'],
      ['o mătușă – două mătuși', 'тётя', 'Ce face mătușa ta?', 'Чем занимается твоя тётя?', 'T6545838'],
      ['un verișor – doi verișori', 'двоюродный брат (также văr)'],
      ['o verișoară – două verișoare', 'двоюродная сестра'],
      ['un nepot – doi nepoți', 'внук; племянник', 'Ei sunt nepoții mei.', 'Это мои внуки.', 'T5908775'],
      ['o nepoată – două nepoate', 'внучка; племянница', 'Mary este nepoata mea.', 'Мэри — моя племянница.', 'T4225521'],
      ['un cumnat – doi cumnați', 'шурин, деверь, зять (муж сестры)'],
      ['o cumnată – două cumnate', 'невестка, золовка, свояченица'],
      ['căsătorit, căsătorită', 'женатый, замужняя', 'Sunt căsătorit.', 'Я женат.', 'T3119818'],
      ['La mulți ani!', 'С днём рождения! С праздником!', 'La mulți ani!', 'С днём рождения!', 'T506869'],
    ]},
    { group: 'Притяжательные и указательные', items: [
      ['meu, mea, mei, mele', 'мой', 'Frații mei!', 'Братья мои!', 'T4948865'],
      ['tău, ta, tăi, tale', 'твой', 'Eu sunt fiica ta.', 'Я твоя дочь.', 'T5908603'],
      ['nostru, noastră, noștri, noastre', 'наш'],
      ['vostru, voastră, voștri, voastre', 'ваш'],
      ['lui / ei / lor', 'его / её / их', 'Mary este soția lui Tom.', 'Мэри — жена Тома.', 'T1064316'],
      ['acesta, aceasta', 'этот, эта (мн. aceștia, acestea)', 'Aceasta este mama mea.', 'Это моя мама.', 'T698950'],
      ['acela, aceea', 'тот, та (мн. aceia, acelea)', 'Aceea este Taisia, cumnata lui.', 'Та — Таисия, его невестка.'],
    ]},
    { group: 'Какой он? Внешность и характер', items: [
      ['scund, scundă', 'низкий (ростом)', 'Tom nu este scund.', 'Том не низкий.', 'T8961148'],
      ['bătrân, bătrână', 'старый, пожилой (о людях)', 'Ești bătrân.', 'Ты старый.', 'T9308998'],
      ['blond, blondă', 'светловолосый'],
      ['brunet, brunetă', 'темноволосый'],
      ['șaten, șatenă', 'шатен(ка)'],
      ['deștept, deșteaptă', 'умный (мн. deștepți)', 'Ești deștept?', 'Ты умный?', 'T11915228'],
      ['vesel, veselă', 'весёлый', 'Mary era veselă.', 'Мэри была весёлой.', 'T2968552'],
      ['atent, atentă', 'внимательный (мн. atenți)'],
      ['harnic, harnică', 'трудолюбивый'],
      ['un ochi – doi ochi', 'глаз', 'Am doi ochi.', 'У меня два глаза.', 'T2634552'],
    ]},
  ],

  texts: [
    { title: 'Membrii de familie (Члены семьи)', src: ['md1', 'урок 5.1, упр. 1 и 10'],
      task: 'Нарисуй семейное древо: кто чей сын, брат, невестка?',
      paras: [
        ['Faceți cunoștință. Acesta e Sergiu Ciobanu. El are 36 de ani. Este moldovean. E căsătorit. El locuiește în Chișinău. Aceasta este familia lui Sergiu Ciobanu: mama, tata, soția, doi copii, fiul Dan și fiica Paula.',
          'Знакомьтесь. Это Сергей Чобану. Ему 36 лет. Он молдаванин. Женат. Живёт в Кишинёве. Это семья Сергея Чобану: мама, папа, жена, двое детей — сын Дан и дочь Паула.'],
        ['Ion și Maria au doi copii: Sergiu și Nicolai. Sergiu și Nicolai sunt frați. Ei sunt căsătoriți. Ana este soția lui Sergiu. Ei au doi copii: fiul Dan și fiica Paula. Soția lui Nicolai este Taisia. Nicolai și Taisia au doi copii: fiul Nicu și fiica Doina.',
          'У Иона и Марии двое детей: Сергей и Николай. Сергей и Николай — братья. Они женаты. Ана — жена Сергея. У них двое детей: сын Дан и дочь Паула. Жена Николая — Таисия. У Николая и Таисии двое детей: сын Нику и дочь Дойна.'],
        ['Dan, Paula, Nicu și Doina sunt verișori. Ana și Taisia sunt cumnate. Ana este cumnata lui Nicolai, fratele soțului. Taisia este cumnata lui Sergiu, fratele soțului. Maria și Ion sunt părinții lui Sergiu și Nicolai și socrii Anei și Taisiei.',
          'Дан, Паула, Нику и Дойна — двоюродные братья и сёстры. Ана и Таисия — невестки друг другу. Ана — невестка Николая, брата мужа. Таисия — невестка Сергея, брата мужа. Мария и Ион — родители Сергея и Николая и свёкор со свекровью Аны и Таисии.'],
      ],
      notes: [
        ['socrii', 'свёкор и свекровь / тесть и тёща'],
        ['Anei, Taisiei', 'родительный падеж женских имён: «Аны, Таисии»'],
      ],
    },
    { title: 'Fratele meu mai mare (Мой старший брат)', src: ['md1', 'урок 5.2, упр. 1'],
      task: 'Найди все прилагательные. Почему у Николая «atent», а у Таисии «atentă»?',
      paras: [
        ['Acesta este fratele meu mai mare Nicolai cu familia lui. Lângă el sunt soția lui, Taisia, fiica lor Doina și fiul lor Nicu. Nicolai are 38 de ani. Este înalt și brunet. El este un medic bun, deștept și exigent. El este un soț atent și liniștit. Este un părinte grijuliu și sociabil.',
          'Это мой старший брат Николай со своей семьёй. Рядом с ним его жена Таисия, их дочь Дойна и их сын Нику. Николаю 38 лет. Он высокий брюнет. Он хороший врач, умный и требовательный. Он внимательный и спокойный муж. Заботливый и общительный родитель.'],
        ['Taisia, soția fratelui meu, cumnata mea, este frumoasă, înaltă, șatenă, este deșteaptă. Ea este o mamă atentă și liniștită, grijulie și sociabilă.',
          'Таисия, жена моего брата, моя невестка, красивая, высокая, шатенка, умная. Она внимательная и спокойная мама, заботливая и общительная.'],
      ],
      notes: [
        ['mai mare / mai mic', 'старший / младший (букв. «больше / меньше»)'],
        ['grijuliu, grijulie', 'заботливый'],
        ['exigent', 'требовательный'],
      ],
    },
  ],

  dialogues: [
    { title: 'Albumul de familie', src: ['md1', 'урок 5.3, упр. 1'], lines: [
      ['Andrei', 'Iată, unchiule, aici e toată familia mea: ea este soția mea, Olga. Alături de ea este Dorina, fiica mea. În mijloc este Dinu, în brațe este Maria.', 'Вот, дядя, здесь вся моя семья: это моя жена Ольга. Рядом с ней Дорина, моя дочь. В середине Дину, на руках — Мария.'],
      ['Unchiul Vasile', 'Ce lucrează soția? Unde muncește?', 'Кем работает жена? Где?'],
      ['Andrei', 'Este profesoară la școală.', 'Она учительница в школе.'],
      ['Unchiul Vasile', 'Și copiii tăi sunt mari deja!', 'И дети твои уже большие!'],
      ['Andrei', 'Da, fiul meu Dinu merge la școală. Dorina, fiica mai mare, este elevă la gimnaziu. Maria, fiica mai mică, merge la grădiniță.', 'Да, мой сын Дину ходит в школу. Дорина, старшая дочь, учится в гимназии. Мария, младшая, ходит в детский сад.'],
    ]},
    { title: 'Azi e ziua mamei', src: ['md1', 'урок 5.4, упр. 1'], lines: [
      ['Nica, nepoata', 'La mulți ani, bunica!', 'С днём рождения, бабушка!'],
      ['Angela, fiica', 'La mulți ani, mamă! Ești foarte frumoasă! Te iubesc!', 'С днём рождения, мама! Ты очень красивая! Я тебя люблю!'],
      ['Petru, fiul', 'Ești cea mai tare mamă din lume! Și eu te iubesc!', 'Ты самая классная мама на свете! Я тоже тебя люблю!'],
      ['Tata', 'Te felicităm cu ocazia zilei de naștere! Îți dorim sănătate, fericire, pace și iubire!', 'Поздравляем тебя с днём рождения! Желаем здоровья, счастья, мира и любви!'],
      ['Mama', 'Vă mulțumesc, dragii mei! Eu sunt cea mai fericită mamă, soție și bunică.', 'Спасибо, мои дорогие! Я самая счастливая мама, жена и бабушка.'],
      ['Tata', 'Noi te iubim foarte mult!', 'Мы тебя очень любим!'],
      ['Mama', 'Și eu vă iubesc! Sunteți parte din inima mea.', 'И я вас люблю! Вы — часть моего сердца.'],
    ]},
  ],

  sets: [
    { id: 'poss1', type: 'choice', title: 'мой / моя / мои',
      help: 'Из учебника (md1, урок 5.3, упр. 5 и урок 3.4, упр. 6, 9).',
      items: [
        { q: 'Eu am o fiică. Fiica ___ are 7 ani.', opts: ['mea', 'meu', 'mele'], a: 'mea' },
        { q: 'Eu am un frate. Fratele ___ are 36 de ani.', opts: ['meu', 'mea', 'mei'], a: 'meu' },
        { q: 'Eu am o soră. Sora ___ muncește la spital.', opts: ['mea', 'meu', 'mele'], a: 'mea' },
        { q: 'Eu am un coleg. Colegul ___ muncește la spital.', opts: ['meu', 'mea', 'mei'], a: 'meu' },
        { q: 'Colegii ___ sunt punctuali.', opts: ['mei', 'mele', 'meu'], a: 'mei' },
        { q: 'Rezultatele ___ sunt bune.', opts: ['mele', 'mei', 'mea'], a: 'mele', note: 'rezultat — ср. р.: во мн. ч. как женский.' },
        { q: 'Directorul ___ este competent.', opts: ['meu', 'mea'], a: 'meu' },
        { q: 'Cartea ___ este nouă.', opts: ['mea', 'meu'], a: 'mea' },
      ] },
    { id: 'poss2', type: 'choice', title: 'твой, наш, ваш',
      help: 'Из учебника (md1, урок 5.3, упр. 5; урок 3.4, упр. 9).',
      items: [
        { q: 'Tu ai o fată? Fata ___ are 16 ani?', opts: ['ta', 'tău', 'tale'], a: 'ta' },
        { q: 'Tu ai două surori? Surorile ___ locuiesc în sat?', opts: ['tale', 'ta', 'tăi'], a: 'tale' },
        { q: 'Tu ai un fiu? Fiul ___ are 6 ani?', opts: ['tău', 'ta', 'tăi'], a: 'tău' },
        { q: 'Tu ai doi băieți? Băieții ___ locuiesc în oraș?', opts: ['tăi', 'tale', 'tău'], a: 'tăi' },
        { q: 'Voi aveți o mătușă? Mătușa ___ locuiește în Râșcani?', opts: ['voastră', 'vostru', 'voastre'], a: 'voastră' },
        { q: 'Voi aveți un unchi? Unchiul ___ locuiește în Bălți?', opts: ['vostru', 'voastră', 'voștri'], a: 'vostru' },
        { q: 'Noi avem două fete. Fetele ___ sunt studente.', opts: ['noastre', 'noștri', 'noastră'], a: 'noastre' },
        { q: 'Noi avem doi copii. Copiii ___ sunt studenți.', opts: ['noștri', 'noastre', 'nostru'], a: 'noștri' },
        { q: 'Informațiile ___ sunt interesante.', opts: ['tale', 'tăi'], a: 'tale' },
      ] },
    { id: 'gen', type: 'choice', title: 'Чей? (родительный падеж)',
      help: 'Из учебника (md1, урок 5.1, упр. 9): «Ea este soția fratelui.»',
      items: [
        { q: 'Dan este fiul ___. (Sergiu)', opts: ['lui Sergiu', 'Sergiului', 'a Sergiu'], a: 'lui Sergiu' },
        { q: 'Doina este fiica ___. (Nicolai)', opts: ['lui Nicolai', 'Nicolaiei', 'Nicolai'], a: 'lui Nicolai' },
        { q: 'Paula este fiica ___. (Ana)', opts: ['Anei', 'lui Ana', 'Anii'], a: 'Anei' },
        { q: 'Nicolai este soțul ___. (Taisia)', opts: ['Taisiei', 'lui Taisia', 'Taisii'], a: 'Taisiei' },
        { q: 'Ea este soția ___. (frate)', opts: ['fratelui', 'fratele', 'lui frate'], a: 'fratelui' },
        { q: 'Olga este fiica ___. (soră)', opts: ['surorii', 'sorei', 'lui soră'], a: 'surorii' },
        { q: 'Acestea sunt cărțile ___. (copii)', opts: ['copiilor', 'copiii', 'lui copii'], a: 'copiilor' },
        { q: 'Aceasta este casa ___. (părinți)', opts: ['părinților', 'părinții', 'părintelui'], a: 'părinților' },
      ] },
    { id: 'rel', type: 'choice', title: 'Кто это?',
      help: 'Из учебника (md1, урок 5.1, упр. 12).',
      items: [
        { q: 'Mama mamei — ___', opts: ['bunica', 'mătușa', 'cumnata'], a: 'bunica' },
        { q: 'Fratele tatălui — ___', opts: ['unchiul', 'cumnatul', 'nepotul'], a: 'unchiul' },
        { q: 'Fiica fratelui / surorii — ___', opts: ['nepoata', 'verișoara', 'cumnata'], a: 'nepoata' },
        { q: 'Copilul mătușii — ___', opts: ['verișorul', 'nepotul', 'unchiul'], a: 'verișorul' },
        { q: 'Soția fratelui — ___', opts: ['cumnata', 'mătușa', 'verișoara'], a: 'cumnata' },
        { q: 'Soțul surorii — ___', opts: ['cumnatul', 'unchiul', 'verișorul'], a: 'cumnatul' },
      ] },
    { id: 'dem', type: 'choice', title: 'acesta / aceasta / aceștia / acestea',
      help: 'Из учебника (md1, урок 3.4, упр. 5 и урок 5.1, упр. 3).',
      items: [
        { q: '___ este colega mea.', opts: ['Aceasta', 'Acesta', 'Acestea'], a: 'Aceasta' },
        { q: '___ este colegul meu.', opts: ['Acesta', 'Aceasta', 'Aceștia'], a: 'Acesta' },
        { q: '___ sunt colegele mele.', opts: ['Acestea', 'Aceștia', 'Aceasta'], a: 'Acestea' },
        { q: '___ sunt colegii mei.', opts: ['Aceștia', 'Acestea', 'Acesta'], a: 'Aceștia' },
        { q: '___ este Nicolai, fratele lui.', opts: ['Acela', 'Aceea', 'Aceia'], a: 'Acela' },
        { q: '___ este Taisia, cumnata lui.', opts: ['Aceea', 'Acela', 'Acelea'], a: 'Aceea' },
      ] },
    { id: 'merge', type: 'choice', title: 'a merge, a spune, a plânge, a zice',
      help: 'Из учебника (md1, урок 5.3, упр. 9).',
      items: [
        { q: 'Tu ___ cu mine? (a merge)', opts: ['mergi', 'merge', 'merg'], a: 'mergi' },
        { q: 'Unde ___ voi? (a merge)', opts: ['mergeți', 'mergem', 'merg'], a: 'mergeți' },
        { q: 'Nepotul ___ că vrea acasă. (a spune)', opts: ['spune', 'spun', 'spui'], a: 'spune' },
        { q: 'Noi ___ că vrem în vacanță. (a spune)', opts: ['spunem', 'spuneți', 'spun'], a: 'spunem' },
        { q: 'De ce ___ bunica? (a plânge)', opts: ['plânge', 'plâng', 'plângi'], a: 'plânge' },
        { q: 'Ce ___ tu? (a zice)', opts: ['zici', 'zice', 'zic'], a: 'zici' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Из учебника (md1, урок 5.1) и Tatoeba.',
      items: [
        { words: ['Ana', 'este', 'soția', 'lui', 'Sergiu.'], a: 'Ana este soția lui Sergiu.' },
        { words: ['Aceasta', 'este', 'familia', 'ta?'], a: 'Aceasta este familia ta?' },
        { words: ['Bunicul', 'meu', 'are', 'un', 'câine.'], a: 'Bunicul meu are un câine.' },
        { words: ['Mary', 'este', 'mătușa', 'lui', 'Tom.'], a: 'Mary este mătușa lui Tom.' },
        { words: ['Am', 'doi', 'frați', 'mai mari.'], a: 'Am doi frați mai mari.' },
      ] },
  ],

  sentences: [
    ['Это твоя семья?', 'Aceasta este familia ta?'],
    ['Это моя мама.', 'Aceasta este mama mea.'],
    ['Это мой брат.', 'Acesta este fratele meu.'],
    ['Это моя жена.', 'Ea este soția mea.'],
    ['Я твоя дочь.', 'Eu sunt fiica ta.'],
    ['Я твой сын.', 'Eu sunt fiul tău.'],
    ['Твоя мама знает?', 'Mama ta știe?'],
    ['Твой сын здесь?', 'Fiul tău este aici?'],
    ['Мэри — сестра Тома.', 'Mary este sora lui Tom.'],
    ['Мэри — тётя Тома.', 'Mary este mătușa lui Tom.'],
    ['Он брат Таро.', 'El este fratele lui Taro.'],
    ['У меня есть брат.', 'Am un frate.'],
    ['У меня есть дочь.', 'Am o fiică.'],
    ['У меня двое детей.', 'Am doi copii.'],
    ['У вас есть дети?', 'Aveți copii?'],
    ['Это мои внуки.', 'Ei sunt nepoții mei.'],
    ['Где мой дедушка?', 'Unde este bunicul meu?'],
    ['Чем занимается твоя тётя?', 'Ce face mătușa ta?'],
    ['Я женат.', 'Sunt căsătorit.'],
    ['С днём рождения!', 'La mulți ani!'],
  ],
});
