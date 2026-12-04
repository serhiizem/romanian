/* Урок 27 · по учебнику ov2 U8 «Alimentația sănătoasă» (герундий, супин, același / celălalt). */
COURSE.lesson({
  id: 'L27',
  num: 27,
  title: 'Герундий и супин',
  intro: 'Две «книжные» формы, которые сокращают фразу. <b>Герундий</b> — русское деепричастие: <i>mergând</i> — идя, <i>având</i> — имея, <i>gândindu-se</i> — думая. <b>Супин</b> — <i>de</i> + причастие: <i>ceva de băut</i> — что-нибудь попить, <i>greu de spus</i> — трудно сказать, <i>mașină de spălat</i> — стиральная машина. Плюс <i>același</i> «тот же» и <i>celălalt</i> «другой». Тема — здоровое питание.',

  grammar: `
<h3 class="sub">1. Герундий: -ând / -ind</h3>
<p>Убираем окончание инфинитива и добавляем <b>-ând</b> (большинство) или <b>-ind</b> (глаголы на <i>-i</i>):</p>
<table class="rule small conj1">
  <tbody>
    <tr><th>-a</th><td>a lucra → lucr<b>ând</b>, a aștepta → așteptând</td></tr>
    <tr><th>-ea</th><td>a putea → put<b>ând</b>, a vedea → <b>văzând</b>, a avea → având</td></tr>
    <tr><th>-e</th><td>a merge → merg<b>ând</b>, a face → făcând, a spune → spunând</td></tr>
    <tr><th>-i</th><td>a veni → ven<b>ind</b>, a citi → citind, a fugi → fugind</td></tr>
    <tr><th>-î</th><td>a hotărî → hotăr<b>ând</b>, a coborî → coborând</td></tr>
    <tr><th>a fi</th><td><b>fiind</b></td></tr>
  </tbody>
</table>
<p>Отрицание — приставка <b>ne-</b>: <i>neavând bani</i> — не имея денег, <i>nefiind acolo</i>.</p>
<p>Местоимения — <b>после</b>, через <i>-u-</i>: <i>gândindu-<b>mă</b>, uitându-<b>se</b>, așteptându-<b>l</b></i>; но <i>o</i>: <i>așteptând-<b>o</b>, făcând-o</i>.</p>
<p>Заменяет «когда / потому что»: <i>Când a ajuns acasă… → <b>Ajungând</b> acasă, a aprins lumina.</i> <i>Pentru că a învățat mult… → <b>Învățând</b> mult, a luat examenul.</i> После глаголов восприятия: <i>L-am văzut <b>fugind</b></i> — я видел, как он бежит.</p>

<h3 class="sub">2. Супин: de + причастие</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>«что делать»</th><td>Nu am nimic <b>de făcut</b>. Ai vrea ceva <b>de băut</b>?</td></tr>
    <tr><th>после прилагательных</th><td><b>greu de</b> spus, <b>ușor de</b> făcut, <b>bine de</b> știut</td></tr>
    <tr><th>после «надоело»</th><td>M-am săturat <b>de așteptat</b>. (= să aștept)</td></tr>
    <tr><th>назначение предмета</th><td>mașină <b>de spălat</b>, aparat <b>de fotografiat</b>, apă de băut</td></tr>
    <tr><th>с ne-</th><td>de <b>ne</b>uitat, de <b>ne</b>crezut, de <b>ne</b>înțeles</td></tr>
  </tbody>
</table>
<p class="cmp">Супин не меняется по родам: <i>un text greu de înțeles, o carte greu de înțeles</i>.</p>

<h3 class="sub">3. același, celălalt</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>тот же</th><th>другой</th></tr></thead>
  <tbody>
    <tr><th>м. ед.</th><td>același</td><td>celălalt</td></tr>
    <tr><th>ж. ед.</th><td>aceeași</td><td>cealaltă</td></tr>
    <tr><th>м. мн.</th><td>aceiași</td><td>ceilalți</td></tr>
    <tr><th>ж./ср. мн.</th><td>aceleași</td><td>celelalte</td></tr>
    <tr><th>ген./дат.</th><td>aceluiași, aceleiași, acelorași</td><td>celuilalt, celeilalte, celorlalți / celorlalte</td></tr>
  </tbody>
</table>
`,

  words: [
    { group: 'Питание', items: [
      ['o alimentație', 'питание'],
      ['un aliment – două alimente', 'продукт питания'],
      ['o legumă – două legume', 'овощ', 'Mănâncă multe legume.', 'Ешь много овощей.', 'T5156198'],
      ['o vitamină – două vitamine', 'витамин', 'Este plin de vitamine.', 'Он полон витаминов.', 'T13626579'],
      ['o proteină – două proteine', 'белок', 'În curând voi pierde această sursă de proteine.', 'Скоро я потеряю этот источник белка.', 'T10787957'],
      ['o grăsime – două grăsimi', 'жир', 'Pune grăsime în tigaie.', 'Смажь сковороду жиром.', 'T13626746'],
      ['zahăr', 'сахар', 'Noi nu avem zahăr.', 'У нас нет сахара.', 'T1118254'],
      ['o dietă – două diete', 'диета', 'Calciul lipsește din dieta lui.', 'В его рационе нет кальция.', 'T1143130'],
      ['o calorie – două calorii', 'калория'],
      ['o boală – două boli', 'болезнь'],
      ['o greutate – două greutăți', 'вес; трудность'],
      ['o farfurie – două farfurii', 'тарелка'],
      ['un creier – doi creieri', 'мозг'],
      ['un stomac – două stomacuri', 'желудок'],
      ['o făină', 'мука'],
      ['un ou – două ouă', 'яйцо'],
      ['sănătos, sănătoasă', 'здоровый', 'Mereu am fost sănătos.', 'Я всегда был здоров.', 'T12297620'],
      ['integral, integrală', 'цельнозерновой; полный'],
      ['sătul, sătulă', 'сытый'],
      ['a slăbi (slăbesc)', 'худеть', 'Slăbesc.', 'Я худею.', 'T5212298'],
      ['a se îngrășa (mă îngraș)', 'толстеть', 'Tom s-a îngrășat.', 'Том растолстел.', 'T8987263'],
      ['a consuma (consum)', 'потреблять'],
      ['a digera (diger)', 'переваривать'],
      ['a ține cont de', 'учитывать'],
      ['a sări peste o masă', 'пропустить приём пищи'],
      ['a se sătura (mă satur)', 'наесться; надоесть', 'M-am săturat de salate.', 'Мне надоели салаты.', 'T10252274'],
    ]},
    { group: 'Герундий и супин', items: [
      ['mergând', 'идя', 'Fluiera mergând.', 'Он насвистывал на ходу.', 'T1137984'],
      ['fiind', 'будучи', 'Fiind obosit, el se așază pe scaun.', 'Устав, он садится на стул.', 'T5139138'],
      ['citind', 'читая', 'Am fost treaz toată noapte citind.', 'Я всю ночь не спал — читал.', 'T6587368'],
      ['ascultând', 'слушая', 'Petrec mult timp ascultând muzică.', 'Я провожу много времени, слушая музыку.', 'T10450481'],
      ['gândindu-se', 'думая (о себе: он)', 'A adormit gândindu-se la ea.', 'Он уснул, думая о ней.', 'T10787560'],
      ['de făcut', 'сделать (что нужно)', 'Nu am nimic de făcut.', 'Мне нечего делать.', 'T9611610'],
      ['de băut', 'попить', 'Ai vrea ceva de băut?', 'Хочешь что-нибудь выпить?', 'T2536352'],
      ['greu de spus', 'трудно сказать', 'Este greu de spus cu certitudine.', 'Трудно сказать наверняка.', 'T13619553'],
      ['bine de știut', 'полезно знать', 'Asta e bine de știut.', 'Это полезно знать.', 'T3429042'],
      ['de neuitat', 'незабываемый', 'Primul dans cu el este de neuitat!', 'Первый танец с ним незабываем!', 'T14069861'],
      ['de necrezut', 'невероятно', 'De necrezut!', 'Невероятно!', 'T6574616'],
      ['o mașină de spălat', 'стиральная машина'],
      ['același, aceeași', 'тот же, та же', 'Este aceeași pălărie.', 'Это та же шляпа.', 'T9020062'],
      ['celălalt, cealaltă', 'другой, другая', 'Mă voi uita în cealaltă parte.', 'Я посмотрю в другую сторону.', 'T5120583'],
      ['ceilalți, celelalte', 'другие, остальные', 'Să-i găsim pe ceilalți.', 'Давай найдём остальных.', 'T7854033'],
    ]},
  ],

  texts: [
    { title: 'Cum mâncăm sănătos? (Как питаться здорово?)', src: ['ov2', 'U8, упр. 2'],
      task: 'Найди герундии (făcând, alegând, spunându-i, consumând) и супин (de așteptat). Какой приём пищи самый важный? Почему надо есть медленно?',
      paras: [
        ['Conform specialiștilor în nutriție, este important să avem 3 mese principale pe zi. Cea mai importantă masă din zi o reprezintă micul dejun, care trebuie să fie suficient de bogat pentru a pune în mișcare metabolismul. Cina este, cum era de așteptat, masa cea mai săracă ce nu trebuie luată mai târziu de orele 19:00 – 20:00, pentru a permite organismului să digere alimentele și să se relaxeze înainte de somn.',
          'По мнению специалистов по питанию, важно есть 3 раза в день. Самый важный приём пищи — завтрак: он должен быть достаточно сытным, чтобы запустить обмен веществ. Ужин, как и следовало ожидать, — самый лёгкий приём пищи, и его нельзя есть позже 19–20 часов, чтобы организм успел переварить еду и расслабиться перед сном.'],
        ['Poți să îți transformi alimentația, făcând-o mai sănătoasă, alegând pâine din cereale integrale în locul celorlalte tipuri de pâine albă, care conțin făină rafinată.',
          'Ты можешь изменить своё питание, сделав его здоровее: выбирая цельнозерновой хлеб вместо других видов белого хлеба, в которых рафинированная мука.'],
        ['Ritmul în care mănânci influențează cât de mult vei mânca, spun experții. Apetitul, cantitatea de alimente pe care o consumi și cât de sătul te simți după o masă sunt procese controlate de hormoni, iar acești hormoni transmit un semnal către creier, spunându-i dacă îți este foame sau dacă s-a instalat senzația de sațietate.',
          'Темп, в котором ты ешь, влияет на то, сколько ты съешь, говорят эксперты. Аппетит, количество съеденного и то, насколько ты сыт после еды, — процессы, которыми управляют гормоны; эти гормоны посылают сигнал в мозг, сообщая ему, голоден ли ты или уже наступило чувство насыщения.'],
        ['Nu te înfometa, nu sări peste mese și nu mânca în grabă! Cel mai bine este să iei mese regulate și să nu sari peste ultima masă a zilei, care trebuie să conțină alimente ușoare și sănătoase.',
          'Не морите себя голодом, не пропускайте приёмы пищи и не ешьте в спешке! Лучше всего есть регулярно и не пропускать последний приём пищи, в котором должны быть лёгкие и здоровые продукты.'],
      ],
      notes: [
        ['cum era de așteptat', 'как и следовало ожидать (супин)'],
        ['a pune în mișcare', 'запустить, привести в движение'],
        ['senzația de sațietate', 'чувство насыщения'],
        ['a se înfometa', 'морить себя голодом'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'form', type: 'choice', title: 'Образуй герундий',
      help: 'Глаголы из учебника (ov2, U8, упр. 12).',
      items: [
        { q: 'a dansa → ___', opts: ['dansând', 'dansind'], a: 'dansând' },
        { q: 'a opri → ___', opts: ['oprând', 'oprind'], a: 'oprind' },
        { q: 'a mânca → ___', opts: ['mâncând', 'mâncind'], a: 'mâncând' },
        { q: 'a aduce → ___', opts: ['aducând', 'aducind'], a: 'aducând' },
        { q: 'a vedea → ___', opts: ['vedând', 'văzând'], a: 'văzând' },
        { q: 'a vinde → ___', opts: ['vinzând', 'vânzând'], a: 'vânzând' },
        { q: 'a fi → ___', opts: ['fiind', 'fiând'], a: 'fiind' },
        { q: 'a nu avea → ___', opts: ['neavând', 'nu având'], a: 'neavând' },
      ] },
    { id: 'use', type: 'choice', title: 'Где герундий?',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'L-am văzut ___.', opts: ['fugind', 'fugit', 'să fugă'], a: 'fugind' },
        { q: 'Te-am prins ___ înghețată.', opts: ['mâncând', 'mâncat', 'mânca'], a: 'mâncând' },
        { q: 'Ne-am rătăcit ___ cu mașina.', opts: ['mergând', 'mers', 'mergem'], a: 'mergând' },
        { q: 'L-am văzut ___ la mine.', opts: ['uitându-se', 'se uitând', 'uitând-se'], a: 'uitându-se' },
        { q: 'Te-am văzut ___.', opts: ['uitându-te', 'te uitând', 'uitând-te'], a: 'uitându-te' },
        { q: '___ obosit, el se așază pe scaun.', opts: ['Fiind', 'Fost', 'Fi'], a: 'Fiind' },
      ] },
    { id: 'sup', type: 'choice', title: 'Супин',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'M-am săturat de ___.', opts: ['așteptat', 'așteptând', 'aștepta'], a: 'așteptat' },
        { q: 'Ai vrea ceva de ___?', opts: ['băut', 'bea', 'bând'], a: 'băut' },
        { q: 'Dragostea este greu de ___.', opts: ['definit', 'defini', 'definind'], a: 'definit' },
        { q: 'Am crezut că va fi ușor de ___.', opts: ['făcut', 'face', 'făcând'], a: 'făcut' },
        { q: 'Textul era de ___.', opts: ['neînțeles', 'neînțelegând', 'nu înțeles'], a: 'neînțeles' },
        { q: '___ de spus!', opts: ['Ușor', 'Ușoară', 'Ușori'], a: 'Ușor' },
      ] },
    { id: 'id', type: 'choice', title: 'același / celălalt',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Este ___ pălărie.', opts: ['același', 'aceeași', 'aceiași'], a: 'aceeași' },
        { q: 'Urmărim ___ lucru.', opts: ['același', 'aceeași', 'aceleași'], a: 'același' },
        { q: 'Nu sunt de ___ părere.', opts: ['aceiași', 'același', 'aceeași'], a: 'aceiași' },
        { q: 'Trăiesc ca toți ___.', opts: ['ceilalți', 'celălalt', 'celelalte'], a: 'ceilalți' },
        { q: 'Ia-o pe asta sau pe ___.', opts: ['cealaltă', 'celălalt', 'celelalte'], a: 'cealaltă' },
        { q: 'Au murit unul după ___.', opts: ['celălalt', 'cealaltă', 'ceilalți'], a: 'celălalt' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (питание)',
      help: 'Утверждения из учебника (ov2, U8, упр. 3).',
      items: [
        { q: 'Cartofii prăjiți nu sunt considerați legume sănătoase. — ___', a: 'adevărat' },
        { q: 'Sucurile de fructe sunt recomandate la micul dejun. — ___', a: 'fals' },
        { q: 'Trebuie să ai multe culori în farfurie. — ___', a: 'adevărat' },
        { q: 'Este bine să mâncăm mult, des și repede. — ___', a: 'fals' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Petrec', 'mult timp', 'ascultând', 'muzică.'], a: 'Petrec mult timp ascultând muzică.' },
        { words: ['A adormit', 'gândindu-se', 'la ea.'], a: 'A adormit gândindu-se la ea.' },
        { words: ['Mama', 'avea', 'multe', 'de făcut.'], a: 'Mama avea multe de făcut.' },
        { words: ['Asta', 'va fi', 'greu', 'de dovedit.'], a: 'Asta va fi greu de dovedit.' },
      ] },
  ],

  sentences: [
    ['Он насвистывал на ходу.', 'Fluiera mergând.'],
    ['Я видел, как он бежит.', 'L-am văzut fugind.'],
    ['Мы видели, как они уходят.', 'I-am văzut plecând.'],
    ['Я поймал тебя за поеданием мороженого.', 'Te-am prins mâncând înghețată.'],
    ['Мы заблудились, пока ехали на машине.', 'Ne-am rătăcit mergând cu mașina.'],
    ['Я видел, как он смотрит на меня.', 'L-am văzut uitându-se la mine.'],
    ['Он уснул, думая о ней.', 'A ațipit gândindu-se la ea.'],
    ['Устав, он садится на стул.', 'Fiind obosit, el se așază pe scaun.'],
    ['Мне нечего делать.', 'Nu am nimic de făcut.'],
    ['Столько всего нужно сделать!', 'Atât de multe de făcut!'],
    ['У тебя слишком много дел.', 'Ai prea multe de făcut.'],
    ['Это питьевая вода.', 'Asta este apă de băut.'],
    ['Мне надоело ждать.', 'M-am săturat de așteptat.'],
    ['Это трудно оправдать.', 'Este greu de justificat.'],
    ['Тебе трудно угодить.', 'Ești un om greu de mulțumit.'],
    ['Это не то же самое.', 'Nu este același.'],
    ['Я бы сказал тебе то же самое.', 'Ți-aș spune același lucru.'],
    ['Она выделяется среди остальных.', 'Ea se deosebește de ceilalți.'],
    ['Почему вы не едите овощи?', 'De ce nu mâncați legume?'],
    ['Он толстеет.', 'El se îngrașă.'],
    ['Мне надоели салаты.', 'M-am săturat de salate.'],
  ],
});
