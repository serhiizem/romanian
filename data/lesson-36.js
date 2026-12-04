/* Урок 36 · по учебнику ov2 Test 4 (тексты об истории письма и о воздухе) + ov2 U8 + descr B2 (инфинитив с предлогами; сложные предлоги с генитивом). */
COURSE.lesson({
  id: 'L36',
  num: 36,
  title: 'Инфинитив и сложные предлоги',
  intro: 'В книжной речи вместо <i>ca să</i> + сослагательное часто стоит инфинитив: <i><b>pentru a</b> nu uita</i> — чтобы не забыть, <i><b>fără a</b> spune nimic</i> — ничего не говоря, <i><b>înainte de a</b> intra</i>. И предлоги, которые требуют <b>генитива</b>: <i><b>datorită</b> sfatului</i>, <i><b>în ciuda</b> sărăciei</i>, <i><b>împotriva</b> războiului</i>. Тема — наука и история изобретений: как появилась ручка.',

  grammar: `
<h3 class="sub">1. Предлог + a + инфинитив</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>чтобы</th><td><b>pentru a</b>: Noi folosim cuvinte <b>pentru a comunica</b>. (= ca să comunicăm)</td></tr>
    <tr><th>не делая</th><td><b>fără a</b>: …vorbi ore întregi, <b>fără a spune</b> nimic. (= fără să spună)</td></tr>
    <tr><th>прежде чем</th><td><b>înainte de a</b>: Bate <b>înainte de a intra</b>.</td></tr>
    <tr><th>вместо</th><td><b>în loc de a</b> (книжн.) = în loc să</td></tr>
    <tr><th>после «способ, время»</th><td>metode <b>de a</b> le întări; talent remarcabil <b>de a</b> vorbi</td></tr>
  </tbody>
</table>
<p>Отрицание перед инфинитивом — <b>a nu</b>: <i>Pentru <b>a nu</b> uita anumite lucruri…</i></p>
<p class="cmp">Инфинитив не меняется по лицам, поэтому годится, только когда подлежащее одно и то же: <i>Mâncăm pentru a supraviețui.</i> Если разные — нужно <i>ca să</i>: <i>Îți spun ca să știi.</i></p>

<h3 class="sub">2. Предлоги с генитивом</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>благодаря</th><td><b>datorită</b> + дат.: datorită sfatului dumneavoastră</td></tr>
    <tr><th>вопреки</th><td><b>în ciuda</b> sărăciei, în ciuda furtunii</td></tr>
    <tr><th>против</th><td><b>împotriva</b> războiului, împotriva legii</td></tr>
    <tr><th>из-за</th><td><b>din cauza</b> zăpezii</td></tr>
    <tr><th>в течение</th><td><b>în timpul</b> postului; <b>de-a lungul</b> străzii — вдоль</td></tr>
    <tr><th>в результате</th><td><b>în urma</b> unei hotărâri; în urma ta — за тобой</td></tr>
    <tr><th>насчёт</th><td><b>în privința</b> meniului; <b>cu privire la</b> decizia lor</td></tr>
  </tbody>
</table>
<p>С обычным падежом: <b>conform</b> regulilor / <b>potrivit</b> surselor — согласно (+ дат.); <b>în funcție de</b> locație — в зависимости от; <b>în afară de</b> mine — кроме.</p>
`,

  words: [
    { group: 'История письма', items: [
      ['un scris', 'письмо, почерк'],
      ['o scriere – două scrieri', 'письменность'],
      ['un instrument – două instrumente', 'инструмент'],
      ['un semn – două semne', 'знак'],
      ['o scoarță – două scoarțe', 'кора'],
      ['un lut', 'глина'],
      ['un os – două oase', 'кость'],
      ['o pensulă – două pensule', 'кисть'],
      ['o pană – două pene', 'перо (птичье, для письма)'],
      ['peniță (ж.; мн. penițe)', 'перо (металлическое)'],
      ['o cerneală – două cerneluri', 'чернила'],
      ['un stilou – două stilouri', 'авторучка'],
      ['un pix – două pixuri', 'шариковая ручка'],
      ['o invenție – două invenții', 'изобретение'],
      ['un document – două documente', 'документ'],
      ['un călugăr – doi călugări', 'монах'],
      ['o biserică – două biserici', 'церковь'],
      ['a breveta (brevetez)', 'патентовать'],
      ['a ascuți (ascut)', 'точить'],
      ['a perfecționa (perfecționez)', 'совершенствовать'],
      ['a vărsa (vărs)', 'проливать'],
      ['ascuțit, ascuțită', 'острый'],
      ['mândru, mândră', 'гордый'],
      ['ieftin, ieftină', 'дешёвый'],
      ['o tehnică – două tehnici', 'техника, приём'],
      ['un efort – două eforturi', 'усилие'],
    ]},
    { group: 'Предлоги и инфинитив', items: [
      ['pentru a', 'чтобы (+ инф.)', 'Noi folosim cuvinte pentru a comunica.', 'Мы используем слова, чтобы общаться.', 'T6764110'],
      ['fără a', 'не (делая), без', 'Nimic nu este posibil fără a depune efort.', 'Без усилий ничего не возможно.', 'T5367143'],
      ['datorită', 'благодаря', 'Datorită sfatului dumneavoastră, am reușit.', 'Благодаря вашему совету я справился.', 'T4843331'],
      ['în ciuda', 'вопреки, несмотря на', 'În ciuda sărăciei, sunt fericit.', 'Несмотря на бедность, я счастлив.', 'T4980401'],
      ['împotriva', 'против', 'Suntem împotriva războiului.', 'Мы против войны.', 'T6566509'],
      ['din cauza', 'из-за', 'A întârziat din cauza zăpezii.', 'Он опоздал из-за снега.', 'T2077508'],
      ['conform', 'согласно', 'Trebuie să jucăm conform regulilor.', 'Мы должны играть по правилам.', 'T5001297'],
      ['potrivit', 'согласно (источнику)', 'Potrivit surselor, nu au existat victime.', 'По данным источников, жертв не было.', 'T6723195'],
      ['în funcție de', 'в зависимости от', 'Prețurile variază în funcție de locație.', 'Цены зависят от местоположения.', 'T5367190'],
      ['în afară de', 'кроме', 'Toată lumea în afară de Tom era acolo.', 'Там были все, кроме Тома.', 'T10734512'],
      ['în privința', 'насчёт, в отношении', 'Aveți vreo întrebare în privința meniului?', 'У вас есть вопросы по меню?', 'T6578155'],
      ['cu privire la', 'относительно', 'Ei m-au informat cu privire la decizia lor.', 'Они сообщили мне о своём решении.', 'T8948274'],
      ['de-a lungul', 'вдоль; на протяжении', 'Drumul merge de-a lungul mării.', 'Дорога идёт вдоль моря.', 'T11663458'],
      ['în timpul', 'во время', 'Ce mănânci în timpul postului?', 'Что ты ешь во время поста?', 'T12010009'],
      ['în loc de', 'вместо', 'Beau cafea în loc de lapte.', 'Я пью кофе вместо молока.', 'T7588919'],
    ]},
  ],

  texts: [
    { title: 'Cum a apărut stiloul? (Как появилась авторучка?)', src: ['ov2', 'Test 4, I C'],
      task: 'Найди инфинитивы с предлогами (pentru a nu uita, de a le întări) и предлоги с генитивом (cu ajutorul unor bucăți, în privința tehnicii). Кто первым запатентовал ручку с резервуаром?',
      paras: [
        ['Oare cum a apărut scrisul? Și cum s-au inventat primele instrumente folosite la scris? Cu siguranță că mulți dintre noi și-au pus aceste întrebări.',
          'Как же появилось письмо? И как были изобретены первые письменные принадлежности? Наверняка многие из нас задавались этими вопросами.'],
        ['Pentru a nu uita anumite lucruri, oamenii au început să facă diferite semne: pe scoarța copacilor, pe pietre, pe nisip. Primele „instrumente“ de scris au fost chiar degetele, iar apoi diferite bucăți de lemn.',
          'Чтобы не забыть определённые вещи, люди начали делать разные знаки: на коре деревьев, на камнях, на песке. Первыми «инструментами» письма были сами пальцы, а потом разные кусочки дерева.'],
        ['Dar cei care au început scrierea în adevăratul sens al cuvântului au fost sumerienii. Acum 3000 de ani, aceștia confectionau plăcuțe de lut pe care scriau cu ajutorul unor bucăți de os sau chiar bronz prelucrat.',
          'Но письменность в настоящем смысле слова начали шумеры. 3000 лет назад они делали глиняные таблички, на которых писали с помощью кусочков кости или даже обработанной бронзы.'],
        ['Călugării copiau de mână toate documentele, așa că aveau nevoie de ceva care să le ușureze munca. Astfel, a fost descoperită pana, flexibilă, ușor de ascuțit și de folosit.',
          'Монахи переписывали все документы от руки, поэтому им нужно было что-то, что облегчит работу. Так было открыто перо — гибкое, лёгкое в заточке и в использовании.'],
        ['Trebuie să fim mândri de faptul că românul Petrache Poenaru este cel care brevetează primul toc cu rezervor din lume, in anul 1827.',
          'Мы можем гордиться тем, что румын Петраке Поенару первым в мире запатентовал ручку с резервуаром — в 1827 году.'],
      ],
      notes: [
        ['în adevăratul sens al cuvântului', 'в настоящем смысле слова'],
        ['cu ajutorul', 'с помощью (+ ген.)'],
        ['ușor de ascuțit', 'легко заточить (супин)'],
        ['un toc cu rezervor', 'ручка с резервуаром'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'inf', type: 'choice', title: 'pentru a, fără a, înainte de a',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Mâncăm ___ supraviețui.', opts: ['pentru a', 'fără a', 'în loc de'], a: 'pentru a' },
        { q: 'Ce pot face ___ ajuta?', opts: ['pentru a', 'fără a', 'datorită'], a: 'pentru a' },
        { q: 'Nu puteți reuși ___ fi muncitori.', opts: ['fără a', 'pentru a', 'înainte de a'], a: 'fără a' },
        { q: 'Bate ___ intra.', opts: ['înainte de a', 'fără a', 'pentru a'], a: 'înainte de a' },
        { q: 'El era prea obosit ___ mai merge.', opts: ['pentru a', 'fără a', 'în ciuda'], a: 'pentru a' },
        { q: 'El nu e făcut pentru a ___ profesor.', opts: ['fi', 'fie', 'fost'], a: 'fi' },
      ] },
    { id: 'prep', type: 'choice', title: 'Сложные предлоги',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: '___ furtunii, el a ieșit afară.', opts: ['În ciuda', 'Datorită', 'Conform'], a: 'În ciuda' },
        { q: '___ eforturilor lor, nu au reușit.', opts: ['În ciuda', 'Datorită', 'În timpul'], a: 'În ciuda' },
        { q: '___ ochilor ei, o bufniță poate vedea foarte bine în întuneric.', opts: ['Datorită', 'În ciuda', 'În afară de'], a: 'Datorită' },
        { q: 'Tortura este ___ legii.', opts: ['împotriva', 'datorită', 'în timpul'], a: 'împotriva' },
        { q: 'Trei au votat ___ ideii.', opts: ['împotriva', 'conform', 'în ciuda'], a: 'împotriva' },
        { q: '___ relatărilor, nu s-au înregistrat pierderi.', opts: ['Conform', 'Împotriva', 'În ciuda'], a: 'Conform' },
        { q: 'Toți ___ mine au mâncat desert.', opts: ['în afară de', 'datorită', 'în timpul'], a: 'în afară de' },
        { q: 'Semnificația cuvintelor se poate schimba ___ contextul lor.', opts: ['în funcție de', 'în ciuda', 'în afară de'], a: 'în funcție de' },
        { q: 'Cred că Tom greșește ___ asta.', opts: ['în privința', 'datorită', 'împotriva'], a: 'în privința' },
      ] },
    { id: 'gen', type: 'choice', title: 'Генитив после предлога',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Suntem împotriva ___.', opts: ['războiului', 'războiul', 'război'], a: 'războiului' },
        { q: 'A întârziat din cauza ___.', opts: ['zăpezii', 'zăpada', 'zăpadă'], a: 'zăpezii' },
        { q: 'În ciuda ___, sunt fericit.', opts: ['sărăciei', 'sărăcia', 'sărăcie'], a: 'sărăciei' },
        { q: 'Trebuie să jucăm conform ___.', opts: ['regulilor', 'regulile', 'reguli'], a: 'regulilor' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Noi folosim', 'cuvinte', 'pentru a', 'comunica.'], a: 'Noi folosim cuvinte pentru a comunica.' },
        { words: ['Datorită', 'sfatului dumneavoastră,', 'am reușit.'], a: 'Datorită sfatului dumneavoastră, am reușit.' },
        { words: ['Prețurile', 'variază', 'în funcție de', 'locație.'], a: 'Prețurile variază în funcție de locație.' },
      ] },
  ],

  sentences: [
    ['Мы едим, чтобы выжить.', 'Mâncăm pentru a supraviețui.'],
    ['Я отдал бы всё, чтобы быть с ней.', 'Aș da totul pentru a o avea.'],
    ['Нажмите здесь, чтобы удалить изображение.', 'Clic aici pentru a șterge imaginea.'],
    ['Том делает что может, чтобы помочь.', 'Tom face ceea ce poate pentru a ajuta.'],
    ['Осталось мало времени на решение.', 'Nu mai este mult timp pentru a decide.'],
    ['Он сделал работу против воли.', 'A făcut treaba fără a dori.'],
    ['Он умеет говорить часами, ничего не сказав.', 'El are un talent remarcabil de a vorbi ore întregi, fără a spune nimic.'],
    ['Несмотря на бурю, он вышел на улицу.', 'În ciuda furtunii, el a ieșit afară.'],
    ['Несмотря на усилия, им не удалось.', 'În ciuda eforturilor lor, nu au reușit.'],
    ['Пытки противозаконны.', 'Tortura este împotriva legii.'],
    ['Она сошла с ума от шока.', 'A înnebunit din cauza șocului.'],
    ['Давай не будем ссориться из-за этого.', 'Să nu ne certăm din cauza asta.'],
    ['По сообщениям, жертв нет.', 'Conform relatărilor, nu s-au înregistrat pierderi.'],
    ['Ничто не прекрасно, кроме правды.', 'Nimic nu e frumos în afară de adevăr.'],
    ['Пожалуйста, закрой за собой дверь.', 'Te rog să închizi ușa în urma ta.'],
    ['Я серьёзно насчёт этого.', 'Sunt serios în privința aceasta.'],
    ['Я с тобой в этом не согласен.', 'Nu sunt de acord cu tine în privința asta.'],
    ['У него была твёрдая позиция по этому вопросу.', 'El a avut o poziție fermă cu privire la acest subiect.'],
    ['Я шёл вдоль улицы.', 'Am mers de-a lungul străzii.'],
  ],
});
