/* Урок 3 · по учебникам: md1 2.2–2.4 «La ora de limba română», «Cât e ora?», «Calendarul»; ov1 U3 «Timpul, vremea, ceasul». */
COURSE.lesson({
  id: 'L03',
  num: 3,
  title: 'Глагол a avea. Числа, время, календарь',
  intro: 'Глагол <b>a avea</b> «иметь» — второй главный глагол языка: «у меня есть» = <i>am</i>, возраст = <i>am 30 de ani</i>, устойчивые выражения <i>am timp, am nevoie de…</i>. Числа до миллиона (с особым <b>de</b> после 20), который час, дни недели, месяцы и времена года.',

  grammar: `
<h3 class="sub">1. a avea — иметь</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>утверждение</th><th>отрицание</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td><b>am</b></td><td>nu am / n-am</td></tr>
    <tr><th>tu</th><td><b>ai</b></td><td>nu ai / n-ai</td></tr>
    <tr><th>el / ea</th><td><b>are</b></td><td>nu are / n-are</td></tr>
    <tr><th>noi</th><td><b>avem</b></td><td>nu avem / n-avem</td></tr>
    <tr><th>voi</th><td><b>aveți</b></td><td>nu aveți / n-aveți</td></tr>
    <tr><th>ei / ele</th><td><b>au</b></td><td>nu au / n-au</td></tr>
  </tbody>
</table>
<p>Русское «у меня есть» = <i>(eu) am</i>: <i>Am un dicționar.</i> «У меня нет» = <i>nu am</i> — и после отрицания <b>без артикля</b>: <i>Nu am computer acasă.</i></p>
<p class="cmp">Возраст — через a avea: <i>Câți ani ai? — Am 30 (treizeci) de ani.</i> (букв. «Сколько лет имеешь?»)</p>
<p>Устойчивые выражения: <i>a avea timp</i> — иметь время, <i>a avea nevoie de</i> — нуждаться в, <i>a avea noroc</i> — везти, <i>a avea chef (de)</i> — хотеть, быть в настроении, <i>a avea răbdare</i> — быть терпеливым, <i>a avea treabă</i> — быть занятым.</p>

<h3 class="sub">2. Числа</h3>
<table class="rule small">
  <tbody>
    <tr><th>1–10</th><td>unu (un / o), doi (două), trei, patru, cinci, șase, șapte, opt, nouă, zece</td></tr>
    <tr><th>11–19</th><td>число + <b>spre</b> + zece: unsprezece, doisprezece / douăsprezece, treisprezece, <b>pai</b>sprezece, cincisprezece, <b>șai</b>sprezece, șaptesprezece, optsprezece, nouăsprezece</td></tr>
    <tr><th>20–90</th><td>douăzeci, treizeci, patruzeci, cincizeci, <b>șai</b>zeci, șaptezeci, optzeci, nouăzeci; 21 = douăzeci și unu</td></tr>
    <tr><th>100, 1000</th><td>o sută, două sute…; o mie, două mii…; un milion, două milioane</td></tr>
  </tbody>
</table>
<ul>
  <li><b>Род</b>: 1, 2, 12 и числа на -1, -2 различают род: <i>un student, o studentă; doi studenți, două studente; doisprezece băieți, douăsprezece fete</i>.</li>
  <li><b>de</b> после 20 и больше: <i>trei studenți</i>, но <i>douăzeci <b>de</b> studenți, douăzeci și unu <b>de</b> studenți, o sută <b>de</b> lei, treizeci <b>de</b> ani</i>. Без <i>de</i> — только 1–19 и числа, у которых две последние цифры 01–19: <i>o sută cinci lei, o sută cincisprezece lei</i>.</li>
  <li>В разговоре сокращают: <i>unșpe, doișpe, treișpe</i> (11, 12, 13) — это слышно, но писать так не нужно.</li>
</ul>

<h3 class="sub">3. Который час?</h3>
<p><i>Cât e ceasul? / Cât este ora? / Ce oră e?</i> — <i>Este ora opt (fix).</i> Часы — женского рода (<i>ora</i>), поэтому <i>ora unu, ora două</i>.</p>
<table class="rule small">
  <tbody>
    <tr><th>8:00</th><td>Este ora opt (fix).</td></tr>
    <tr><th>8:15</th><td>Este opt și un sfert. / opt și cincisprezece minute</td></tr>
    <tr><th>8:30</th><td>Este opt și jumătate.</td></tr>
    <tr><th>8:45</th><td>Este nouă fără un sfert.</td></tr>
    <tr><th>7:55</th><td>Este opt fără cinci.</td></tr>
  </tbody>
</table>
<p><i>La ce oră?</i> — во сколько? <i>La ora 8.</i> &nbsp; <i>Cât durează?</i> — сколько длится? <i>O oră și jumătate.</i> &nbsp; <i>de la … până la …</i> — с … до …</p>

<h3 class="sub">4. Дни, месяцы, времена года</h3>
<p>Дни недели и месяцы пишутся <b>со строчной</b> буквы: <i>luni, marți, miercuri, joi, vineri, sâmbătă, duminică</i>; <i>ianuarie … decembrie</i>.
  «В понедельник» — просто <i>luni</i>; «по понедельникам» — <i>lunea</i>, «по воскресеньям» — <i>duminica</i>. Дата: <i>Azi este 1 noiembrie. În ce dată suntem? — (Suntem) în 27 noiembrie.</i></p>
<p>Времена года с артиклем = «когда?»: <i>primăvara</i> — весной, <i>vara</i> — летом, <i>toamna</i> — осенью, <i>iarna</i> — зимой. Так же: <i>dimineața</i> — утром, <i>seara</i> — вечером.</p>
`,

  words: [
    { group: 'a avea и выражения', items: [
      ['a avea (am)', 'иметь; у меня есть', 'Am frați.', 'У меня есть братья.', 'T1090314'],
      ['a avea timp', 'иметь время', 'Ai timp să iei prânzul cu mine?', 'У тебя есть время пообедать со мной?', 'T2709568'],
      ['a avea nevoie de', 'нуждаться в, нужно', 'Am nevoie de ajutor.', 'Мне нужна помощь.', 'T4845023'],
      ['a avea noroc', 'везти, иметь удачу', 'Nu am noroc cu femeile.', 'Мне не везёт с женщинами.', 'T12610338'],
      ['a avea chef (de)', 'хотеть, быть в настроении', 'Nu am chef să studiez.', 'Мне не хочется заниматься.', 'T8616398'],
      ['a avea răbdare', 'иметь терпение', 'Profesoara are răbdare cu studenții.', 'Преподавательница терпелива со студентами.'],
      ['a avea treabă', 'быть занятым, иметь дела', 'Am treabă azi.', 'Я сегодня занят.'],
      ['Câți ani ai? — Am … de ani.', 'Сколько тебе лет? — Мне … лет.', 'Am treizeci de ani.', 'Мне 30 лет.', 'T8843904'],
    ]},
    { group: 'Числа', items: [
      ['unu / una', 'один / одна (при счёте)'],
      ['doi / două', 'два (м. / ж. и ср.)'],
      ['trei, patru, cinci', 'три, четыре, пять'],
      ['șase, șapte, opt', 'шесть, семь, восемь'],
      ['nouă, zece', 'девять, десять'],
      ['unsprezece, doisprezece / douăsprezece', 'одиннадцать, двенадцать (м. / ж.)'],
      ['paisprezece, șaisprezece', 'четырнадцать, шестнадцать (pai-, șai-!)'],
      ['douăzeci, treizeci', 'двадцать, тридцать', 'Tu ai cincizeci de ani.', 'Тебе пятьдесят.', 'T10365572'],
      ['o sută – două sute', 'сто', 'Apa fierbe la o sută de grade.', 'Вода кипит при ста градусах.', 'T13830029'],
      ['o mie – două mii', 'тысяча'],
      ['câți? / câte?', 'сколько? (м. / ж. и ср.)', 'Câte scaune avem?', 'Сколько у нас стульев?', 'T11540834'],
    ]},
    { group: 'Время', items: [
      ['o oră – două ore', 'час; урок (занятие)', 'Cât este ora?', 'Который час?', 'T5908992'],
      ['un minut – două minute', 'минута', 'Ai un minut?', 'У тебя есть минутка?', 'T5210418'],
      ['un sfert – două sferturi', 'четверть', 'Este șase fără cinci.', 'Без пяти шесть.', 'T4961164'],
      ['jumătate', 'половина', 'Am dormit până la 7 și jumătate.', 'Мы проспали до половины восьмого.', 'T1138199'],
      ['fix', 'ровно (о времени)', 'La ora 8:00 (opt fix).', 'В 8:00 (ровно в восемь).'],
      ['când?', 'когда?', 'Când avem cursuri de limbă română?', 'Когда у нас занятия по румынскому?'],
      ['la ce oră?', 'во сколько?', 'La ce oră aveți (începe) lecția de limba română?', 'Во сколько у вас (начинается) урок румынского?'],
      ['a dura (durează)', 'длиться', 'Cursul durează două săptămâni.', 'Курс длится две недели.', 'T6871457'],
      ['de la … până la …', 'с … до …'],
      ['azi / astăzi', 'сегодня', 'Ce vreme e azi?', 'Какая сегодня погода?', 'T5908654'],
      ['ieri', 'вчера', 'Ieri a fost joi.', 'Вчера был четверг.', 'T3281956'],
      ['mâine', 'завтра', 'Mâine e sâmbătă?', 'Завтра суббота?', 'T5321552'],
      ['poimâine', 'послезавтра', 'Poimâine am interviul de angajare.', 'Послезавтра у меня собеседование.', 'T13903672'],
      ['o dimineață – două dimineți', 'утро; dimineața — утром'],
      ['o seară – două seri', 'вечер; seara — вечером'],
      ['un prânz – două prânzuri', 'полдень; обед', 'Mănânc prânzul.', 'Я обедаю.', 'T11499660'],
    ]},
    { group: 'Календарь', items: [
      ['luni, marți, miercuri', 'понедельник, вторник, среда', 'Azi e luni.', 'Сегодня понедельник.', 'T1151776'],
      ['joi, vineri', 'четверг, пятница', 'Azi e vineri.', 'Сегодня пятница.', 'T1151785'],
      ['sâmbătă, duminică', 'суббота, воскресенье', 'Azi e sâmbătă.', 'Сегодня суббота.', 'T1151783'],
      ['o săptămână – două săptămâni', 'неделя', 'Am sosit acum două săptămâni.', 'Я приехал две недели назад.', 'T12150162'],
      ['o lună – două luni', 'месяц; луна', 'Anul are douăsprezece luni.', 'В году двенадцать месяцев.'],
      ['un an – doi ani', 'год'],
      ['ianuarie … decembrie', 'январь … декабрь (со строчной!)'],
      ['un anotimp – două anotimpuri', 'время года', 'Iarna este anotimpul meu favorit.', 'Зима — моё любимое время года.', 'T7749232'],
      ['o primăvară – două primăveri', 'весна', 'E deja primăvară în patria mea.', 'У меня на родине уже весна.', 'T12378138'],
      ['o vară – două veri', 'лето', 'Acum este vară în Brazilia.', 'В Бразилии сейчас лето.', 'T13004797'],
      ['o toamnă – două toamne', 'осень', 'A venit toamna.', 'Пришла осень.', 'T7634284'],
      ['o iarnă – două ierni', 'зима', 'Iarna asta este caldă.', 'Эта зима тёплая.', 'T7749216'],
      ['o vreme – două vremuri', 'погода; время', 'Ce vreme e azi?', 'Какая сегодня погода?', 'T5908654'],
      ['o dată (calendaristică)', 'дата, число', 'Ce dată e azi?', 'Какое сегодня число?'],
    ]},
  ],

  texts: [
    { title: 'La ora de limba română (На уроке румынского)', src: ['md1', 'урок 2.2, упр. 1'],
      paras: [
        ['Mă numesc Elena Stoianoglo. Sunt din Comrat, din satul Baurci. Eu și colegii mei învățăm limba română. Eu am cursul de limba română dimineața. Colega de la serviciu are cursul seara.',
          'Меня зовут Елена Стояногло. Я из Комрата, из села Баурчи. Я и мои коллеги учим румынский язык. У меня курс румынского утром. У коллеги по работе — вечером.'],
        ['La ora de limba română învățăm, vorbim, citim și scriem corect în limba română. La curs am un manual de limba română și un caiet de exerciții. Colega are un dicționar român-găgăuz. La ore ascultăm mesaje, citim, răspundem la întrebări și comunicăm în limba română.',
          'На уроке румынского мы учимся, говорим, читаем и правильно пишем по-румынски. На курсе у меня есть учебник румынского и тетрадь для упражнений. У коллеги есть румынско-гагаузский словарь. На занятиях мы слушаем сообщения, читаем, отвечаем на вопросы и общаемся по-румынски.'],
      ],
    },
    { title: 'Calendarul (Календарь)', src: ['md1', 'урок 2.4, упр. 1'],
      paras: [
        ['Anul are patru anotimpuri. Anotimpurile sunt: primăvara, vara, toamna și iarna. Anul are douăsprezece luni: ianuarie, februarie, martie, aprilie, mai, iunie, iulie, august, septembrie, octombrie, noiembrie, decembrie.',
          'В году четыре времени года: весна, лето, осень и зима. В году двенадцать месяцев: январь, февраль, март, апрель, май, июнь, июль, август, сентябрь, октябрь, ноябрь, декабрь.'],
        ['Fiecare anotimp are câte trei luni. Lunile de primăvară sunt: martie, aprilie, mai. Lunile de vară sunt: iunie, iulie, august. Lunile de toamnă sunt: septembrie, octombrie, noiembrie. Lunile de iarnă sunt: decembrie, ianuarie, februarie.',
          'В каждом времени года по три месяца. Весенние месяцы: март, апрель, май. Летние: июнь, июль, август. Осенние: сентябрь, октябрь, ноябрь. Зимние: декабрь, январь, февраль.'],
        ['O lună are 4 săptămâni. O săptămână are 7 zile. Zilele săptămânii sunt: luni, marți, miercuri, joi, vineri, sâmbătă și duminică. Săptămâna are zile lucrătoare și zile de odihnă. Luni, marți, miercuri, joi și vineri sunt zile lucrătoare. Sâmbătă și duminică sunt zile de odihnă.',
          'В месяце 4 недели. В неделе 7 дней. Дни недели: понедельник, вторник, среда, четверг, пятница, суббота и воскресенье. В неделе есть рабочие дни и дни отдыха. Понедельник, вторник, среда, четверг и пятница — рабочие дни. Суббота и воскресенье — дни отдыха.'],
      ],
      notes: [
        ['câte trei luni', 'по три месяца (câte — «по» при распределении)'],
        ['zile lucrătoare', 'рабочие дни'],
        ['zile de odihnă', 'дни отдыха, выходные'],
      ],
    },
  ],

  dialogues: [
    { title: 'Cât e ora?', src: ['md1', 'урок 2.3, упр. 1'], lines: [
      ['Tudor', 'Salut, Galina!', 'Привет, Галина!'],
      ['Galina', 'Bună, Tudor! Salut, colegi!', 'Привет, Тудор! Привет всем!'],
      ['Andrei', 'Când sunt orele: dimineața sau seara?', 'Когда занятия: утром или вечером?'],
      ['Paula', 'Lecțiile sunt dimineața.', 'Уроки утром.'],
      ['Andrei', 'La ce oră aveți (începe) lecția de limba română?', 'Во сколько у вас (начинается) урок румынского?'],
      ['Paula', 'La ora 8:00 (opt fix).', 'В 8:00 (ровно в восемь).'],
      ['Galina', 'Cât durează o lecție?', 'Сколько длится урок?'],
      ['Tudor', 'O lecție durează o oră și jumătate.', 'Урок длится полтора часа.'],
      ['Galina', 'Vai! E ora 8 fără 5 minute. Începe lecția de limba română.', 'Ой! Без пяти восемь. Начинается урок румынского.'],
    ]},
    { title: 'Când avem cursuri?', src: ['ov1', 'U3, упр. 2 A'], lines: [
      ['Munir', 'Când avem cursuri de limbă română?', 'Когда у нас занятия по румынскому?'],
      ['Erika', 'Luni.', 'В понедельник.'],
      ['Munir', 'În cât suntem luni?', 'Какое число в понедельник?'],
      ['Erika', 'În 5 octombrie.', '5 октября.'],
      ['Munir', 'Sunt emoționat. Nu mai am răbdare. Sunt numai 2 zile până atunci. Avem cursuri de 2 ori pe săptămână?', 'Я волнуюсь. Мне не терпится. Осталось всего 2 дня. У нас занятия 2 раза в неделю?'],
      ['Erika', 'Da. Avem cursuri în fiecare luni și joi.', 'Да. Каждый понедельник и четверг.'],
    ]},
    { title: 'Până când ești în România?', src: ['ov1', 'U3, упр. 2 B'], lines: [
      ['Ana', 'Ce dată e azi?', 'Какое сегодня число?'],
      ['Hamza', 'Azi este 1 noiembrie.', 'Сегодня 1 ноября.'],
      ['Ana', 'Până când ești în România?', 'До какого числа ты в Румынии?'],
      ['Hamza', 'Sunt în România până pe 15 februarie 2021, deci mai stau 3 luni și 2 săptămâni.', 'Я в Румынии до 15 февраля 2021, то есть ещё 3 месяца и 2 недели.'],
      ['Ana', 'Numai atât? De când ești aici?', 'Всего-то? А с какого времени ты здесь?'],
      ['Hamza', 'Sunt aici din 15 august.', 'Я здесь с 15 августа.'],
      ['Ana', 'Am înțeles! Bursa Erasmus este pentru 6 luni.', 'Понятно! Стипендия Erasmus — на 6 месяцев.'],
    ]},
    { title: 'Vacanță de 4 zile', src: ['ov1', 'U3, упр. 2 C'], lines: [
      ['Profesoara', 'În ce dată suntem?', 'Какое сегодня число?'],
      ['Claudia', 'Suntem în 27 noiembrie.', '27 ноября.'],
      ['Profesoara', 'Ce zi e azi? Joi sau vineri?', 'Какой сегодня день? Четверг или пятница?'],
      ['Claudia', 'Vineri.', 'Пятница.'],
      ['Profesoara', 'Aveți o vacanță de 4 zile: sâmbătă, duminică, luni și marți.', 'У вас каникулы 4 дня: суббота, воскресенье, понедельник и вторник.'],
      ['Claudia', 'Super! Suntem liberi 4 zile. Avem timp pentru o excursie la Brașov. Veniți cu noi?', 'Супер! Мы свободны 4 дня. Успеем съездить в Брашов. Поедете с нами?'],
      ['Profesoara', 'Desigur. Ce idee bună!', 'Конечно. Отличная идея!'],
    ]},
  ],

  sets: [
    { id: 'avea', type: 'choice', opts: ['am', 'ai', 'are', 'avem', 'aveți', 'au'], title: 'a avea: выбери форму',
      help: 'Предложения из учебника (md1, урок 2.2, упр. 5; ov1, U3, упр. 5).',
      items: [
        { q: 'Noi ___ lecții de limba română în sala de curs.', a: 'avem' },
        { q: 'Cezara ___ un dicționar român-rus.', a: 'are' },
        { q: 'Alex, tu ___ un creion?', a: 'ai' },
        { q: 'Doamna Ciobanu, ___ niște pixuri?', a: 'aveți', note: 'Вежливое обращение: глагол во мн. ч.' },
        { q: 'Eu ___ un manual de limba română.', a: 'am' },
        { q: 'Cursanții ___ caiete și cărți.', a: 'au' },
        { q: 'Tu ___ doi colegi de grupă francezi.', a: 'ai' },
        { q: 'Când ___ tu timp liber?', a: 'ai' },
        { q: 'Câți ani ___ Maria?', a: 'are' },
        { q: 'Voi ___ o bursă Erasmus la Universitatea „Ovidius“ din Constanța.', a: 'aveți' },
      ] },
    { id: 'fiavea', type: 'choice', title: 'a fi или a avea?',
      help: 'Из учебника (ov1, U3, упр. 5): «Eu ___ Maria. ___ 18 ani.»',
      items: [
        { q: 'Eu ___ Maria.', opts: ['sunt', 'am'], a: 'sunt' },
        { q: 'Eu ___ 18 ani.', opts: ['am', 'sunt'], a: 'am', note: 'Возраст — с a avea.' },
        { q: 'Acum ___ studentă la Facultatea de Științe Economice.', opts: ['sunt', 'am'], a: 'sunt' },
        { q: 'Ei ___ aici de 2 săptămâni.', opts: ['sunt', 'au'], a: 'sunt' },
        { q: 'Cine ___ în facultate mâine după amiază?', opts: ['este', 'are'], a: 'este' },
        { q: 'Noi nu ___ din Italia.', opts: ['suntem', 'avem'], a: 'suntem' },
      ] },
    { id: 'expr', type: 'choice', opts: ['treabă', 'noroc', 'chef', 'timp', 'nevoie', 'răbdare'], title: 'a avea + …',
      help: 'Из учебника (ov1, U3, упр. 6): a avea treabă / chef / nevoie / răbdare / noroc / timp.',
      items: [
        { q: 'Nu sunt mâine acasă pentru că am ___ toată ziua.', a: 'treabă' },
        { q: 'Azi tu ai ___ de vreme frumoasă pentru plimbare.', a: 'noroc' },
        { q: 'Sunt obosit și nu am ___ de nimic.', a: 'chef' },
        { q: 'În laboratorul de anatomie noi avem ___ de halat.', a: 'nevoie' },
        { q: 'Când ești educatoare ai ___ cu copiii mici.', a: 'răbdare' },
        { q: 'Ai ___ pentru o cafea?', a: 'timp' },
      ] },
    { id: 'num', type: 'choice', title: 'Числа',
      help: 'Помни: pai- (14), șai- (16, 60), doisprezece / douăsprezece.',
      items: [
        { q: '14 = ___', opts: ['patrusprezece', 'paisprezece', 'patruzeci'], a: 'paisprezece' },
        { q: '16 = ___', opts: ['șaisprezece', 'șasesprezece', 'șaizeci'], a: 'șaisprezece' },
        { q: '60 = ___', opts: ['șasezeci', 'șaizeci', 'șaisprezece'], a: 'șaizeci' },
        { q: '12 fete = ___ fete', opts: ['douăsprezece', 'doisprezece', 'două zeci'], a: 'douăsprezece' },
        { q: '12 băieți = ___ băieți', opts: ['doisprezece', 'douăsprezece', 'doizeci'], a: 'doisprezece' },
        { q: '30 ani = treizeci ___ ani', opts: ['de', '—', 'și'], a: 'de' },
        { q: '200 = ___', opts: ['două sute', 'doi sute', 'două suturi'], a: 'două sute' },
        { q: '2000 = ___', opts: ['două mii', 'doi mii', 'două mie'], a: 'două mii' },
        { q: '28 = ___', opts: ['douăzeci și opt', 'douăzeci opt', 'doi zeci și opt'], a: 'douăzeci și opt' },
      ] },
    { id: 'time', type: 'choice', title: 'Который час?',
      help: 'и — și, без — fără, четверть — un sfert, половина — jumătate.',
      items: [
        { q: '8:30 — Este opt și ___.', opts: ['jumătate', 'un sfert', 'fix'], a: 'jumătate' },
        { q: '8:15 — Este opt și ___.', opts: ['un sfert', 'jumătate', 'cincisprezece ore'], a: 'un sfert' },
        { q: '8:45 — Este ___ fără un sfert.', opts: ['nouă', 'opt', 'șapte'], a: 'nouă' },
        { q: '5:55 — Este ___ fără cinci.', opts: ['șase', 'cinci', 'patru'], a: 'șase' },
        { q: '8:00 — Este ora opt ___.', opts: ['fix', 'jumătate', 'sfert'], a: 'fix' },
        { q: '7:55 — E ora 8 ___ 5 minute.', opts: ['fără', 'și', 'de'], a: 'fără' },
      ] },
    { id: 'match', type: 'choice', title: 'Найди ответ',
      help: 'Соответствия из учебника (md1, урок 2.3, упр. 6).',
      items: [
        { q: '— La ce oră avem azi lecții? — ___', opts: ['La 8:00.', 'Zece minute.', 'O oră și jumătate.'], a: 'La 8:00.' },
        { q: '— Cât timp durează lecția? — ___', opts: ['O oră și jumătate.', 'Seara.', 'La 9:30.'], a: 'O oră și jumătate.' },
        { q: '— Când aveți cursuri de limba română? — ___', opts: ['Seara.', 'Zece minute.', 'O oră și jumătate.'], a: 'Seara.' },
        { q: '— Cât timp durează pauza? — ___', opts: ['Zece minute.', 'La 8:00.', 'Seara.'], a: 'Zece minute.' },
      ] },
    { id: 'odd', type: 'choice', title: 'Лишнее слово',
      help: 'Из учебника (ov1, U3, упр. 3): найди слово, которое не подходит.',
      items: [
        { q: 'miercuri, luni, lună, joi → ___', opts: ['lună', 'miercuri', 'joi'], a: 'lună' },
        { q: 'ieri, sâmbătă, mâine, azi → ___', opts: ['sâmbătă', 'ieri', 'mâine'], a: 'sâmbătă' },
        { q: 'vară, primăvară, mâine, toamnă → ___', opts: ['mâine', 'vară', 'toamnă'], a: 'mâine' },
        { q: 'octombrie, mai, duminică, ianuarie → ___', opts: ['duminică', 'mai', 'octombrie'], a: 'duminică' },
        { q: 'iarnă, noapte, seară, după-amiază → ___', opts: ['iarnă', 'noapte', 'seară'], a: 'iarnă' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (диалоги)',
      help: 'Утверждения из учебника (ov1, U3, упр. 3).',
      items: [
        { q: 'În luna octombrie este toamnă. — ___', a: 'adevărat' },
        { q: 'Munir și Erika sunt în Constanța de două luni. — ___', a: 'fals' },
        { q: 'Studenții au cursuri de limba română 2 zile pe săptămână. — ___', a: 'adevărat' },
        { q: 'Hamza este în România din 15 februarie 2021. — ___', a: 'fals' },
        { q: 'Vineri este 27 noiembrie. — ___', a: 'adevărat' },
        { q: 'Studenții nu au timp pentru excursie. — ___', a: 'fals' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Порядок слов из учебника (md1, урок 2.2, упр. 7).',
      items: [
        { words: ['Magda', 'nu', 'are', 'carte.'], a: 'Magda nu are carte.' },
        { words: ['Dvs.', 'aveți', 'un', 'creion?'], a: 'Dvs. aveți un creion?' },
        { words: ['Noi', 'avem', 'curs', 'de limba', 'română.'], a: 'Noi avem curs de limba română.' },
        { words: ['Cine', 'are', 'un', 'dicționar?'], a: 'Cine are un dicționar?' },
        { words: ['Câți', 'ani', 'ai?'], a: 'Câți ani ai?' },
      ] },
  ],

  sentences: [
    ['Который час?', 'Cât este ora?'],
    ['Без пяти шесть.', 'Este șase fără cinci.'],
    ['Сколько тебе лет?', 'Câți ani ai?'],
    ['Мне 30 лет.', 'Am treizeci de ani.'],
    ['Тебе пятьдесят.', 'Tu ai cincizeci de ani.'],
    ['У меня есть братья.', 'Am frați.'],
    ['У нас нет сахара.', 'Noi nu avem zahăr.'],
    ['У меня дома нет компьютера.', 'Nu am computer acasă.'],
    ['У тебя есть минутка?', 'Ai un minut?'],
    ['Мне нужна помощь.', 'Am nevoie de ajutor.'],
    ['Мне нужен кофе.', 'Am nevoie de cafea.'],
    ['Мне не хочется.', 'N-am chef.'],
    ['Сегодня суббота.', 'Azi e sâmbătă.'],
    ['Завтра суббота?', 'Mâine e sâmbătă?'],
    ['Вчера был вторник.', 'Ieri a fost marți.'],
    ['Какая сегодня погода?', 'Ce vreme e azi?'],
    ['Эта зима тёплая.', 'Iarna asta este caldă.'],
    ['Курс длится две недели.', 'Cursul durează două săptămâni.'],
    ['До завтра!', 'Pe mâine!'],
  ],
});
