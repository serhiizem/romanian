/* Урок 7 · по учебнику ov1 U7 «Ce facem azi?» (глаголы на -i и -î, с суффиксом -esc/-ăsc и без). */
COURSE.lesson({
  id: 'L07',
  num: 7,
  title: 'Глаголы на -i и -î',
  intro: 'Последние две группы: на <b>-i</b> (<i>a dormi, a citi</i>) и на <b>-î</b> (<i>a coborî, a hotărî</i>). Как и у -a, внутри каждой есть тип с суффиксом: <b>-esc</b> (<i>eu citesc</i>) и <b>-ăsc</b> (<i>eu hotărăsc</i>). Суффиксных глаголов на -i очень много — почти все новые и заимствованные (<i>a folosi, a vorbi</i>). Тема — свободное время, работа, отдых.',

  grammar: `
<h3 class="sub">1. Глаголы на -i</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>a dormi — спать</th><th>a citi — читать</th><th>a vorbi — говорить</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>dorm</td><td>cit<b>esc</b></td><td>vorb<b>esc</b></td></tr>
    <tr><th>tu</th><td>dorm<b>i</b></td><td>cit<b>ești</b></td><td>vorb<b>ești</b></td></tr>
    <tr><th>el / ea</th><td>d<b>oa</b>rme</td><td>cit<b>ește</b></td><td>vorb<b>ește</b></td></tr>
    <tr><th>noi</th><td>dorm<b>im</b></td><td>cit<b>im</b></td><td>vorb<b>im</b></td></tr>
    <tr><th>voi</th><td>dorm<b>iți</b></td><td>cit<b>iți</b></td><td>vorb<b>iți</b></td></tr>
    <tr><th>ei / ele</th><td>dorm</td><td>cit<b>esc</b></td><td>vorb<b>esc</b></td></tr>
  </tbody>
</table>
<ul>
  <li>Опять <b>eu = ei/ele</b>: <i>eu dorm — ei dorm; eu vorbesc — ei vorbesc</i>.</li>
  <li>Суффикс -esc есть только в eu, tu, el/ea, ei/ele; в noi/voi его нет: <i>citim, citiți</i>.</li>
  <li>Глаголы на гласную + i: <i>a locui → locuiesc, locuiești, locuiește</i>; <i>a construi → construiesc</i>.</li>
  <li>Без суффикса: <i>a dormi, a fugi, a simți (simt), a auzi (aud, auzi, aude), a ieși (ies), a oferi (ofer, oferă!)</i>.</li>
</ul>

<h3 class="sub">2. Неправильные: a veni, a ști</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>a veni — приходить</th><th>a ști — знать</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>vin</td><td>știu</td></tr>
    <tr><th>tu</th><td>vii</td><td>știi</td></tr>
    <tr><th>el / ea</th><td>vine</td><td>știe</td></tr>
    <tr><th>noi</th><td>venim</td><td>știm</td></tr>
    <tr><th>voi</th><td>veniți</td><td>știți</td></tr>
    <tr><th>ei / ele</th><td>vin</td><td>știu</td></tr>
  </tbody>
</table>
<p class="cmp"><i>a ști</i> — знать факт (<i>Știu.</i> Знаю. <i>Nimeni nu știe când plecăm.</i>); <i>a cunoaște (cunosc)</i> — быть знакомым с кем-то, хорошо знать что-то (<i>Îl cunosc.</i> Я его знаю).</p>

<h3 class="sub">3. Глаголы на -î</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>a coborî — спускаться</th><th>a hotărî — решать</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>cobor</td><td>hotăr<b>ăsc</b></td></tr>
    <tr><th>tu</th><td>cobori</td><td>hotăr<b>ăști</b></td></tr>
    <tr><th>el / ea</th><td>cob<b>oa</b>r<b>ă</b></td><td>hotăr<b>ăște</b></td></tr>
    <tr><th>noi</th><td>cobor<b>âm</b></td><td>hotăr<b>âm</b></td></tr>
    <tr><th>voi</th><td>cobor<b>âți</b></td><td>hotăr<b>âți</b></td></tr>
    <tr><th>ei / ele</th><td>cob<b>oa</b>r<b>ă</b></td><td>hotăr<b>ăsc</b></td></tr>
  </tbody>
</table>
<p>Тип <i>a coborî</i> ведёт себя как глаголы на -a (el = ei: <i>coboară</i>), тип <i>a hotărî, a urî</i> — как -esc (eu = ei: <i>hotărăsc, urăsc</i>).</p>

<h3 class="sub">4. De ce? — Pentru că… / Pentru a…</h3>
<p><i>De ce bei ceai? — <b>Pentru că</b> este frig.</i> (потому что + глагол) &nbsp; <i>De ce cumperi bilete? — <b>Pentru a</b> intra la cinema.</i> (чтобы + инфинитив). Так же: <i>deoarece, fiindcă</i> = потому что.</p>
`,

  words: [
    { group: 'На -i без суффикса', items: [
      ['a veni (vin)', 'приходить, приезжать', 'Ei vin.', 'Они идут.', 'T10000065'],
      ['a ieși (ies)', 'выходить', 'Nu poți ieși așa!', 'Нельзя так выходить!', 'T13933748'],
      ['a dormi (dorm)', 'спать', 'El doarme?', 'Он спит?', 'T4980755'],
      ['a ști (știu)', 'знать', 'Știu.', 'Знаю.', 'T5677585'],
      ['a simți (simt)', 'чувствовать', 'Cum te simți?', 'Как ты себя чувствуешь?', 'T5908810'],
      ['a auzi (aud)', 'слышать', 'Aud prost!', 'Плохо слышно!', 'T8429506'],
      ['a fugi (fug)', 'бежать, убегать', 'Tom fuge?', 'Том убегает?', 'T8578066'],
      ['a oferi (ofer)', 'предлагать; дарить', 'Copacul oferă umbră.', 'Дерево даёт тень.', 'T13626100'],
    ]},
    { group: 'На -i с -esc', items: [
      ['a citi (citesc)', 'читать', 'Citesc.', 'Я читаю.', 'T12047726'],
      ['a vorbi (vorbesc)', 'говорить', 'Vorbesc rusa.', 'Я говорю по-русски.', 'T8834366'],
      ['a plăti (plătesc)', 'платить', 'Cum pot să plătesc?', 'Как я могу заплатить?', 'T11515795'],
      ['a găsi (găsesc)', 'находить', 'Cine caută găsește.', 'Кто ищет, тот находит.', 'T2536706'],
      ['a sosi (sosesc)', 'прибывать', 'Încuie ușa! Ei sosesc!', 'Запри дверь! Они идут!', 'T14040606'],
      ['a dori (doresc)', 'желать, хотеть', 'Ce doriți?', 'Чего желаете?', 'T3610024'],
      ['a primi (primesc)', 'получать', 'Ce ajutor primesc?', 'Какую помощь я получу?', 'T4980955'],
      ['a greși (greșesc)', 'ошибаться', 'Cred că greșești.', 'Думаю, ты ошибаешься.', 'T6542152'],
      ['a pregăti (pregătesc)', 'готовить', 'Mă duc să pregătesc ceva de mâncare.', 'Пойду приготовлю что-нибудь поесть.', 'T10796690'],
      ['a mulțumi (mulțumesc)', 'благодарить', 'Mulțumesc!', 'Спасибо!', 'T399606'],
      ['a iubi (iubesc)', 'любить', 'Te iubesc.', 'Я тебя люблю.', 'T699676'],
      ['a folosi (folosesc)', 'использовать, пользоваться', 'Folosesc Twitter.', 'Я пользуюсь Твиттером.', 'T1192782'],
      ['a munci (muncesc)', 'работать, трудиться', 'Muncesc mult.', 'Я много работаю.', 'T6587353'],
      ['a întâlni (întâlnesc)', 'встречать'],
      ['a construi (construiesc)', 'строить'],
    ]},
    { group: 'На -î и a cunoaște', items: [
      ['a coborî (cobor)', 'спускаться; выходить (из транспорта)', 'Ea coboară din lift.', 'Она выходит из лифта.', 'T5248663'],
      ['a hotărî (hotărăsc)', 'решать', 'Hotărăște-te singur.', 'Решай сам.', 'T10741728'],
      ['a urî (urăsc)', 'ненавидеть', 'Urăsc iarna.', 'Ненавижу зиму.', 'T7667126'],
      ['a cunoaște (cunosc)', 'знать (кого-то), быть знакомым', 'Îl cunosc.', 'Я его знаю.', 'T3629518'],
    ]},
    { group: 'Работа и отдых', items: [
      ['un loc de muncă', 'рабочее место, работа', 'Căutați un loc de muncă?', 'Вы ищете работу?'],
      ['un ziar – două ziare', 'газета', 'Ea și-a cumpărat un ziar.', 'Она купила себе газету.', 'T11518435'],
      ['o vacanță – două vacanțe', 'отпуск, каникулы', 'Sunt în vacanță.', 'Я в отпуске.', 'T5676540'],
      ['o plimbare – două plimbări', 'прогулка'],
      ['o petrecere – două petreceri', 'вечеринка'],
      ['un munte – doi munți', 'гора; la munte — в горы, в горах', 'Noi mergem la munte.', 'Мы едем в горы.', 'T8624486'],
      ['o mare – două mări', 'море; la mare — на море', 'Doriți să mergeți la mare?', 'Хотите поехать на море?', 'T11889900'],
      ['un soare – doi sori', 'солнце', 'Răsare soarele.', 'Восходит солнце.', 'T6605256'],
      ['o piscină – două piscine', 'бассейн', 'Am căzut în piscină.', 'Я упал в бассейн.', 'T10550697'],
      ['un nisip', 'песок'],
      ['o umbrelă – două umbrele', 'зонт'],
      ['un prosop – două prosoape', 'полотенце'],
      ['diseară', 'сегодня вечером', 'Poți veni diseară?', 'Ты можешь зайти сегодня вечером?', 'T6688124'],
      ['pentru că', 'потому что', 'De ce bei ceai? — Pentru că este frig.', 'Почему ты пьёшь чай? — Потому что холодно.'],
      ['de ce?', 'почему? зачем?'],
    ]},
  ],

  texts: [
    { title: 'O zi perfectă, la mare (Идеальный день на море)', src: ['ov1', 'U7, упр. 18'],
      task: 'Найди глаголы на -i и -î. Чего хочет каждая из подруг?',
      paras: [
        ['În Constanța, vara avem parte de zile frumoase, cu soare și multă distracție. Monica, Laura și Cristina sunt într-o mică vacanță pe litoral și discută despre programul din prima zi.',
          'Летом в Констанце бывают прекрасные дни, с солнцем и множеством развлечений. Моника, Лаура и Кристина на небольшом отдыхе на побережье и обсуждают план на первый день.'],
        ['Laura: — Ce credeți că putem face azi? Cristina: — Eu vreau o baie în mare și muuult soare! Monica: — Daaa, mult soare, dar la piscină, pe un sezlog, sub o umbrelă de plajă, un suc rece de portocale și puțină muzică. Laura: — Și eu prefer piscina, dar vreau și o plimbare pe nisip.',
          'Лаура: — Как думаете, что можем сегодня делать? Кристина: — Я хочу искупаться в море и мно-ого солнца! Моника: — Да-а, много солнца, но у бассейна, на шезлонге, под пляжным зонтом, холодный апельсиновый сок и немного музыки. Лаура: — Я тоже за бассейн, но хочу и погулять по песку.'],
        ['Cristina: — Hai la plajă, fetelor! Piscină găsim oriunde. Marea are frumusețea ei, valurile, nisipul, scoicile... Monica: — Și multă agitație... Copii cu găletușe care construiesc castele de nisip, tineri care joacă volei pe plajă sau în apă, vânzători ambulanți.',
          'Кристина: — Пошли на пляж, девочки! Бассейн найдём где угодно. У моря своя красота: волны, песок, ракушки… Моника: — И много суеты… Дети с ведёрками, которые строят песочные замки, молодёжь, играющая в волейбол на пляже или в воде, разносчики.'],
        ['Laura: — Suntem în vacanță! Unde este spiritul de aventură, Monica? Pierdem vremea dacă nu hotărâm repede ce facem. Monica: — Bine, renunț la piscină pentru moment. Hai la plajă, că soarele devine puternic și în prima zi nu putem sta foarte mult.',
          'Лаура: — Мы в отпуске! Где дух приключений, Моника? Потеряем время, если быстро не решим, что делаем. Моника: — Ладно, пока отказываюсь от бассейна. Пошли на пляж, а то солнце становится сильным, а в первый день нельзя быть на нём слишком долго.'],
        ['Fetele coboară repede pe plajă, iau trei sezlonguri cu umbrele, așază prosoapele și comandă și suc de portocale. Monica zâmbește fericită. Este o zi perfectă pentru ea: vacanță, mare și soare, prieteni și relaxare. Cine nu visează uneori la o zi perfectă?',
          'Девушки быстро спускаются на пляж, берут три шезлонга с зонтами, раскладывают полотенца и заказывают апельсиновый сок. Моника счастливо улыбается. Для неё это идеальный день: отпуск, море и солнце, друзья и отдых. Кто иногда не мечтает об идеальном дне?'],
      ],
      notes: [
        ['sezlog / sezlonguri', 'так в учебнике; правильно: șezlong — шезлонг'],
        ['a construi (construiesc)', 'строить'],
        ['a renunța la', 'отказываться от'],
        ['a visa la', 'мечтать о'],
      ],
    },
  ],

  dialogues: [
    { title: 'Ce facem diseară?', src: ['ov1', 'U7, упр. 9'], lines: [
      ['Paul', 'Bună, Ana! Ce mai faci?', 'Привет, Ана! Как дела?'],
      ['Ana', 'Bună, Paul! Sunt acasă cu Maria și acum facem curat. Voi?', 'Привет, Пауль! Я дома с Марией, сейчас убираемся. А вы?'],
      ['Paul', 'Eu și Eray repetăm la anatomie. Săptămâna viitoare avem colocviu și este foarte multă informație nouă.', 'Мы с Эраем повторяем анатомию. На следующей неделе у нас коллоквиум, и очень много новой информации.'],
      ['Ana', 'Așa este, știm și noi, dar sâmbăta este o zi liberă și nu vrem lecții! Avem nevoie de relaxare după o săptămână plină de activități.', 'Это точно, мы тоже знаем, но суббота — выходной, и уроков мы не хотим! Нам нужно отдохнуть после насыщенной недели.'],
      ['Paul', 'Perfect! Mergeți diseară cu noi la restaurant? Eu plănuiesc de o oră o ieșire în oraș cu niște prieteni.', 'Отлично! Пойдёте вечером с нами в ресторан? Я уже час планирую выход в город с друзьями.'],
      ['Ana', 'Aaaa, foarte bine! Discut și cu Maria și apoi revin cu un telefon.', 'А-а, очень хорошо! Обсужу с Марией и перезвоню.'],
      ['Paul', 'Bine, aștept răspunsul vostru!', 'Хорошо, жду вашего ответа!'],
      ['Maria', 'Bună, băieți! Mergem și noi cu voi la restaurant. Cine mai vine?', 'Привет, ребята! Мы тоже идём с вами в ресторан. Кто ещё идёт?'],
      ['Paul', 'Eray și Ana, dar cred că și Roberto cu Angelina vor o plimbare.', 'Эрай и Ана, но думаю, Роберто с Анджелиной тоже хотят прогуляться.'],
      ['Maria', 'Facem toți șase o mică plimbare apoi căutăm un restaurant cu specific românesc pentru a testa preparatele tradiționale.', 'Мы вшестером немного погуляем, потом поищем ресторан румынской кухни, чтобы попробовать традиционные блюда.'],
      ['Paul', 'Așa facem. La ora 19 venim la voi, apoi trecem pe la Roberto și Angelina și de acolo facem o plimbare până la restaurant.', 'Так и сделаем. В 19 часов придём к вам, потом зайдём к Роберто и Анджелине, а оттуда прогуляемся до ресторана.'],
      ['Maria', 'Bine, Paul! Pe diseară!', 'Хорошо, Пауль! До вечера!'],
    ]},
  ],

  sets: [
    { id: 'form', type: 'choice', title: 'Выбери форму глагола',
      help: 'Из учебника (ov1, U7, упр. 14).',
      items: [
        { q: 'Maria ___ cu Laura despre restaurantele din Constanța.', opts: ['vorbesc', 'vorbește', 'vorbim'], a: 'vorbește' },
        { q: 'Studenții ___ temele pentru acasă.', opts: ['urăște', 'urâm', 'urăsc'], a: 'urăsc' },
        { q: 'Pentru că este bătrână, bunica nu ___ singură scările.', opts: ['coboară', 'cobor', 'coborâm'], a: 'coboară' },
        { q: 'Tu, de ce ___ cu taxiul la facultate?', opts: ['vin', 'vine', 'vii'], a: 'vii' },
        { q: 'Eray și Paul ___ în căminul studențesc.', opts: ['locuiește', 'locuiesc', 'locuiți'], a: 'locuiesc' },
        { q: 'Tu ___ multe legume.', opts: ['mânci', 'mănânci', 'mănâncă'], a: 'mănânci' },
        { q: 'El ___ cărți de la bibliotecă.', opts: ['iau', 'lua', 'ia'], a: 'ia' },
        { q: 'Noi ___ examen săptămâna viitoare.', opts: ['dăm', 'dam', 'dau'], a: 'dăm' },
      ] },
    { id: 'fill', type: 'choice', title: 'Поставь глагол в нужную форму',
      help: 'Из учебника (ov1, U7, упр. 4 и 8). В скобках — инфинитив.',
      items: [
        { q: 'Eray nu (a ști) ___ când avem cursul de anatomie.', opts: ['știe', 'știu', 'ști'], a: 'știe' },
        { q: 'Tu (a veni) ___ cu noi în excursie la București?', opts: ['vii', 'vini', 'vine'], a: 'vii' },
        { q: 'Laura (a proveni) ___ din Italia.', opts: ['provine', 'provini', 'provin'], a: 'provine' },
        { q: 'Noi nu (a minți) ___ niciodată fără motiv.', opts: ['mințim', 'mințiți', 'mint'], a: 'mințim' },
        { q: 'Voi (a fugi) ___ după autobuz.', opts: ['fugiți', 'fugim', 'fug'], a: 'fugiți' },
        { q: 'Ana și Maria (a veni) ___ împreună la facultate.', opts: ['vin', 'vine', 'venim'], a: 'vin' },
        { q: 'Noi (a ști) ___ multe lucruri despre România.', opts: ['știm', 'știu', 'știți'], a: 'știm' },
        { q: 'Ana (a iubi) ___ sportul și călătoriile.', opts: ['iubește', 'iubesc', 'iubi'], a: 'iubește' },
        { q: 'Voi (a primi) ___ bursă de performanță?', opts: ['primiți', 'primim', 'primesc'], a: 'primiți' },
        { q: 'Cine (a dori) ___ o cafea fierbinte?', opts: ['dorește', 'doresc', 'dori'], a: 'dorește' },
      ] },
    { id: 'verb', type: 'choice', title: 'Какой глагол подходит?',
      help: 'Из учебника (ov1, U7, упр. 12): folosi, pregăti, cunoaște, iubi, munci, ști, coborî, urî.',
      items: [
        { q: 'Laura ___ omletă pentru micul dejun.', opts: ['pregătește', 'iubește', 'coboară'], a: 'pregătește' },
        { q: 'Mihai ___ la biblioteca universitară.', opts: ['muncește', 'urăște', 'știe'], a: 'muncește' },
        { q: 'Toți studenții ___ regulile din căminul studențesc.', opts: ['cunosc', 'cunoaște', 'coboară'], a: 'cunosc' },
        { q: 'Angelina ___ desenul și arhitectura.', opts: ['iubește', 'pregătește', 'muncește'], a: 'iubește' },
        { q: 'Nimeni nu ___ când plecăm în excursie, la munte.', opts: ['știe', 'știu', 'cunoaște'], a: 'știe' },
        { q: 'Maria ___ vremea rea.', opts: ['urăște', 'urăsc', 'coboară'], a: 'urăște' },
      ] },
    { id: 'why', type: 'choice', opts: ['Pentru că', 'Pentru a'], title: 'Pentru că или pentru a?',
      help: 'Из учебника (ov1, U7): потому что + глагол в лице; чтобы + инфинитив.',
      items: [
        { q: '— De ce bei ceai? — ___ este frig.', a: 'Pentru că' },
        { q: '— De ce cumperi bilete? — ___ intra la cinema.', a: 'Pentru a' },
        { q: '— De ce locuiești la cămin? — ___ este ieftin.', a: 'Pentru că' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь?',
      help: 'Утверждения из учебника (ov1, U7, упр. 9 и 18).',
      items: [
        { q: 'Eray vorbește cu Maria la telefon. — ___', a: 'fals' },
        { q: 'Băieții organizează o ieșire în oraș. — ___', a: 'adevărat' },
        { q: 'Ei vor o cină la un restaurant italienesc. — ___', a: 'fals' },
        { q: 'Monica vrea la plajă, iar Cristina la piscină. — ___', a: 'fals' },
        { q: 'Laura dorește o plimbare pe plajă. — ___', a: 'adevărat' },
        { q: 'Monica renunță la piscină. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Из учебника (ov1, U7, упр. 13) и Tatoeba.',
      items: [
        { words: ['Cine', 'vine', 'diseară', 'la', 'petrecere?'], a: 'Cine vine diseară la petrecere?' },
        { words: ['Cine', 'caută', 'găsește.'], a: 'Cine caută găsește.' },
        { words: ['Nu', 'lucrez', 'diseară.'], a: 'Nu lucrez diseară.' },
        { words: ['Noi', 'mergem', 'la', 'munte.'], a: 'Noi mergem la munte.' },
        { words: ['Știu', 'ce', 'simți.'], a: 'Știu ce simți.' },
      ] },
  ],

  sentences: [
    ['Знаю.', 'Știu.'],
    ['Ты знаешь?', 'Știi?'],
    ['Я её знаю.', 'O cunosc.'],
    ['Они идут.', 'Ei vin.'],
    ['Он спит?', 'El doarme?'],
    ['Как ты себя чувствуешь?', 'Cum te simți?'],
    ['Плохо слышно!', 'Aud prost!'],
    ['Я читаю.', 'Citesc.'],
    ['Я говорю по-русски.', 'Vorbesc rusa.'],
    ['Как я могу заплатить?', 'Cum pot să plătesc?'],
    ['Чего желаете?', 'Ce doriți?'],
    ['Хотите кофе?', 'Doriți cafea?'],
    ['Думаю, ты ошибаешься.', 'Cred că greșești.'],
    ['Я тебя люблю.', 'Te iubesc.'],
    ['Я много работаю.', 'Muncesc mult.'],
    ['Ненавижу зиму.', 'Urăsc iarna.'],
    ['Она выходит из лифта.', 'Ea coboară din lift.'],
    ['Я в отпуске.', 'Sunt în vacanță.'],
    ['Ты можешь зайти сегодня вечером?', 'Poți veni diseară?'],
    ['Мы едем в горы.', 'Noi mergem la munte.'],
    ['Я знаю, что ты чувствуешь.', 'Știu ce simți.'],
  ],
});
