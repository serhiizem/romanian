/* Урок 34 · по учебнику ov2 Test 3 (текст об экономике Румынии) + descr B2 (генитив/датив указательных и определительных местоимений). */
COURSE.lesson({
  id: 'L34',
  num: 34,
  title: 'Генитив и датив: acestui, celui, tuturor',
  intro: '«Автор <b>этой</b> книги» — <i>autorul <b>acestei</b> cărți</i>; «привет <b>всем</b>» — <i>salut <b>tuturor</b></i>; «в начале <b>каждых</b> выходных» — <i>la începutul <b>fiecărui</b> sfârșit de săptămână</i>. В генитиве и дативе меняется не существительное без артикля, а слово перед ним: <i>acest → acestui</i>. Система одна: <b>-ui</b> (м.), <b>-ei</b> (ж.), <b>-or</b> (мн.). Тема — экономика и общество.',

  grammar: `
<h3 class="sub">1. Общий принцип: -ui / -ei / -or</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>м./ср. ед.</th><th>ж. ед.</th><th>мн.</th></tr></thead>
  <tbody>
    <tr><th>un / o</th><td>unui</td><td>unei</td><td>unor</td></tr>
    <tr><th>acest(a)</th><td>acestui(a)</td><td>acestei(a)</td><td>acestor(a)</td></tr>
    <tr><th>acel(a)</th><td>acelui(a)</td><td>acelei(a)</td><td>acelor(a)</td></tr>
    <tr><th>cel</th><td>celui</td><td>celei</td><td>celor</td></tr>
    <tr><th>fiecare</th><td>fiecărui</td><td>fiecărei</td><td>—</td></tr>
    <tr><th>orice / oricare</th><td>oricărui</td><td>oricărei</td><td>oricăror</td></tr>
    <tr><th>alt</th><td>altui</td><td>altei</td><td>altor</td></tr>
    <tr><th>tot</th><td>—</td><td>—</td><td>tuturor</td></tr>
  </tbody>
</table>
<p>Существительное после такого слова — <b>без артикля</b>: <i>acest<b>ui</b> om</i>, <i>acest<b>ei</b> cărți</i> (ж. р. = форма мн. ч.), <i>acest<b>or</b> copii</i>.</p>
<p class="cmp">После существительного — полная форма на <b>-a</b>: <i>omului acest<b>uia</b></i>, <i>cărții acest<b>eia</b></i>. Это книжный вариант; разговорный — перед существительным.</p>

<h3 class="sub">2. Кто / кому: местоимения</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>cineva</th><td>cuiva — кому-то</td></tr>
    <tr><th>nimeni</th><td>nimănui — никому</td></tr>
    <tr><th>toți</th><td>tuturor — всем</td></tr>
    <tr><th>cel care</th><td>celui care — тому, кто; celor ce — тем, кто</td></tr>
  </tbody>
</table>
<p><i>Nu mușca niciodată mâna <b>celui care</b> te hrănește.</i> <i>Faceți bine <b>celor ce</b> vă urăsc.</i></p>
`,

  words: [
    { group: 'Экономика', items: [
      ['o economie – două economii', 'экономика; сбережения', 'Mă specializez în economie.', 'Я специализируюсь на экономике.', 'T8605721'],
      ['un salariu – două salarii', 'зарплата', 'Salariul este mic.', 'Зарплата маленькая.', 'T6814705'],
      ['un preț – două prețuri', 'цена', 'Prețul la gaz urcă.', 'Цена на газ растёт.', 'T6732339'],
      ['o criză – două crize', 'кризис', 'Impactul crizei este enorm.', 'Влияние кризиса огромно.', 'T6700236'],
      ['un credit – două credite', 'кредит', 'Am un card de credit.', 'У меня есть кредитная карта.', 'T2635772'],
      ['un export – două exporturi', 'экспорт', 'Exporturile au încetinit.', 'Экспорт замедлился.', 'T6578483'],
      ['un consum', 'потребление'],
      ['șomaj', 'безработица', 'Ești încă în șomaj?', 'Ты всё ещё без работы?', 'T10788256'],
      ['o creștere – două creșteri', 'рост'],
      ['o scumpire – două scumpiri', 'подорожание'],
      ['o rată – două rate', 'взнос по кредиту'],
      ['o vânzare – două vânzări', 'продажа'],
      ['o fabrică – două fabrici', 'фабрика, завод'],
      ['o investiție – două investiții', 'инвестиция'],
      ['o autostradă – două autostrăzi', 'автомагистраль'],
      ['un guvern – două guverne', 'правительство'],
      ['o companie – două companii', 'компания'],
      ['un prag – două praguri', 'порог'],
      ['un buzunar – două buzunare', 'карман'],
      ['a crește (cresc)', 'расти'],
      ['a cheltui (cheltuiesc)', 'тратить'],
      ['a depăși (depășesc)', 'превышать'],
      ['a rambursa (rambursez)', 'погашать (кредит)'],
      ['a reduce (reduc)', 'сокращать'],
      ['net, netă', 'чистый (о доходе)'],
      ['modest, modestă', 'скромный'],
      ['o bancă – două bănci', 'банк; скамейка', 'Unde este banca?', 'Где банк?', 'T1089733'],
      ['o datorie – două datorii', 'долг'],
      ['un proiect – două proiecte', 'проект'],
      ['real, reală', 'реальный'],
    ]},
    { group: 'Генитив и датив определителей', items: [
      ['acestui, acestei', 'этого, этой; этому', 'Cine este autorul acestei cărți?', 'Кто автор этой книги?', 'T698957'],
      ['acestor', 'этих; этим', 'Bunicii acestor copii au nouăzeci de ani.', 'Бабушке и дедушке этих детей по девяносто лет.', 'T11767047'],
      ['acelui, acelei', 'того, той', 'Care sunt versurile acelui cântec?', 'Какие слова у той песни?', 'T7361690'],
      ['celui, celor', 'того, тех (кто)', 'Rockul este muzica celor tineri.', 'Рок — музыка молодых.', 'T1136536'],
      ['tuturor', 'всем, всех', 'Le-a plăcut tuturor.', 'Всем понравилось.', 'T11508825'],
      ['fiecărui, fiecărei', 'каждого, каждой', 'Am steagurile fiecărei țări în lume.', 'У меня есть флаги каждой страны мира.', 'T8221512'],
      ['oricărui', 'любого', 'Acum era în afara oricărui pericol.', 'Теперь она была вне всякой опасности.', 'T708981'],
      ['unei, unor', 'одной; неким', 'Suntem în mijlocul unei crize.', 'Мы в разгаре кризиса.', 'T4903366'],
      ['cuiva', 'кому-то', 'I-a spus cuiva lui Tom?', 'Кто-нибудь сказал Тому?', 'T8398048'],
      ['nimănui', 'никому; ничей', 'Nu este vina nimănui.', 'Никто не виноват.', 'T8605713'],
    ]},
  ],

  texts: [
    { title: 'Vești bune de la Institutul de Statistică (Хорошие новости от Института статистики)', src: ['ov2', 'Test 3, I'],
      task: 'Найди генитивы (economia României, buzunarele românilor, vânzările fabricilor). Что выросло в 2014 году и что не работает?',
      paras: [
        ['Vești bune de la Institutul de Statistică. Deși specialiștii se așteptau ca economia României să crească doar cu 2%, ea a crescut anul trecut cu aproape 3%. Noutatea o reprezintă consumul, care dă semne de revenire după cinci ani de criză economică.',
          'Хорошие новости от Института статистики. Хотя специалисты ожидали, что экономика Румынии вырастет лишь на 2%, в прошлом году она выросла почти на 3%. Новость в том, что потребление подаёт признаки восстановления после пяти лет экономического кризиса.'],
        ['Specialiștii în economie spun că românii cheltuiesc mai mulți bani în magazine. Și exporturile au mers neașteptat de bine. Anul trecut, pentru prima dată în istorie, bunurile produse în România și vândute în străinătate au depășit pragul de 50 de miliarde de euro.',
          'Экономисты говорят, что румыны тратят больше денег в магазинах. И экспорт шёл неожиданно хорошо. В прошлом году впервые в истории товары, произведённые в Румынии и проданные за рубежом, превысили порог в 50 миллиардов евро.'],
        ['Cei care și-au rambursat creditele sau n-au probleme cu ratele au ieșit mai des la cumpărături, spre deosebire de anii trecuți, când preferau să țină banii la saltea.',
          'Те, кто погасил кредиты или не имеет проблем с выплатами, стали чаще ходить за покупками — в отличие от прошлых лет, когда предпочитали держать деньги «под матрасом».'],
        ['Singurul motor al economiei care nu funcționează sunt construcțiile, pentru că guvernul a redus cheltuielile de investiții pentru autostrăzi și alte proiecte.',
          'Единственный двигатель экономики, который не работает, — строительство, потому что правительство сократило инвестиционные расходы на автомагистрали и другие проекты.'],
      ],
      notes: [
        ['dă semne de revenire', 'подаёт признаки восстановления'],
        ['neașteptat de bine', 'неожиданно хорошо'],
        ['spre deosebire de', 'в отличие от'],
        ['a ține banii la saltea', 'держать деньги под матрасом'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'dem', type: 'choice', title: 'acestui, acestei, acestor',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'El se opune ___ proiect.', opts: ['acestui', 'acestei', 'acestor'], a: 'acestui' },
        { q: 'Care este sensul ___ fraze?', opts: ['acestui', 'acestei', 'acestor'], a: 'acestei' },
        { q: 'Termenul ___ facturi este azi.', opts: ['acestui', 'acestei', 'acestor'], a: 'acestei' },
        { q: 'Mi se par prea mari buzunarele ___ pantaloni.', opts: ['acestui', 'acestei', 'acestor'], a: 'acestor' },
        { q: '___ om îi lipsește curajul.', opts: ['Acestui', 'Acestei', 'Acest'], a: 'Acestui' },
        { q: 'Puteți găsi aria ___ pătrat?', opts: ['acestui', 'acestei', 'acest'], a: 'acestui' },
        { q: 'Acțiunile ___ companii au fost vândute publicului.', opts: ['acestui', 'acestei', 'acestor'], a: 'acestor' },
      ] },
    { id: 'other', type: 'choice', title: 'celui, tuturor, fiecărui…',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Nu mușca niciodată mâna ___ care te hrănește.', opts: ['celui', 'celei', 'celor'], a: 'celui' },
        { q: 'Faceți bine ___ ce vă urăsc.', opts: ['celor', 'celui', 'cei'], a: 'celor' },
        { q: 'Salutare ___!', opts: ['tuturor', 'toți', 'toate'], a: 'tuturor' },
        { q: 'La începutul ___ sfârșit de săptămână sunt în același timp obosit și bucuros.', opts: ['fiecărui', 'fiecărei', 'fiecare'], a: 'fiecărui' },
        { q: 'Sătenii au avut prejudecăți împotriva ___ nou-venit.', opts: ['oricărui', 'oricărei', 'oricare'], a: 'oricărui' },
        { q: '___ studenți le place cursul ăsta, altor nu.', opts: ['Unor', 'Unui', 'Unei'], a: 'Unor' },
        { q: 'Urechile ___ iepure sunt lungi.', opts: ['unui', 'unei', 'unor'], a: 'unui' },
        { q: 'Tata va fi supus ___ operații.', opts: ['unei', 'unui', 'unor'], a: 'unei' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (экономика)',
      help: 'Утверждения из учебника (ov2, Test 3, A).',
      items: [
        { q: 'Ieșirea din criza economică o marchează creșterea consumului. — ___', a: 'adevărat' },
        { q: 'În anul 2014 nu a avut loc nicio creștere reală a salariului mediu. — ___', a: 'fals' },
        { q: 'Faptul că românii nu merg la cumpărături se vede în parcările goale ale mallurilor. — ___', a: 'fals' },
        { q: 'Fabricile de mașini Dacia și Ford au susținut economia României prin vânzările lor crescute. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Cine este', 'autorul', 'acestei', 'cărți?'], a: 'Cine este autorul acestei cărți?' },
        { words: ['Rockul', 'este muzica', 'celor', 'tineri.'], a: 'Rockul este muzica celor tineri.' },
        { words: ['Unor oameni', 'le e frică', 'de fantome.'], a: 'Unor oameni le e frică de fantome.' },
      ] },
  ],

  sentences: [
    ['Он выступает против этого проекта.', 'El se opune acestui proiect.'],
    ['Этому человеку не хватает смелости.', 'Acestui om îi lipsește curajul.'],
    ['Каков смысл этой фразы?', 'Care este sensul acestei fraze?'],
    ['Кто автор этой книги?', 'Cine este autorul acestei cărți?'],
    ['Срок оплаты этого счёта — сегодня.', 'Termenul acestei facturi este azi.'],
    ['Какова длина того горного маршрута?', 'Care este lungimea acelui traseu montan?'],
    ['Сколько лет самому старшему?', 'Care este vârsta celui mai vechi?'],
    ['Рок — музыка молодых.', 'Rockul este muzica celor tineri.'],
    ['Привет всем!', 'Salut tuturor!'],
    ['Всем понравилось.', 'Le-a plăcut tuturor.'],
    ['У меня есть флаги каждой страны мира.', 'Am steagurile fiecărei țări în lume.'],
    ['Теперь она была вне всякой опасности.', 'Acum era în afara oricărui pericol.'],
    ['Он был сыном богатого купца.', 'El era fiul unui negustor bogat.'],
    ['Мы в разгаре кризиса.', 'Suntem în mijlocul unei crize.'],
    ['Некоторые люди этого не любят.', 'Unor oameni nu le place asta.'],
    ['Кому-то было не всё равно?', 'I-a păsat cuiva?'],
    ['Никто не виноват.', 'Nu este vina nimănui.'],
    ['Я не хотел ничьей смерти.', 'Nu voiam moartea nimănui.'],
    ['Зарплата маленькая.', 'Salariul este mic.'],
    ['Я не снижаю вам зарплату.', 'Nu vă micșorez salariile.'],
    ['Влияние кризиса огромно.', 'Impactul crizei este enorm.'],
  ],
});
