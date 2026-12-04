/* Урок 11 · по учебникам: md1 6.1–6.2 «Programul zilnic», «Igiena personală»; ov1 U10 (салон красоты, спорт). */
COURSE.lesson({
  id: 'L11',
  num: 11,
  title: 'Возвратные глаголы',
  intro: 'Русскому «-ся» (умываться, одеваться) в румынском соответствует отдельное местоимение <b>перед</b> глаголом: <i>mă spăl</i> — я умываюсь, <i>te speli</i> — ты умываешься, <i>se spală</i> — он умывается. Местоимение меняется по лицам. Тема — распорядок дня, гигиена, спорт и отдых.',

  grammar: `
<h3 class="sub">1. Возвратное местоимение</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th></th><th>a se trezi — просыпаться</th><th>a se spăla — умываться</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td><b>mă</b></td><td>mă trezesc</td><td>mă spăl</td></tr>
    <tr><th>tu</th><td><b>te</b></td><td>te trezești</td><td>te speli</td></tr>
    <tr><th>el / ea</th><td><b>se</b></td><td>se trezește</td><td>se spală</td></tr>
    <tr><th>noi</th><td><b>ne</b></td><td>ne trezim</td><td>ne spălăm</td></tr>
    <tr><th>voi</th><td><b>vă</b></td><td>vă treziți</td><td>vă spălați</td></tr>
    <tr><th>ei / ele</th><td><b>se</b></td><td>se trezesc</td><td>se spală</td></tr>
  </tbody>
</table>
<ul>
  <li>Глагол спрягается как обычно, только местоимение стоит перед ним: <i>a se pregăti → mă pregătesc; a se plimba → mă plimb; a se culca → mă culc</i>.</li>
  <li>Отрицание — перед местоимением: <i>Nu mă trezesc devreme. Nu te grăbi.</i></li>
  <li>С să: <i>Vreau să mă odihnesc. Trebuie să mă pregătesc.</i></li>
  <li>Вежливо, к «вы»: <i>Când vă treziți? Unde vă grăbiți?</i></li>
</ul>
<p class="cmp">Не всегда совпадает с русским: <i>a se uita</i> — смотреть (<i>Mă uit la televizor</i>), <i>a se gândi</i> — думать (<i>Mă gândesc la el</i>), <i>a se duce</i> — идти (<i>Mă duc acasă</i>), <i>a se afla</i> — находиться. А «учиться» — <i>a învăța</i> без se.</p>

<h3 class="sub">2. В прошедшем времени</h3>
<p>Местоимение сливается со вспомогательным глаголом через дефис:</p>
<table class="rule small conj1">
  <tbody>
    <tr><th>eu</th><td><b>m-am</b> trezit</td></tr>
    <tr><th>tu</th><td><b>te-ai</b> trezit</td></tr>
    <tr><th>el / ea</th><td><b>s-a</b> trezit</td></tr>
    <tr><th>noi</th><td><b>ne-am</b> trezit</td></tr>
    <tr><th>voi</th><td><b>v-ați</b> trezit</td></tr>
    <tr><th>ei / ele</th><td><b>s-au</b> trezit</td></tr>
  </tbody>
</table>
<p><i>Ana și Diana s-au înscris la un curs de samba.</i> Полные таблицы с местоимениями — на <a href="conj.html?t=pres">Спряжение</a> (глаголы с «a se»).</p>

<h3 class="sub">3. Мыть себе руки — mă spăl pe mâini</h3>
<p>Когда моют часть тела: <i>mă spăl <b>pe</b> față, pe dinți, pe mâini, pe cap</i> — умываю лицо, чищу зубы, мою руки, мою голову.</p>
`,

  words: [
    { group: 'Утро', items: [
      ['a se trezi (mă trezesc)', 'просыпаться', 'Mă trezesc la opt.', 'Я просыпаюсь в восемь.', 'T11701312'],
      ['a se scula (mă scol)', 'вставать', 'Mă scol la ora șase în fiecare zi.', 'Я каждый день встаю в шесть.', 'T13708533'],
      ['a se spăla (mă spăl)', 'умываться, мыться', 'Mă spăl pe dinți după masă.', 'Я чищу зубы после еды.', 'T8962637'],
      ['a se șterge (mă șterg)', 'вытираться', 'Mă spăl și mă șterg cu prosopul.', 'Умываюсь и вытираюсь полотенцем.'],
      ['a se îmbrăca (mă îmbrac)', 'одеваться', 'Juan se îmbracă.', 'Хуан одевается.', 'T708929'],
      ['a se încălța (mă încalț)', 'обуваться'],
      ['a se pieptăna (mă pieptăn)', 'причёсываться'],
      ['a se bărbieri (mă bărbieresc)', 'бриться'],
      ['a se machia (mă machiez)', 'краситься (макияж)'],
      ['a se coafa (mă coafez)', 'делать причёску'],
      ['a se antrena (mă antrenez)', 'тренироваться', 'Bună ziua! Mă antrenez.', 'Добрый день! Я тренируюсь.'],
      ['a se pregăti (mă pregătesc)', 'готовиться, собираться', 'El se pregătește.', 'Он собирается.', 'T12198747'],
      ['a se grăbi (mă grăbesc)', 'спешить', 'Mă grăbesc.', 'Я спешу.', 'T923862'],
      ['un dinte – doi dinți', 'зуб'],
      ['o față – două fețe', 'лицо'],
      ['un păr', 'волосы (собир.)', 'El are părul lung.', 'У него длинные волосы.', 'T2705558'],
    ]},
    { group: 'День и вечер', items: [
      ['a se afla (mă aflu)', 'находиться', 'Mă aflu la serviciu de la ora 9:00 până la ora 17:00.', 'Я на работе с 9 до 17.'],
      ['a se duce (mă duc)', 'идти, уходить', 'Mă duc acasă.', 'Я иду домой.', 'T13276294'],
      ['a se întoarce (mă întorc)', 'возвращаться', 'Când te întorci?', 'Когда ты вернёшься?', 'T6546963'],
      ['a se odihni (mă odihnesc)', 'отдыхать', 'Vreau să mă odihnesc.', 'Я хочу отдохнуть.', 'T6580625'],
      ['a se plimba (mă plimb)', 'гулять', 'Să ne plimbăm pe plajă.', 'Давай погуляем по пляжу.', 'T8612326'],
      ['a se uita (mă uit)', 'смотреть', 'Te uiți la știri?', 'Ты смотришь новости?', 'T11492385'],
      ['a se culca (mă culc)', 'ложиться спать', 'Sunt extenuat. Mă culc.', 'Я без сил. Иду спать.', 'T8219584'],
      ['a se relaxa (mă relaxez)', 'расслабляться', 'N-am avut timp să mă relaxez.', 'У меня не было времени расслабиться.', 'T6881959'],
      ['a se distra (mă distrez)', 'веселиться, развлекаться', 'Mă distrez bine.', 'Мне весело.', 'T6589499'],
      ['a se juca (mă joc)', 'играть (о детях)', 'Fetițele se joacă cu păpușa.', 'Девочки играют с куклой.', 'T12169821'],
      ['a se întâlni (mă întâlnesc)', 'встречаться', 'Unde să ne întâlnim?', 'Где встретимся?', 'T8920994'],
    ]},
    { group: 'Чувства и мысли', items: [
      ['a se bucura (mă bucur)', 'радоваться', 'Mă bucur!', 'Я рад!', 'T5908987'],
      ['a se simți (mă simt)', 'чувствовать себя', 'Cum te simți?', 'Как ты себя чувствуешь?', 'T5908810'],
      ['a se gândi (mă gândesc)', 'думать (la — о)', 'La ce te gândești, Tom?', 'О чём ты думаешь, Том?', 'T8607422'],
      ['a se numi (mă numesc)', 'называться, зваться', 'Cum se numește acest râu?', 'Как называется эта река?', 'T698941'],
      ['a se descurca (mă descurc)', 'справляться', 'Nu vă deranjați, mă descurc singur.', 'Не беспокойтесь, я сам справлюсь.', 'T411918'],
      ['a se opri (mă opresc)', 'останавливаться', 'Ploaia se oprește.', 'Дождь прекращается.', 'T5208315'],
    ]},
    { group: 'Спорт и время', items: [
      ['un meci – două meciuri', 'матч'],
      ['a câștiga (câștig)', 'выигрывать'],
      ['devreme', 'рано', 'Nu mă trezesc devreme.', 'Я не встаю рано.', 'T11509562'],
      ['târziu', 'поздно'],
      ['zilnic', 'ежедневно; zi de zi — изо дня в день'],
      ['apoi', 'потом, затем'],
      ['după ce', 'после того как', 'Imediat ce mă scol, pregătesc cafeaua.', 'Как только встаю, варю кофе.', 'T411875'],
    ]},
  ],

  texts: [
    { title: 'Ce fac zi de zi? (Что я делаю каждый день?)', src: ['md1', 'урок 6.1, упр. 11'],
      task: 'Выпиши все возвратные глаголы (mă …) и расставь их в порядке дня.',
      paras: [
        ['Mă prezint: mă numesc Alexandrina. Ce fac zi de zi? Vă răspund. Mă trezesc, mă uit la ceas și văd că e ora 6:30. Mă scol din pat. Soțul meu, Daniel, mai doarme. Fac înviorare. Apoi merg la baie, mă spăl și mă șterg cu prosopul.',
          'Представлюсь: меня зовут Александрина. Что я делаю каждый день? Отвечаю. Просыпаюсь, смотрю на часы и вижу, что 6:30. Встаю с кровати. Мой муж Даниэль ещё спит. Делаю зарядку. Потом иду в ванную, умываюсь и вытираюсь полотенцем.'],
        ['După aceea, usuc părul, mă coafez și mă machiez. Gătesc micul-dejun, mănânc, apoi mă pregătesc de plecare. Mă îmbrac, mă încalț, mă parfumez. Ies din apartament. Ascensorul nu funcționează. De aceea cobor treptele.',
          'После этого сушу волосы, делаю причёску и макияж. Готовлю завтрак, ем, потом собираюсь уходить. Одеваюсь, обуваюсь, душусь. Выхожу из квартиры. Лифт не работает. Поэтому спускаюсь по ступенькам.'],
        ['Daniel rămâne acasă. Azi are zi liberă. Mă aflu la serviciu de la ora 9:00 până la ora 17:00. Mă întorc acasă la ora 18:00. — Daniel, cina e gata?',
          'Даниэль остаётся дома. Сегодня у него выходной. Я на работе с 9:00 до 17:00. Возвращаюсь домой в 18:00. — Даниэль, ужин готов?'],
      ],
      notes: [
        ['înviorare', 'зарядка'],
        ['a usca (usuc)', 'сушить'],
        ['de aceea', 'поэтому'],
      ],
    },
    { title: 'La salonul de înfrumusețare (В салоне красоты)', src: ['ov1', 'U10, упр. 12'],
      task: 'Найди возвратные глаголы в конъюнктиве (să se…, să mă…).',
      paras: [
        ['Pentru că au o zi liberă, Angelina și Laura vor să se bucure de ea și se gândesc să meargă la salonul de înfrumusețare. Dimineața, se trezesc devreme, fac un duș și se spală pe dinți. Angelina folosește mereu o periuță de dinți electrică și ața dentară. Este foarte atentă cu dantura ei. Laura are o periuță de dinți clasică și preferă apa de gură pentru o respirație proaspătă.',
          'Раз у них выходной, Анджелина и Лаура хотят им насладиться и думают пойти в салон красоты. Утром они рано просыпаются, принимают душ и чистят зубы. Анджелина всегда пользуется электрической зубной щёткой и зубной нитью. Она очень следит за зубами. У Лауры обычная щётка, и она предпочитает ополаскиватель для свежего дыхания.'],
        ['După micul dejun, fetele dau un telefon la salon ca să se programeze la cosmetică, manichiură, pedichiură și coafor. Laura: — Buna ziua! Vreau să fac o programare pentru două persoane la coafor. Eu doresc să mă tund și să mă vopsesc, iar prietena mea vrea să se coafeze și să se penseze. La ce oră putem veni?',
          'После завтрака девушки звонят в салон записаться на косметику, маникюр, педикюр и к парикмахеру. Лаура: — Добрый день! Я хочу записать двух человек к парикмахеру. Я хочу подстричься и покраситься, а моя подруга хочет сделать укладку и выщипать брови. Во сколько мы можем прийти?'],
      ],
      notes: [
        ['a se programa', 'записываться (на приём)'],
        ['a se tunde (mă tund)', 'стричься'],
        ['a se vopsi (mă vopsesc)', 'краситься (о волосах)'],
      ],
    },
    { title: 'Sport și distracție (Спорт и развлечения)', src: ['ov1', 'U10, упр. 14 A–B'],
      paras: [
        ['Când au câteva ore libere, studenții ies în parc, aleargă sau joacă fotbal. Dacă vremea nu este frumoasă, ei merg la sală unde pot juca handbal, volei sau baschet. Când sunt foarte ocupați, se uită la emisiuni sportive la TV.',
          'Когда у студентов есть несколько свободных часов, они выходят в парк, бегают или играют в футбол. Если погода плохая, идут в зал, где можно поиграть в гандбол, волейбол или баскетбол. Когда очень заняты, смотрят спортивные передачи по телевизору.'],
        ['Să nu credeți că fetele nu fac sport! Ele sunt pasionate de gimnastică, de aerobic și de dans. Ana și Diana s-au înscris la un curs de samba. În fiecare sâmbătă, seara, de la orele 18.00 la 20.00 merg la sala de dans. Acolo vin multe persoane, și tinere și bătrâne, care doresc să se relaxeze și să facă mișcare. Toată lumea dansează și se distrează.',
          'Не думайте, что девушки не занимаются спортом! Они увлекаются гимнастикой, аэробикой и танцами. Ана и Диана записались на курс самбы. Каждую субботу вечером с 18 до 20 они ходят в танцевальный зал. Туда приходит много людей, и молодых, и пожилых, которые хотят расслабиться и подвигаться. Все танцуют и веселятся.'],
      ],
      notes: [
        ['s-au înscris', 'записались (a se înscrie)'],
        ['a face mișcare', 'двигаться, заниматься физкультурой'],
      ],
    },
  ],

  dialogues: [
    { title: 'La ce oră te trezești?', src: ['md1', 'урок 6.1, упр. 3'], lines: [
      ['Profesoara', 'Anastasia, la ce oră te trezești?', 'Анастасия, во сколько ты просыпаешься?'],
      ['Anastasia', 'Mă trezesc la ora 6:25.', 'Я просыпаюсь в 6:25.'],
      ['Profesoara', 'Cum te simți?', 'Как ты себя чувствуешь?'],
      ['Anastasia', 'Mă simt minunat.', 'Чувствую себя чудесно.'],
      ['Profesoara', 'Ala, ce faci după ce te trezești?', 'Ала, что ты делаешь после того, как проснёшься?'],
      ['Ala', 'Mă scol.', 'Встаю.'],
      ['Profesoara', 'Te scoli imediat?', 'Сразу встаёшь?'],
      ['Ala', 'Nu. Mai stau puțin în pat.', 'Нет. Ещё немного лежу в кровати.'],
      ['Profesoara', 'Cristina, ce faci după ce te scoli?', 'Кристина, что ты делаешь после того, как встанешь?'],
      ['Cristina', 'Mă spăl pe față și pe dinți.', 'Умываюсь и чищу зубы.'],
      ['Profesoara', 'Doina, ce faci după ce te speli?', 'Дойна, что ты делаешь после того, как умоешься?'],
      ['Doina', 'Mă șterg (cu prosopul).', 'Вытираюсь (полотенцем).'],
    ]},
  ],

  sets: [
    { id: 'pron', type: 'choice', opts: ['mă', 'te', 'se', 'ne', 'vă'], title: 'Возвратное местоимение',
      help: 'Из учебника (md1, урок 6.1).',
      items: [
        { q: '— Ce faci? — ___ bucur de o nouă zi.', a: 'Mă' },
        { q: '— Ce faci aici? — ___ antrenez.', a: 'Mă' },
        { q: '— Mulțumesc, bine. Dar tu? — Mă bucur că ___ simți superb.', a: 'te' },
        { q: 'Anastasia, la ce oră ___ trezești?', a: 'te' },
        { q: 'Unde ___ grăbiți, Carmen?', a: 'vă', note: 'Вежливое обращение: vă + форма voi.' },
        { q: '— Ce faceți, Dan și Dana? — ___ plimbăm prin parc.', a: 'Ne' },
        { q: 'Soțul meu, Daniel, nu ___ trezește devreme.', a: 'se' },
        { q: 'Ana și Diana ___ distrează la cursul de samba.', a: 'se' },
      ] },
    { id: 'match', type: 'choice', title: 'Найди ответ',
      help: 'Из учебника (md1, урок 6.1, упр. 10).',
      items: [
        { q: '— La ce oră vă treziți? — ___', opts: ['Ne trezim la ora 6:30.', 'După ce ne trezim, ne sculăm imediat.', 'Plecăm de la birou la ora 17:00.'], a: 'Ne trezim la ora 6:30.' },
        { q: '— Ce faceți după ce vă treziți? — ___', opts: ['După ce ne trezim, ne sculăm imediat.', 'După ce ne spălăm, ne ștergem.', 'Ne trezim la ora 6:30.'], a: 'După ce ne trezim, ne sculăm imediat.' },
        { q: '— Ce faceți după ce vă spălați? — ___', opts: ['După ce ne spălăm, ne ștergem.', 'După ce ne îmbrăcăm, luăm micul-dejun.', 'Ne aflăm la birou între 9:00 și 17:00.'], a: 'După ce ne spălăm, ne ștergem.' },
        { q: '— Ce faceți după ce vă îmbrăcați? — ___', opts: ['După ce ne îmbrăcăm, luăm micul-dejun.', 'După ce ne sculăm, ne spălăm.', 'Plecăm de la birou la ora 17:00.'], a: 'După ce ne îmbrăcăm, luăm micul-dejun.' },
        { q: '— Cât timp vă aflați la birou? — ___', opts: ['Ne aflăm la birou între 9:00 și 17:00.', 'Plecăm de la birou la ora 17:00.', 'Ne trezim la ora 6:30.'], a: 'Ne aflăm la birou între 9:00 și 17:00.' },
      ] },
    { id: 'form', type: 'choice', title: 'Форма глагола',
      help: 'Предложения из учебника (md1, урок 6.1) и Tatoeba.',
      items: [
        { q: 'Mă ___ la ora 22:00. (a se culca)', opts: ['culc', 'culcă', 'culci'], a: 'culc' },
        { q: 'Nicolae, ce faci seara? — Mă ___, uneori, la televizor. (a se uita)', opts: ['uit', 'uită', 'uiți'], a: 'uit' },
        { q: 'Laura, unde te ___? (a se afla)', opts: ['afli', 'aflu', 'află'], a: 'afli' },
        { q: 'Cu ce vă ___? (a se deplasa)', opts: ['deplasați', 'deplasăm', 'deplasează'], a: 'deplasați' },
        { q: 'Ea se ___ acum. (a se odihni)', opts: ['odihnește', 'odihnesc', 'odihni'], a: 'odihnește' },
        { q: 'Tom se ___ diseară. (a se întoarce)', opts: ['întoarce', 'întorc', 'întorci'], a: 'întoarce' },
      ] },
    { id: 'pc', type: 'choice', opts: ['m-am', 'te-ai', 's-a', 'ne-am', 'v-ați', 's-au'], title: 'Прошедшее время: m-am, s-a…',
      help: 'Местоимение + вспомогательный глагол через дефис.',
      items: [
        { q: 'Ana și Diana ___ înscris la un curs de samba.', a: 's-au' },
        { q: 'Eu ___ trezit la ora 6:30.', a: 'm-am' },
        { q: 'Tom ___ culcat.', a: 's-a' },
        { q: 'Noi ___ distrat de minune.', a: 'ne-am' },
        { q: 'Voi ___ odihnit?', a: 'v-ați' },
        { q: 'Tu ___ grăbit.', a: 'te-ai' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (спорт)',
      help: 'Утверждения из учебника (ov1, U10, упр. 14).',
      items: [
        { q: 'Ana și Diana s-au înscris la un curs de samba. — ___', a: 'adevărat' },
        { q: 'Duminică dimineață merg la sala de dans. — ___', a: 'fals' },
        { q: 'Acolo vin doar câțiva tineri care învață samba. — ___', a: 'fals' },
        { q: 'Toată lumea se distrează când învață samba. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Из учебника (md1, урок 6.1) и Tatoeba.',
      items: [
        { words: ['Mă', 'trezesc', 'la', 'opt.'], a: 'Mă trezesc la opt.' },
        { words: ['Nu', 'te', 'grăbi.'], a: 'Nu te grăbi.' },
        { words: ['Vreau', 'să', 'mă', 'odihnesc.'], a: 'Vreau să mă odihnesc.' },
        { words: ['Mă', 'spăl', 'pe', 'dinți', 'după', 'masă.'], a: 'Mă spăl pe dinți după masă.' },
        { words: ['Ne', 'întâlnim', 'mâine?'], a: 'Ne întâlnim mâine?' },
      ] },
  ],

  sentences: [
    ['Я просыпаюсь в восемь.', 'Mă trezesc la opt.'],
    ['Во сколько ты встаёшь?', 'La ce oră te trezești?'],
    ['Я не встаю рано.', 'Nu mă trezesc devreme.'],
    ['Я спешу.', 'Mă grăbesc.'],
    ['Ты спешишь?', 'Te grăbești?'],
    ['Не спеши.', 'Nu te grăbi.'],
    ['Хуан одевается.', 'Juan se îmbracă.'],
    ['Я хочу отдохнуть.', 'Vreau să mă odihnesc.'],
    ['Давай отдохнём здесь.', 'Să ne odihnim aici.'],
    ['Ты смотришь новости?', 'Te uiți la știri?'],
    ['Я иду домой.', 'Mă duc acasă.'],
    ['Куда ты идёшь?', 'Unde te duci?'],
    ['Когда ты вернёшься?', 'Când te întorci?'],
    ['Я рад!', 'Mă bucur!'],
    ['Мы рады, что ты придёшь.', 'Ne bucurăm că vii.'],
    ['Как тебя зовут?', 'Cum te numești?'],
    ['Мы веселимся.', 'Noi ne distrăm.'],
    ['Встретимся завтра?', 'Ne întâlnim mâine?'],
    ['Давай встретимся во вторник.', 'Să ne întâlnim marți.'],
    ['Не забудь почистить зубы.', 'Nu uita să te speli pe dinți.'],
    ['Я чувствую слабость.', 'Mă simt slăbit.'],
  ],
});
