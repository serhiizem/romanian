/* Урок 16 · по учебникам: ov1 U12 «Gradele de comparație», md1 10.1–10.2 (Кишинёв, транспорт), md2 3.1 «Numeralul ordinal». */
COURSE.lesson({
  id: 'L16',
  num: 16,
  title: 'Сравнение. Порядковые числительные',
  intro: '«Выше, чем», «такой же, как», «самый высокий» — в румынском всё строится одним словом <i>mai</i>: <i>mai înalt decât</i>, <i>cel mai înalt</i>. Порядковые: <i>primul, al doilea, a treia…</i> — ты уже видел их в <i>anul al II-lea</i>, <i>secolul al nouăsprezecelea</i>. Тема — город и транспорт.',

  grammar: `
<h3 class="sub">1. Степени сравнения</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>обычная</th><td>Maria este o fată <b>înaltă</b>.</td></tr>
    <tr><th>больше</th><td>Maria este <b>mai</b> înaltă <b>decât / ca</b> Alina.</td></tr>
    <tr><th>столько же</th><td>Maria este <b>la fel de</b> înaltă <b>ca</b> Georgeta.</td></tr>
    <tr><th>меньше</th><td>Alina este <b>mai puțin</b> înaltă <b>decât</b> Maria.</td></tr>
    <tr><th>самый</th><td>Maria este <b>cea mai</b> înaltă fată <b>dintre</b> toate.</td></tr>
    <tr><th>очень</th><td>Mihaela este o fată <b>foarte</b> înaltă.</td></tr>
  </tbody>
</table>
<ul>
  <li><i>decât</i> и <i>ca</i> («чем») взаимозаменяемы: <i>Sunt mai tânăr ca el = Sunt mai tânăr decât el.</i></li>
  <li>После <i>decât / ca</i> местоимение в винительном: <i>decât <b>mine</b>, ca <b>tine</b></i>, но <i>ca el, ca ea</i>.</li>
  <li><b>cel mai</b> согласуется с существительным: <i><b>cel</b> mai înalt băiat, <b>cea</b> mai frumoasă fată, <b>cei</b> mai buni prieteni, <b>cele</b> mai importante manifestări</i>.</li>
  <li>«Самый … в» — <i>din</i>: <i>cel mai mare oraș din țară, cel mai înalt din clasă</i>.</li>
  <li>Наречия так же: <i>mai bine</i> (лучше), <i>mai mult</i> (больше), <i>cel mai bine</i> (лучше всех).</li>
</ul>

<h3 class="sub">2. Порядковые числительные</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>м. / ср.</th><th>ж.</th></tr></thead>
  <tbody>
    <tr><th>1</th><td><b>primul</b> (primii)</td><td><b>prima</b> (primele)</td></tr>
    <tr><th>2</th><td>al doi<b>lea</b></td><td>a doua</td></tr>
    <tr><th>3</th><td>al trei<b>lea</b></td><td>a treia</td></tr>
    <tr><th>4</th><td>al patru<b>lea</b></td><td>a patra</td></tr>
    <tr><th>5</th><td>al cinci<b>lea</b></td><td>a cincea</td></tr>
    <tr><th>6</th><td>al șase<b>lea</b></td><td>a șasea</td></tr>
    <tr><th>8</th><td>al opt<b>ulea</b></td><td>a opta</td></tr>
    <tr><th>10</th><td>al zece<b>lea</b></td><td>a zecea</td></tr>
    <tr><th>20</th><td>al douăzeci<b>lea</b></td><td>a douăzecea</td></tr>
  </tbody>
</table>
<p>Правило: <b>al</b> + число + <b>-lea</b> (м.) / <b>a</b> + число + <b>-a</b> (ж.). «Первый» — особое слово и стоит перед существительным: <i>primul pas, prima zi</i>; остальные чаще после: <i>clasa a cincea, secolul al nouăsprezecelea</i>. Цифрами: <i>al II-lea, a V-a</i>.</p>
<p>Этажи и номера — количественным: <i>la etajul opt, troleibuzul 22</i>.</p>
`,

  words: [
    { group: 'Сравнение', items: [
      ['mai … decât / ca', 'более … чем', 'Sunt mai tânăr decât el.', 'Я моложе него.', 'T8925663'],
      ['la fel de … ca', 'такой же … как', 'Sunt la fel de înalt ca el.', 'Я такой же высокий, как он.', 'T2705294'],
      ['mai puțin … decât', 'менее … чем', 'Este mai puțin răbdător decât fratele său.', 'Он менее терпелив, чем его брат.', 'T1138081'],
      ['cel mai, cea mai', 'самый', 'Este cea mai frumoasă fată.', 'Она самая красивая девушка.', 'T8881360'],
      ['mai bine', 'лучше', 'Înoți mult mai bine decât el.', 'Ты плаваешь гораздо лучше него.', 'T1136688'],
      ['mai mult', 'больше', 'Pe tine te iubesc mai mult decât pe ea.', 'Тебя я люблю больше, чем её.', 'T2705081'],
      ['înalt, înaltă', 'высокий', 'Tom este cel mai înalt din familia sa.', 'Том самый высокий в семье.', 'T11622690'],
      ['scund, scundă', 'низкорослый', 'Sunt cel mai scund din clasa mea.', 'Я самый низкий в классе.', 'T8962702'],
      ['tânăr, tânără', 'молодой', 'Pare tânăr.', 'Он молодо выглядит.', 'T2705299'],
      ['bătrân, bătrână', 'старый (о людях)', 'Ești bătrân.', 'Ты старый.', 'T9308998'],
      ['deștept, deșteaptă', 'умный', 'Ești mai deștept decât el.', 'Ты умнее него.', 'T12350644'],
      ['gras, grasă', 'толстый', 'Sunt prea gras.', 'Я слишком толстый.', 'T5299723'],
      ['slab, slabă', 'худой; слабый', 'Tom e slab.', 'Том слаб.', 'T8407431'],
      ['bogat, bogată', 'богатый', 'Sunt la fel de bogat ca el.', 'Я так же богат, как он.', 'T10550760'],
      ['sărac, săracă', 'бедный', 'Sunt foarte sărac.', 'Я очень беден.', 'T2639064'],
      ['lung, lungă', 'длинный', 'Am cel mai lung păr din clasă.', 'У меня самые длинные волосы в классе.', 'T2705207'],
      ['scurt, scurtă', 'короткий', 'Are părul scurt.', 'У неё короткие волосы.', 'T448266'],
      ['ușor, ușoară', 'лёгкий', 'Nu este așa de ușor.', 'Это не так просто.', 'T6582971'],
      ['adânc, adâncă', 'глубокий', 'Care este marea cea mai adâncă din lume?', 'Какое море самое глубокое в мире?', 'T13907843'],
    ]},
    { group: 'Порядковые', items: [
      ['primul, prima', 'первый, первая', 'Astăzi e prima zi.', 'Сегодня первый день.', 'T13506663'],
      ['al doilea, a doua', 'второй, вторая'],
      ['al treilea, a treia', 'третий, третья'],
      ['prima dată', 'в первый раз', 'Nu este prima dată.', 'Это не в первый раз.', 'T10787672'],
      ['un secol – două secole', 'век', 'Castelul acesta este din secolul al treisprezecelea.', 'Этот замок — тринадцатого века.', 'T13771827'],
      ['un etaj – două etaje', 'этаж', 'Locuiesc la primul etaj.', 'Я живу на первом этаже.', 'T9370835'],
    ]},
    { group: 'Город и транспорт', items: [
      ['o capitală – două capitale', 'столица', 'Moscova este capitala Rusiei.', 'Москва — столица России.', 'T9255994'],
      ['un locuitor – doi locuitori', 'житель', 'Sunt un locuitor al orașului.', 'Я житель города.', 'T6635672'],
      ['un monument – două monumente', 'памятник'],
      ['o clădire – două clădiri', 'здание'],
      ['un râu – două râuri', 'река'],
      ['un taxi – două taxiuri', 'такси'],
      ['o stație – două stații', 'остановка, станция', 'Acest tren oprește în fiecare stație.', 'Этот поезд останавливается на каждой станции.', 'T862434'],
      ['un pasager – doi pasageri', 'пассажир', 'Acești pasageri sunt din Coreea de Sud.', 'Эти пассажиры из Южной Кореи.', 'T13856326'],
      ['un avion – două avioane', 'самолёт', 'Văd un avion.', 'Я вижу самолёт.', 'T9080091'],
      ['un vapor – două vapoare', 'корабль, теплоход'],
      ['un troleibuz – două troleibuze', 'троллейбус'],
      ['o bicicletă – două biciclete', 'велосипед', 'Aveți o bicicletă?', 'У вас есть велосипед?', 'T1160422'],
      ['a zbura (zbor)', 'летать', 'Păsările zboară în jurul castelului.', 'Вокруг замка летают птицы.', 'T13637067'],
      ['a se grăbi (mă grăbesc)', 'торопиться', 'Trebuie să mă grăbesc.', 'Мне нужно спешить.', 'T2705561'],
      ['a se afla (mă aflu)', 'находиться', 'Unde se află monumentul lui Hristo Botev?', 'Где находится памятник Христо Ботеву?'],
      ['departe', 'далеко', 'Este foarte departe.', 'Это очень далеко.', 'T6581847'],
    ]},
  ],

  texts: [
    { title: 'La o plimbare prin Chișinău (Прогулка по Кишинёву)', src: ['md1', 'урок 10.1, упр. 1 и 3'],
      task: 'Найди превосходную степень (cel mai…, cele mai…). Как называют Кишинёв и почему?',
      paras: [
        ['Bine ați venit la Chișinău, capitala Republicii Moldova! Chișinăul este cel mai mare oraș al țării. Orașul are o istorie de aproape 600 de ani, dar rămâne tânăr și frumos.',
          'Добро пожаловать в Кишинёв, столицу Республики Молдова! Кишинёв — самый большой город страны. У города почти 600-летняя история, но он остаётся молодым и красивым.'],
        ['În centrul capitalei se află Piața Marii Adunări Naționale în care au loc cele mai importante manifestări culturale.',
          'В центре столицы находится площадь Великого Национального Собрания, где проходят самые важные культурные мероприятия.'],
        ['Chișinău este capitala, cel mai mare oraș și centrul administrativ, teritorial, economic, științific și cultural al Republicii Moldova. Prin oraș curge râul Bâc, un afluent al Nistrului.',
          'Кишинёв — столица, крупнейший город и административный, территориальный, экономический, научный и культурный центр Республики Молдова. Через город течёт река Бык, приток Днестра.'],
        ['Chișinăul este supranumit „Orașul din piatră albă”, deoarece un număr mare de clădiri sunt construite din piatră albă de calcar. În 2020, Chișinăul număra peste 738.500 de locuitori.',
          'Кишинёв называют «Городом из белого камня», потому что многие здания построены из белого известняка. В 2020 году в Кишинёве было более 738 500 жителей.'],
      ],
      notes: [
        ['supranumit', 'прозванный'],
        ['domnitor', 'господарь (правитель)'],
      ],
    },
    { title: 'Mijloace de transport (Виды транспорта)', src: ['md1', 'урок 10.2, упр. 1'],
      task: 'На чём ездят в будни? Что выбирает молодёжь?',
      paras: [
        ['Ne place să călătorim! Călătorim iarna la munte, vara la mare, iar primăvara și toamna ne place să vizităm țări străine. Când plecăm mai departe, putem să zburăm cu avionul, să mergem cu trenul sau cu autocarul. Dar cât de frumoasă este o călătorie pe mare cu vaporul!',
          'Мы любим путешествовать! Зимой ездим в горы, летом на море, а весной и осенью любим посещать другие страны. Когда едем дальше, можем лететь самолётом, ехать поездом или автобусом. А как прекрасно путешествие по морю на теплоходе!'],
        ['În zilele de lucru noi folosim transportul în comun. La serviciu mergem cu autobuzul, cu troleibuzul sau cu tramvaiul. Dacă ne grăbim, luăm microbuzul sau comandăm un taxi. Tinerii preferă să se deplaseze cu motocicleta, cu trotineta sau cu bicicleta. Unii merg la serviciu pe jos.',
          'В будни мы пользуемся общественным транспортом. На работу ездим автобусом, троллейбусом или трамваем. Если торопимся, берём маршрутку или вызываем такси. Молодёжь предпочитает мотоцикл, самокат или велосипед. Некоторые ходят на работу пешком.'],
        ['Să nu uităm și de persoanele romantice! Acestea pot să organizeze o călătorie cu elicopterul sau cu balonul cu aer cald. Le dorim tuturor: Drum bun!',
          'Не забудем и о романтиках! Они могут устроить путешествие на вертолёте или на воздушном шаре. Желаем всем: счастливого пути!'],
      ],
      notes: [
        ['transportul în comun', 'общественный транспорт'],
        ['Drum bun!', 'Счастливого пути!'],
      ],
    },
    { title: 'Primul taxi din Chișinău (Первое такси в Кишинёве)', src: ['md2', 'урок 3.1, упр. 8 и 11'],
      task: 'Найди порядковые числительные. Когда в Кишинёве появилось первое такси?',
      paras: [
        ['Prima Stație de salvare din Republica Moldova a fost deschisă în orașul Chișinău la mijlocul secolului al douăzecelea, la 4 septembrie 1944. Stația avea doar o caretă cu doi cai, care deservea bolnavii în stare gravă la domiciliu sau în locurile publice.',
          'Первая станция скорой помощи в Республике Молдова была открыта в Кишинёве в середине двадцатого века, 4 сентября 1944 года. У станции была всего одна карета с двумя лошадьми, которая обслуживала тяжелобольных на дому или в общественных местах.'],
        ['Pe teritoriul României, serviciul de taximetrie a fost organizat în secolul al douăzecilea, între anii 1953 și 1954. La Chișinău, primul taxi a apărut în anul 1909.',
          'На территории Румынии служба такси была организована в двадцатом веке, в 1953–1954 годах. В Кишинёве первое такси появилось в 1909 году.'],
      ],
      notes: [
        ['stație de salvare', 'станция скорой помощи'],
        ['taximetrie', 'служба такси'],
      ],
    },
  ],

  dialogues: [
    { title: 'Cum pot să ajung?', src: ['md1', 'урок 10.2, упр. 4'], lines: [
      ['A', 'Bună ziua, domnule! Unde se află monumentul lui Hristo Botev?', 'Добрый день! Где находится памятник Христо Ботеву?'],
      ['B', 'Bună ziua! Monumentul lui Hristo Botev e situat în sectorul Botanica, pe strada cu același nume – Hristo Botev.', 'Добрый день! Памятник Христо Ботеву находится в секторе Ботаника, на одноимённой улице — Христо Ботев.'],
      ['A', 'Cum pot să ajung la monumentul poetului?', 'Как мне добраться до памятника поэту?'],
      ['B', 'Trebuie să luați troleibuzul 4 până la stația terminus.', 'Вам нужно сесть на троллейбус 4 до конечной.'],
      ['A', 'E departe?', 'Это далеко?'],
      ['B', 'Da, cu troleibuzul veți ajunge în jumătate de oră. E bine să fiți atent la anunțarea stațiilor.', 'Да, на троллейбусе доберётесь за полчаса. Внимательно слушайте объявления остановок.'],
      ['A', 'Mulțumesc! La revedere!', 'Спасибо! До свидания!'],
      ['B', 'La revedere! Să aveți o zi bună!', 'До свидания! Хорошего дня!'],
    ]},
  ],

  sets: [
    { id: 'cmp', type: 'choice', opts: ['decât', 'ca', 'la fel de', 'mai puțin'], title: 'decât, ca, la fel de',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Sunt mai tânăr ___ el.', a: 'decât' },
        { q: 'Sunt la fel de înalt ___ el.', a: 'ca' },
        { q: 'Astăzi este ___ cald ca ieri.', a: 'la fel de' },
        { q: 'Este ___ răbdător decât fratele său.', a: 'mai puțin' },
        { q: 'Ești mai curajos ___ mine.', a: 'decât' },
        { q: 'Ea este ___ timidă ca mine.', a: 'la fel de' },
        { q: 'El citește ___ decât mine.', a: 'mai puțin' },
      ] },
    { id: 'cel', type: 'choice', opts: ['cel', 'cea', 'cei', 'cele'], title: 'cel, cea, cei, cele mai',
      help: 'Предложения — Tatoeba и учебник (md1, урок 10.1).',
      items: [
        { q: 'Este ___ mai frumoasă fată.', a: 'cea' },
        { q: 'Este ___ mai înalt băiat.', a: 'cel' },
        { q: 'Chișinăul este ___ mai mare oraș al țării.', a: 'cel' },
        { q: 'În piață au loc ___ mai importante manifestări culturale.', a: 'cele' },
        { q: 'Care este marea ___ mai adâncă din lume?', a: 'cea' },
        { q: 'Primii ani de școală au fost ___ mai frumoși.', a: 'cei' },
      ] },
    { id: 'pron', type: 'choice', title: 'чем я, чем ты',
      help: 'После decât/ca — mine, tine. Предложения — Tatoeba.',
      items: [
        { q: 'Sunt mai bun ca ___.', opts: ['tine', 'tu', 'te'], a: 'tine' },
        { q: 'Ești mai curajos decât ___.', opts: ['mine', 'eu', 'mă'], a: 'mine' },
        { q: 'Ești la fel de studios ca ___.', opts: ['mine', 'eu', 'meu'], a: 'mine' },
        { q: 'Ești mai rău decât ___.', opts: ['Tom', 'lui Tom', 'pe Tom'], a: 'Tom' },
      ] },
    { id: 'ord', type: 'choice', title: 'Порядковые',
      help: 'Из учебника (ov2, U6, упр. 6) и Tatoeba.',
      items: [
        { q: '(2) ___ test a fost mai ușor.', opts: ['Al doilea', 'A doua', 'Al doi'], a: 'Al doilea' },
        { q: 'În (4) ___ zi a excursiei am vizitat Cetatea Râșnov.', opts: ['a patra', 'al patrulea', 'patra'], a: 'a patra' },
        { q: 'Ca să ajungeți în centru, trebuie să coborâți la ___ stație.', opts: ['a doua', 'al doilea', 'doua'], a: 'a doua' },
        { q: 'Poetul Mihai Eminescu a trăit în secolul ___.', opts: ['al nouăsprezecelea', 'a nouăsprezecea', 'nouăsprezece'], a: 'al nouăsprezecelea' },
        { q: 'Astăzi e ___ zi.', opts: ['prima', 'primul', 'una'], a: 'prima' },
        { q: 'Am făcut ___ pas.', opts: ['primul', 'prima', 'unul'], a: 'primul' },
        { q: 'Familia Popescu are mulți copii. ___ este Gheorghiță.', opts: ['Al cincilea', 'A cincea', 'Cinci'], a: 'Al cincilea' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (Кишинёв)',
      help: 'По текстам урока (md1, урок 10.1; md2, урок 3.1).',
      items: [
        { q: 'Chișinăul este cel mai mare oraș al țării. — ___', a: 'adevărat' },
        { q: 'Prin oraș curge râul Nistru. — ___', a: 'fals' },
        { q: 'La Chișinău, primul taxi a apărut în anul 1909. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Sunt', 'cel mai', 'scund', 'din', 'clasa mea.'], a: 'Sunt cel mai scund din clasa mea.' },
        { words: ['Ești', 'mai', 'deștept', 'decât', 'el.'], a: 'Ești mai deștept decât el.' },
        { words: ['El', 'este', 'la fel de', 'înalt', 'ca ea.'], a: 'El este la fel de înalt ca ea.' },
        { words: ['Biroul lui', 'este', 'la', 'etajul', 'opt.'], a: 'Biroul lui este la etajul opt.' },
        { words: ['Nu', 'este', 'prima', 'dată.'], a: 'Nu este prima dată.' },
      ] },
  ],

  sentences: [
    ['Я лучше тебя.', 'Sunt mai bun ca tine.'],
    ['Я моложе него.', 'Sunt mai tânăr decât el.'],
    ['Ты храбрее меня.', 'Ești mai curajos decât mine.'],
    ['Ты хуже Тома.', 'Ești mai rău decât Tom.'],
    ['Я знаю больше тебя.', 'Știu mai multe ca tine.'],
    ['Я такой же высокий, как он.', 'Sunt la fel de înalt ca el.'],
    ['Сегодня так же тепло, как вчера.', 'Astăzi este la fel de cald ca ieri.'],
    ['Он читает меньше меня.', 'El citește mai puțin decât mine.'],
    ['Я лучший.', 'Sunt cel mai bun.'],
    ['Ты самый высокий.', 'Tu ești cel mai înalt.'],
    ['Она самая красивая девушка.', 'Este cea mai frumoasă fată.'],
    ['Я самый низкий в классе.', 'Sunt cel mai scund din clasa mea.'],
    ['Какая гора самая высокая в мире?', 'Care munte este cel mai înalt din lume?'],
    ['Это очень далеко.', 'Este foarte departe.'],
    ['Это не очень дорого.', 'Nu este foarte scump.'],
    ['Сегодня первый день.', 'Astăzi e prima zi.'],
    ['Это не в первый раз.', 'Nu este prima dată.'],
    ['Я живу на первом этаже.', 'Locuiesc la primul etaj.'],
    ['Его офис на восьмом этаже.', 'Biroul lui este la etajul opt.'],
    ['Москва — столица России.', 'Moscova este capitala Rusiei.'],
    ['Мне нужно спешить.', 'Trebuie să mă grăbesc.'],
  ],
});
