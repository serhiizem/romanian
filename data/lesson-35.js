/* Урок 35 · по учебнику ov2 Test 4 (текст «Capitală Culturală Europeană») + ov2 U3 + descr B2 (относительные: al cărui, a cărei, ai căror; ceea ce, cel care). */
COURSE.lesson({
  id: 'L35',
  num: 35,
  title: 'Чей: al cărui, a cărei',
  intro: '«Девочка, <b>чей</b> отец любит собак» — <i>fata <b>al cărei</b> tată iubește câinii</i>. Самое сложное румынское местоимение: в нём <b>два</b> согласования сразу. <i>al / a / ai / ale</i> — с тем, <b>что</b> принадлежит; <i>cărui / cărei / căror</i> — с тем, <b>кому</b>. Плюс <i>ceea ce</i> «то, что» и <i>cel care</i> «тот, кто». Тема — культура, Сибиу — культурная столица Европы.',

  grammar: `
<h3 class="sub">1. al cărui: двойное согласование</h3>
<table class="rule small conj1">
  <thead><tr><th>владелец →</th><th>м./ср. ед.</th><th>ж. ед.</th><th>мн.</th></tr></thead>
  <tbody>
    <tr><th>вещь м. ед.</th><td>al cărui</td><td>al cărei</td><td>al căror</td></tr>
    <tr><th>вещь ж. ед.</th><td>a cărui</td><td>a cărei</td><td>a căror</td></tr>
    <tr><th>вещь м. мн.</th><td>ai cărui</td><td>ai cărei</td><td>ai căror</td></tr>
    <tr><th>вещь ж./ср. мн.</th><td>ale cărui</td><td>ale cărei</td><td>ale căror</td></tr>
  </tbody>
</table>
<p>Как строить: 1) кто владелец? <i>fata</i> (ж. ед.) → <b>cărei</b>; 2) что принадлежит? <i>tată</i> (м. ед.) → <b>al</b>. Итог: <i>fata <b>al cărei</b> tată…</i></p>
<ul>
  <li><i>calculatorul <b>al cărui</b> utilizator</i> — компьютер, чей пользователь</li>
  <li><i>mașina <b>a cărei</b> roată</i> — машина, у которой колесо</li>
  <li><i>băieții <b>ai căror</b> părinți</i> — мальчики, чьи родители</li>
  <li><i>mașinile <b>ale căror</b> roți</i> — машины, чьи колёса</li>
</ul>
<p class="cmp">Сравни с русским «чей»: он согласуется только с вещью («чей отец», «чья машина»). В румынском — ещё и с владельцем.</p>

<h3 class="sub">2. ceea ce, cel care, care с предлогами</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>то, что</th><td><b>Ceea ce</b> spui este corect. Ai găsit <b>ceea ce</b> căutai.</td></tr>
    <tr><th>тот, кто</th><td><b>Cel care</b> a propus conceptul… <b>Cei care</b> vizitează…</td></tr>
    <tr><th>в котором</th><td>satul <b>în care</b> m-am născut</td></tr>
    <tr><th>о котором</th><td>drumul <b>la care</b> mă gândeam</td></tr>
  </tbody>
</table>
<p><i>Ceea ce</i> отсылает и ко всей предыдущей фразе: <i>…numai momentele fericite, <b>ceea ce</b> oferă o viziune nerealistă</i> (урок 28).</p>
`,

  words: [
    { group: 'Культура', items: [
      ['o cultură – două culturi', 'культура', 'Mă interesează cultura coreeană.', 'Меня интересует корейская культура.', 'T13787211'],
      ['o capitală – două capitale', 'столица', 'Capitala Poloniei este Varșovia.', 'Столица Польши — Варшава.', 'T1144711'],
      ['un festival – două festivaluri', 'фестиваль', 'Festivalul va începe mâine.', 'Фестиваль начнётся завтра.', 'T11583596'],
      ['o tradiție – două tradiții', 'традиция', 'Trebuie să ne respecți tradițiile.', 'Ты должен уважать наши традиции.', 'T11480540'],
      ['un teatru – două teatre', 'театр', 'Plec de la teatru.', 'Я ухожу из театра.', 'T10000052'],
      ['o expoziție – două expoziții', 'выставка', 'Expoziția este deschisă încă o lună.', 'Выставка открыта ещё месяц.', 'T584001'],
      ['un concept – două concepte', 'понятие, концепция'],
      ['un eveniment – două evenimente', 'событие'],
      ['un popor – două popoare', 'народ'],
      ['o comunitate – două comunități', 'сообщество'],
      ['o diversitate', 'разнообразие'],
      ['un criteriu – două criterii', 'критерий'],
      ['un stat – două state', 'государство'],
      ['un drept – două drepturi', 'право; drepturile omului — права человека'],
      ['o lege – două legi', 'закон'],
      ['o clădire – două clădiri', 'здание'],
      ['o renovare – două renovări', 'ремонт, реновация'],
      ['o aderare', 'вступление (в организацию)'],
      ['un artist – doi artiști', 'художник, артист'],
      ['o pictură – două picturi', 'живопись, картина'],
      ['un spectacol – două spectacole', 'спектакль, шоу'],
      ['un monument – două monumente', 'памятник'],
      ['un scop – două scopuri', 'цель'],
      ['un ministru – doi miniștri', 'министр'],
      ['a desemna (desemnez)', 'назначать, выбирать'],
      ['a îndeplini (îndeplinesc)', 'выполнять'],
      ['a respecta (respect)', 'уважать, соблюдать'],
      ['a conștientiza (conștientizez)', 'осознавать'],
      ['a alterna (alternez)', 'чередоваться'],
      ['multicultural, multiculturală', 'многокультурный'],
      ['consecutiv, consecutivă', 'последовательный, подряд'],
      ['cunoscut, cunoscută', 'известный'],
    ]},
    { group: 'Относительные', items: [
      ['calculatorul al cărui utilizator', 'компьютер, чей пользователь'],
      ['mașina a cărei roată', 'машина, чьё колесо', 'A vândut mașina a cărei roată lipsea.', 'Он продал машину, у которой не было колеса.', 'T5001359'],
      ['colega al cărei soț', 'коллега, чей муж', 'Colega al cărei soț este francez a plecat la Paris.', 'Коллега, чей муж француз, уехала в Париж.', 'T407991'],
      ['băieții ai căror părinți', 'мальчики, чьи родители', 'M-am certat cu toți băieții ai căror părinți sunt bogați.', 'Я поссорился со всеми мальчиками, чьи родители богаты.', 'T5027168'],
      ['mașinile ale căror roți', 'машины, чьи колёса', 'Trebuie spălate mașinile ale căror roți sunt murdare.', 'Надо помыть машины, у которых грязные колёса.', 'T5001379'],
      ['ceea ce', 'то, что', 'Ceea ce spui este corect.', 'То, что ты говоришь, верно.', 'T6545710'],
      ['în care', 'в котором', 'Acesta este satul în care m-am născut.', 'Это деревня, в которой я родился.', 'T8608345'],
      ['la care', 'о котором, к которому', 'Acesta este drumul la care mă gândeam.', 'Это та дорога, о которой я думал.', 'T10700698'],
      ['despre care', 'о котором', 'Nu era nimic despre care să te lauzi.', 'Хвастаться было нечем.', 'T11956218'],
    ]},
  ],

  texts: [
    { title: 'Capitală Culturală Europeană (Культурная столица Европы)', src: ['ov2', 'Test 4, I'],
      task: 'Найди относительные и указательные (care, acestui, aceeași, același). Какие критерии выбора города? Почему Сибиу?',
      paras: [
        ['Conceptul de „Capitală Culturală Europeană” (numit inițial Oraș Cultural European) își are originile în anul 1985, când ministrul grec al culturii a venit cu această idee. Conceptul de Capitală Culturală Europeană reprezintă atât o sumă de evenimente cultural-artistice, cât și un amplu proces de dezvoltare urbană (infrasctructură, renovări de clădiri).',
          'Идея «Культурной столицы Европы» (первоначально — «Культурный город Европы») родилась в 1985 году, когда с ней выступил министр культуры Греции. Это и совокупность культурно-художественных событий, и масштабный процесс городского развития (инфраструктура, реставрация зданий).'],
        ['Scopul acestui eveniment este apropierea popoarelor europene: „să-i ajute pe europeni să-și dezvolte sentimentul de apartenență la aceeași comunitate”, „să-i facă să conștientizeze diversitatea statelor membre și dialogul intercultural și internațional”.',
          'Цель этого события — сближение европейских народов: «помочь европейцам развить чувство принадлежности к одному сообществу», «дать им осознать многообразие государств-членов и межкультурный и международный диалог».'],
        ['Pentru ca un oraș să fie declarat capitală culturală europeană, trebuie îndeplinite anumite criterii de selecție: orașul gazdă trebuie să fie dintr-un stat european, care are la bază principiile democrației, pluralismul, guvernarea legii și respectarea drepturilor omului.',
          'Чтобы город объявили культурной столицей Европы, нужно выполнить определённые критерии отбора: принимающий город должен находиться в европейском государстве, основанном на принципах демократии, плюрализма, верховенства закона и соблюдения прав человека.'],
        ['În sensul acesta, în urma unei hotărâri generale din anul 2004, orașul Sibiu a devenit capitală culturală europeană în 2007, odată cu aderarea României la Uniunea Europeană. Respectând criteriile de selecție, în același timp cu Sibiul, capitală culturală europeană a fost și Luxemburgul. De ce Sibiul? Deoarece orașul este binecunoscut pentru caracterul său multicultural, tema principală a programului Capitală Culturală Europeană pentru anul 2007.',
          'Так, по общему решению 2004 года, Сибиу стал культурной столицей Европы в 2007 году — одновременно со вступлением Румынии в Евросоюз. По правилам отбора вместе с Сибиу культурной столицей был и Люксембург. Почему Сибиу? Потому что город известен своим многокультурным характером — главной темой программы 2007 года.'],
      ],
      notes: [
        ['își are originile în', 'берёт начало в'],
        ['orașul gazdă', 'принимающий город'],
        ['a avea la bază', 'основываться на'],
        ['odată cu', 'одновременно с'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'whose', type: 'choice', title: 'al cărui, a cărei, ai căror…',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'A vândut mașina ___ roată lipsea.', opts: ['a cărei', 'al cărui', 'a cărui'], a: 'a cărei' },
        { q: 'M-am înțeles cu salariații ___ birou e verde.', opts: ['al căror', 'ai căror', 'al cărui'], a: 'al căror' },
        { q: 'Colega ___ soț este francez a plecat la Paris.', opts: ['al cărei', 'a cărei', 'al cărui'], a: 'al cărei' },
        { q: 'Trebuie spălate mașinile ___ roți sunt murdare.', opts: ['ale căror', 'ai căror', 'ale cărei'], a: 'ale căror' },
        { q: 'Nu-i văd pe pasagerii ___ geacă este în două culori.', opts: ['a căror', 'al căror', 'ale căror'], a: 'a căror' },
        { q: 'M-am certat cu toți băieții ___ părinți sunt bogați.', opts: ['ai căror', 'ale căror', 'al căror'], a: 'ai căror' },
        { q: 'El nu vrea să vorbească cu femeile ___ covoare sunt murdare.', opts: ['ale căror', 'ai căror', 'a căror'], a: 'ale căror' },
      ] },
    { id: 'book', type: 'choice', title: 'Из учебника',
      help: 'Из учебника (ov2, U3, упр. 14 и модели).',
      items: [
        { q: 'Părinții, ___ copii au ajuns în România, sunt fericiți.', opts: ['ai căror', 'al căror', 'ale cărei'], a: 'ai căror' },
        { q: 'Mama ___ băiat a fost în Deltă, a făcut multe fotografii.', opts: ['al cărei', 'a cărei', 'al cărui'], a: 'al cărei' },
        { q: 'Vecinul ___ pisică s-a îmbolnăvit, a sunat la veterinar.', opts: ['a cărui', 'al cărui', 'a cărei'], a: 'a cărui' },
        { q: 'Soarele ___ raze ne încălzesc, este iubit de toată lumea.', opts: ['ale cărui', 'ale căror', 'al cărui'], a: 'ale cărui' },
      ] },
    { id: 'rel', type: 'choice', title: 'ceea ce, în care, la care',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Ai găsit ___ căutai.', opts: ['ceea ce', 'care', 'cine'], a: 'ceea ce' },
        { q: 'Crezi ___ a spus el?', opts: ['ceea ce', 'pe care', 'cine'], a: 'ceea ce' },
        { q: 'Acesta este satul ___ m-am născut.', opts: ['în care', 'care', 'ceea ce'], a: 'în care' },
        { q: 'Ești singurul om ___ am încredere.', opts: ['în care', 'pe care', 'la care'], a: 'în care' },
        { q: 'Acesta este drumul ___ mă gândeam.', opts: ['la care', 'pe care', 'ceea ce'], a: 'la care' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (Сибиу)',
      help: 'Утверждения из учебника (ov2, Test 4, A).',
      items: [
        { q: 'Ideea de oraș cultural european s-a născut în anul 1985. — ___', a: 'adevărat' },
        { q: 'Cel care a propus conceptul a fost ministrul grec de externe. — ___', a: 'fals' },
        { q: 'Orașele „capitale culturale europene” pot fi și de pe alte continente. — ___', a: 'fals' },
        { q: 'Sibiul a devenit „capitală culturală europeană” în anul 2004. — ___', a: 'fals' },
        { q: 'Sibiul este un oraș multietnic și astfel a respectat tema centrală a programului. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['A vândut', 'mașina', 'a cărei roată', 'lipsea.'], a: 'A vândut mașina a cărei roată lipsea.' },
        { words: ['Ceea ce', 'spui', 'este corect.'], a: 'Ceea ce spui este corect.' },
        { words: ['Ești', 'singurul om', 'în care', 'am încredere.'], a: 'Ești singurul om în care am încredere.' },
      ] },
  ],

  sentences: [
    ['Он продал машину, у которой не было колеса.', 'A vândut mașina a cărei roată lipsea.'],
    ['Коллега, чей муж француз, уехала в Париж.', 'Colega al cărei soț este francez a plecat la Paris.'],
    ['Я встретил детей, чей родитель выздоровел.', 'I-am întâlnit pe copiii al căror părinte s-a însănătoșit.'],
    ['Я не вижу пассажиров, чьи куртки двухцветные.', 'Nu-i văd pe pasagerii a căror geacă este în două culori.'],
    ['Мы договорились с работниками, чей офис зелёный.', 'M-am înțeles cu salariații al căror birou e verde.'],
    ['Это то, чего она хочет?', 'Asta e ceea ce vrea ea?'],
    ['У них было то, чего они хотели.', 'Ei aveau ceea ce doreau.'],
    ['Я получу то, что хочу?', 'Voi primi ceea ce vreau?'],
    ['Просто вернись к тому, что делал.', 'Doar reia ceea ce făceai.'],
    ['Это то, что я бы сказал.', 'Asta e ceea ce aș fi spus.'],
    ['Ты можешь делать что хочешь.', 'Poți face ceea ce dorești.'],
    ['Это не то, чего мы хотим.', 'Asta nu este ceea ce dorim.'],
    ['Это деревня, в которой я родился.', 'Acesta este satul în care m-am născut.'],
    ['Ты единственный человек, которому я доверяю.', 'Ești singurul om în care am încredere.'],
    ['Есть фотографии, которые я могу посмотреть?', 'Ai poze la care să mă pot uita?'],
    ['Нельзя отделить язык от культуры.', 'Nu poți separa limba de cultură.'],
    ['Я продолжаю семейные традиции.', 'Continui tradițiile familiei.'],
    ['Детям очень нравится этот фестиваль.', 'Copiilor le place mult acest festival.'],
    ['Тебе нравилось ходить на выставки в Румынии?', 'Îți plăcea să mergi la expoziții în România?'],
  ],
});
