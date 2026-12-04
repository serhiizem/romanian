/* Урок 10 · по учебникам: ov1 U9 «Poftă bună!» (perfect compus, кухня, обед в семье), md1 8.4 «Unde mâncăm astăzi?». */
COURSE.lesson({
  id: 'L10',
  num: 10,
  title: 'Прошедшее время: perfect compus',
  intro: 'Главное прошедшее время разговорного румынского — <b>perfect compus</b>: <i>am mâncat</i> (я ел / поел), <i>ai văzut</i> (ты видел). Образуется как английское <i>I have eaten</i>: короткая форма <i>a avea</i> + причастие. Причастие не меняется по роду: <i>el a mers, ea a mers</i>. Тема — еда, кухня, ресторан.',

  grammar: `
<h3 class="sub">1. Perfect compus = am/ai/a… + причастие</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>вспомогательный</th><th>a mânca</th><th>a face</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td><b>am</b></td><td>am mâncat</td><td>am făcut</td></tr>
    <tr><th>tu</th><td><b>ai</b></td><td>ai mâncat</td><td>ai făcut</td></tr>
    <tr><th>el / ea</th><td><b>a</b></td><td>a mâncat</td><td>a făcut</td></tr>
    <tr><th>noi</th><td><b>am</b></td><td>am mâncat</td><td>am făcut</td></tr>
    <tr><th>voi</th><td><b>ați</b></td><td>ați mâncat</td><td>ați făcut</td></tr>
    <tr><th>ei / ele</th><td><b>au</b></td><td>au mâncat</td><td>au făcut</td></tr>
  </tbody>
</table>
<p class="cmp">Внимание: вспомогательные <i>a</i> (он/она) и <i>ați</i> (вы) — не те же, что у глагола «иметь» (<i>are, aveți</i>). <i>Ea are o carte</i> — у неё есть книга; <i>Ea a citit o carte</i> — она прочитала книгу.</p>

<h3 class="sub">2. Причастие</h3>
<table class="rule small">
  <thead><tr><th>инфинитив</th><th>причастие</th><th>примеры</th></tr></thead>
  <tbody>
    <tr><td>-a</td><td>-at</td><td>a pleca → plecat, a mânca → mâncat, a lucra → lucrat</td></tr>
    <tr><td>-i</td><td>-it</td><td>a iubi → iubit, a pregăti → pregătit, a dormi → dormit</td></tr>
    <tr><td>-î</td><td>-ât</td><td>a coborî → coborât, a hotărî → hotărât</td></tr>
    <tr><td>-ea</td><td>-ut</td><td>a avea → avut, a bea → băut, a vedea → văzut, a putea → putut</td></tr>
    <tr><td>-e (1)</td><td>-ut</td><td>a face → făcut, a începe → început, a trece → trecut, a cere → cerut</td></tr>
    <tr><td>-e (2)</td><td>-s</td><td>a merge → mers, a rămâne → rămas, a răspunde → răspuns, a pune → pus, a deschide → deschis, a scrie → scris</td></tr>
  </tbody>
</table>
<p>Запомнить отдельно: <i>a fi → fost, a rupe → rupt, a coace → copt, a fierbe → fiert, a sparge → spart</i>. Все причастия — на <a href="conj.html?t=pc">Спряжение → Perfect compus</a>.</p>

<h3 class="sub">3. Отрицание и наречия</h3>
<ul>
  <li><i>nu</i> перед вспомогательным, в речи часто слитно: <i>Nu am mâncat = N-am mâncat; n-ai, n-a, n-am, n-ați, n-au</i>.</li>
  <li>Короткие наречия встают <b>между</b> вспомогательным и причастием: <i>Am <b>mai</b> fost aici. Am <b>și</b> terminat. Am <b>tot</b> vorbit.</i> Остальные — после: <i>Am prăjit <b>deja</b> niște ouă. Am vorbit <b>deja</b> la telefon.</i></li>
</ul>

<h3 class="sub">4. Этот / эта перед существительным</h3>
<p>Перед существительным — <b>acest</b> (м./ср.), <b>această</b> (ж.), <b>acești</b>, <b>aceste</b>, и существительное <b>без артикля</b>: <i>acest tort, această cafenea, aceste prune</i>. После существительного — полная форма и артикль: <i>tortul acesta, cafeneaua aceasta</i> (так чаще говорят).</p>
`,

  words: [
    { group: 'За столом', items: [
      ['micul dejun', 'завтрак (un mic dejun)', 'Laura a pregătit un mic dejun cu specific românesc.', 'Лаура приготовила завтрак по-румынски.'],
      ['o cină – două cine', 'ужин', 'Cina este gata.', 'Ужин готов.', 'T13095206'],
      ['un prânz', 'обед (также полдень)', 'Mănânc prânzul.', 'Я обедаю.', 'T11499660'],
      ['Poftă bună!', 'Приятного аппетита!', 'Poftă bună!', 'Приятного аппетита!', 'T399607'],
      ['Noroc! / Sănătate!', 'Будем здоровы! (тост)'],
      ['o farfurie – două farfurii', 'тарелка'],
      ['un pahar – două pahare', 'стакан, бокал', 'Doriți un pahar cu apă?', 'Хотите стакан воды?', 'T11572778'],
      ['o ceașcă – două cești', 'чашка'],
      ['o furculiță – două furculițe', 'вилка', 'Lipsește o furculiță.', 'Не хватает вилки.', 'T475812'],
      ['un cuțit – două cuțite', 'нож', 'Aveți cumva un cuțit?', 'У вас нет ли ножа?', 'T6061183'],
      ['o lingură – două linguri', 'ложка'],
      ['o rețetă – două rețete', 'рецепт'],
      ['o bucătărie – două bucătării', 'кухня', 'Vreau să pregătim masa acasă, în bucătărie.', 'Хочу, чтобы мы приготовили еду дома, на кухне.'],
      ['un bucătar – doi bucătari', 'повар'],
      ['un frigider – două frigidere', 'холодильник', 'Pune ouăle în frigider.', 'Положи яйца в холодильник.', 'T1159808'],
      ['un cuptor – două cuptoare', 'духовка, печь', 'Curcanul este la cuptor.', 'Индейка в духовке.', 'T11672344'],
    ]},
    { group: 'В ресторане', items: [
      ['un meniu – două meniuri', 'меню', 'Pot să văd meniul?', 'Можно посмотреть меню?', 'T3119784'],
      ['nota de plată', 'счёт', 'Nota de plată, vă rog.', 'Счёт, пожалуйста.', 'T2536616'],
      ['un chelner – doi chelneri', 'официант (= ospătar)', 'Tu ai fost chelner, nu-i așa?', 'Ты ведь был официантом?', 'T6824513'],
      ['a comanda (comand)', 'заказывать', 'Ce vei comanda la felul principal?', 'Что закажешь на второе?'],
      ['a rezerva (rezerv)', 'бронировать', 'Am ales localul și am rezervat o masă pentru 8 persoane.', 'Мы выбрали заведение и забронировали стол на 8 человек.'],
      ['a gusta (gust)', 'пробовать (на вкус)'],
      ['o ciorbă – două ciorbe', 'кислый суп, чорба'],
      ['o friptură – două fripturi', 'жаркое, мясо на втором'],
      ['un desert – două deserturi', 'десерт', 'Doriți un desert?', 'Хотите десерт?', 'T13903565'],
      ['un tort – două torturi', 'торт', 'Acest tort este delicios.', 'Этот торт очень вкусный.', 'T11563067'],
      ['o prăjitură – două prăjituri', 'пирожное', 'Am copt prăjituri.', 'Я испёк печенье.', 'T4981682'],
      ['o înghețată – două înghețate', 'мороженое'],
      ['delicios, delicioasă', 'очень вкусный', 'A fost delicios!', 'Было очень вкусно!', 'T8914745'],
      ['gustos, gustoasă', 'вкусный', 'Mărul a fost gustos.', 'Яблоко было вкусным.', 'T3097498'],
    ]},
    { group: 'Глаголы и время', items: [
      ['a uita (uit)', 'забывать', 'Ai uitat?', 'Ты забыл?', 'T9263459'],
      ['a prepara (prepar)', 'готовить, приготовлять', 'El prepară cina.', 'Он готовит ужин.', 'T10728006'],
      ['a prăji (prăjesc)', 'жарить', 'Eu am prăjit deja niște ouă și câteva felii de pâine.', 'Я уже пожарила яйца и несколько ломтиков хлеба.'],
      ['a coace (coc)', 'печь (причастие copt)', 'Am copt prăjituri.', 'Я испёк печенье.', 'T4981682'],
      ['a tăia (tai)', 'резать', 'Taie cartofii.', 'Нарежь картошку.', 'T11103145'],
      ['a ajunge (ajung)', 'добираться, прибывать (причастие ajuns)'],
      ['a servi (servesc)', 'подавать; обслуживать'],
      ['ieri', 'вчера', 'Ieri a fost joi.', 'Вчера был четверг.', 'T3281956'],
      ['deja', 'уже', 'Am vorbit deja la telefon.', 'Я уже поговорила по телефону.'],
      ['trecut, trecută', 'прошлый: săptămâna trecută — на прошлой неделе', 'Tom a murit iarna trecută.', 'Том умер прошлой зимой.', 'T7749224'],
      ['acest, această', 'этот, эта (перед сущ.; мн. acești, aceste)', 'Acest tort este delicios.', 'Этот торт очень вкусный.', 'T11563067'],
    ]},
  ],

  texts: [
    { title: 'Unde mâncăm astăzi? (Где мы сегодня едим?)', src: ['md1', 'урок 8.4, упр. 1'],
      task: 'Найди два глагола в perfect compus.',
      paras: [
        ['De regulă, gătim și mâncăm acasă. Uneori, în zilele de odihnă, luăm prânzul sau cina în oraș. Mâncăm la o cafenea sau pizzerie, iar vara, împreună cu prietenii, mergem la un restaurant cu terasă. Copiii, de obicei, aleg un restaurant fast-food, iar noi preferăm localurile cu mâncare tradițională. Am ales localul și am rezervat o masă pentru 8 persoane. Astăzi mergem la pizzerie cu părinții și copiii.',
          'Обычно мы готовим и едим дома. Иногда, в выходные, обедаем или ужинаем в городе. Едим в кафе или пиццерии, а летом с друзьями ходим в ресторан с террасой. Дети обычно выбирают фастфуд, а мы предпочитаем заведения с традиционной кухней. Мы выбрали заведение и забронировали стол на 8 человек. Сегодня идём в пиццерию с родителями и детьми.'],
      ],
      notes: [
        ['de regulă = de obicei', 'обычно, как правило'],
        ['un local', 'заведение (кафе, ресторан)'],
      ],
    },
    { title: 'Prânzul în familie (Обед в семье)', src: ['ov1', 'U9, упр. 8'],
      task: 'Что подают на закуску, на первое, на второе и на десерт? Найди формы perfect compus.',
      paras: [
        ['Andrei a mers acasă la părinți cu Julian, un coleg de facultate, venit din Germania pentru a studia un an în România. Julian a fost curios să afle cum este să iei masa într-o familie de români. A adus un buchet de flori, o sticlă de vin și un tort pentru familia lui Andrei.',
          'Андрей пошёл домой к родителям с Юлианом, однокурсником, приехавшим из Германии учиться год в Румынии. Юлиану было любопытно узнать, каково пообедать в румынской семье. Он принёс букет цветов, бутылку вина и торт для семьи Андрея.'],
        ['Mama: — Poftiți, intrați! Am așezat deja masa. Vă rog să luați loc! Andrei, te rog să servești tu băuturile și să pui în pahare ce dorește fiecare!',
          'Мама: — Проходите, входите! Я уже накрыла на стол. Садитесь, пожалуйста! Андрей, пожалуйста, подай напитки и налей каждому что он хочет!'],
        ['Tata: — Pe platouri aveți ouă umplute și niște mezeluri afumate, iar în castroane, salată de vinete cu ceapă, salată de dovlecei cu usturoi și zacuscă cu ciuperci culese luna trecută. Poftă bună! Julian: — Totul a fost delicios. Mulțumesc pentru masă!',
          'Папа: — На блюдах фаршированные яйца и копчёная колбаса, а в мисках — салат из баклажанов с луком, салат из кабачков с чесноком и закуска «закуска» с грибами, собранными в прошлом месяце. Приятного аппетита! Юлиан: — Всё было очень вкусно. Спасибо за угощение!'],
        ['Mama: — Dar a fost numai aperitivul. Acum începem să mâncăm. Am pus în farfurii doar câte un polonic de ciorbă de perișoare acrită cu borș, cum gătim noi, în Dobrogea. Andrei: — Strâng eu farfuriile și aduc felul doi: sarmale cu mămăliguță.',
          'Мама: — Но это была только закуска. Сейчас начинаем есть. Я налила в тарелки всего по половнику чорбы с фрикадельками, заквашенной боршем, как мы готовим в Добрудже. Андрей: — Я соберу тарелки и принесу второе: сармале с мамалыгой.'],
        ['Julian: — Nu mai pot să mănânc! Andrei: — Hai să bem și un pahar de vin roșu! Noroc! Sănătate! Trebuie să facem loc și pentru desert. Mama: — Nu puteți refuza așa ceva. Am copt doi cozonaci de dimineață.',
          'Юлиан: — Я больше не могу есть! Андрей: — Давай выпьем бокал красного вина! Будем здоровы! Надо оставить место и для десерта. Мама: — От такого нельзя отказаться. Я с утра испекла два козонака.'],
        ['Andrei: — Sărut-mâna pentru masă! Nu degeaba spunem: „am mâncat ca la mama acasă”. Julian: — Totul a fost excelent! Mulțumesc pentru invitația la masă! Mama: — Să vă fie de bine!',
          'Андрей: — Спасибо за угощение (букв. «целую руку»)! Не зря говорят: «поел как у мамы дома». Юлиан: — Всё было превосходно! Спасибо за приглашение! Мама: — На здоровье!'],
      ],
      notes: [
        ['felul întâi / felul doi', 'первое / второе блюдо'],
        ['sarmale', 'голубцы (в капустных или виноградных листьях)'],
        ['mămăligă', 'мамалыга, кукурузная каша'],
        ['cozonac', 'сладкий кулич с начинкой'],
        ['Să vă fie de bine!', 'На здоровье! (ответ на благодарность за еду)'],
      ],
    },
  ],

  dialogues: [
    { title: 'La micul dejun', src: ['ov1', 'U9, упр. 2'], lines: [
      ['Laura', 'Ce bine că azi avem o zi liberă! Am avut cursuri toată săptămâna de la 8.00 dimineața. Vreau să pregătim masa acasă, în bucătărie. Eu am cumpărat ieri tot ce trebuie pentru un mic dejun cu specific italienesc.', 'Как хорошо, что сегодня выходной! Всю неделю были занятия с 8 утра. Хочу, чтобы мы приготовили еду дома, на кухне. Я вчера купила всё нужное для итальянского завтрака.'],
      ['Ana', 'Eu am primit de acasă ingrediente pentru un mic dejun românesc. Hai să vină și Huseyin, pentru că stă aproape.', 'А мне из дома прислали продукты для румынского завтрака. Пусть придёт и Хусейн, он живёт рядом.'],
      ['Laura', 'Am gătit la cuptor pateuri calde cu mere și cornuri cu unt. Am adus din Italia dulceață de portocale făcută de mama.', 'Я испекла в духовке тёплые пирожки с яблоками и рогалики с маслом. Привезла из Италии апельсиновое варенье, которое сделала мама.'],
      ['Ana', 'Eu am prăjit deja niște ouă și câteva felii de pâine. Simți mirosul? Bine că avem hotă! Am scos din frigider brânza și cârnații și am tăiat câteva legume.', 'Я уже пожарила яйца и несколько ломтиков хлеба. Чуешь запах? Хорошо, что у нас есть вытяжка! Я достала из холодильника сыр и колбаски и нарезала овощи.'],
      ['Laura', 'Am uitat să luăm frișcă, dar poate aduce Huseyin când vine.', 'Мы забыли взять сливки, но Хусейн может принести, когда придёт.'],
      ['Ana', 'Am vorbit deja la telefon. Între timp am așezat masa, am pus fața de masă, șervețelele, tacâmurile și farfuriile.', 'Я уже поговорила с ним по телефону. Тем временем я накрыла на стол: постелила скатерть, разложила салфетки, приборы и тарелки.'],
      ['Ana', 'Poftiți la masă! Poftă bună! Așa spunem în limba română.', 'Прошу к столу! Приятного аппетита! Так говорят по-румынски.'],
    ]},
  ],

  sets: [
    { id: 'aux', type: 'choice', opts: ['am', 'ai', 'a', 'ați', 'au'], title: 'Вспомогательный глагол',
      help: 'Предложения из текстов учебника (ov1, U9; md1, урок 8.4).',
      items: [
        { q: 'Eu ___ cumpărat ieri tot ce trebuie pentru un mic dejun.', a: 'am' },
        { q: 'Huseyin ___ adus frișca cerută de fete.', a: 'a' },
        { q: 'Andrei ___ mers acasă la părinți cu Julian.', a: 'a' },
        { q: 'Totul ___ fost delicios.', a: 'a' },
        { q: 'Noi ___ ales localul și am rezervat o masă.', a: 'am' },
        { q: 'Băieții ___ mâncat foarte mult.', a: 'au' },
        { q: 'Tu ___ înțeles?', a: 'ai' },
        { q: 'Voi ___ luat cina?', a: 'ați' },
      ] },
    { id: 'part', type: 'choice', title: 'Причастие',
      help: 'Из учебника (ov1, U9, упр. 5): «a prăji: prăjit / Dimineață am prăjit două ouă.»',
      items: [
        { q: 'a găti → am ___', opts: ['gătit', 'gătat', 'gătut'], a: 'gătit' },
        { q: 'a vedea → am ___', opts: ['văzut', 'vedut', 'văzat'], a: 'văzut' },
        { q: 'a putea → am ___', opts: ['putut', 'puteat', 'pot'], a: 'putut' },
        { q: 'a vrea → am ___', opts: ['vrut', 'vreat', 'vrit'], a: 'vrut' },
        { q: 'a deschide → am ___', opts: ['deschis', 'deschidut', 'deschit'], a: 'deschis' },
        { q: 'a cere → am ___', opts: ['cerut', 'cers', 'cerit'], a: 'cerut' },
        { q: 'a pune → am ___', opts: ['pus', 'punut', 'puns'], a: 'pus' },
        { q: 'a ajunge → am ___', opts: ['ajuns', 'ajungut', 'ajunt'], a: 'ajuns' },
        { q: 'a coace → am ___', opts: ['copt', 'coacut', 'cocut'], a: 'copt' },
        { q: 'a urî → am ___', opts: ['urât', 'urit', 'urut'], a: 'urât' },
        { q: 'a bea → am ___', opts: ['băut', 'beat', 'bevut'], a: 'băut' },
        { q: 'a fi → am ___', opts: ['fost', 'fiut', 'fit'], a: 'fost' },
      ] },
    { id: 'pc', type: 'choice', title: 'Настоящее → прошедшее',
      help: 'Из учебника (ov1, U9, упр. 6): «Ea pune tigaia pe aragaz. → Ea a pus tigaia pe aragaz.»',
      items: [
        { q: 'El așteaptă autobuzul în stație. → El ___ autobuzul în stație.', opts: ['a așteptat', 'am așteptat', 'au așteptat'], a: 'a așteptat' },
        { q: 'Beți un ceai de plante? → ___ un ceai de plante?', opts: ['Ați băut', 'Ai băut', 'Au băut'], a: 'Ați băut' },
        { q: 'Vrei mere verzi din piață. → ___ mere verzi din piață.', opts: ['Ai vrut', 'A vrut', 'Ați vrut'], a: 'Ai vrut' },
        { q: 'Ajunge la Constanța dimineață. → ___ la Constanța dimineață.', opts: ['A ajuns', 'Am ajuns', 'Au ajuns'], a: 'A ajuns' },
        { q: 'Filmul nu începe la 20:00. → Filmul nu ___ la 20:00.', opts: ['a început', 'au început', 'am început'], a: 'a început' },
        { q: 'Eu hotărăsc când mergem în vacanță. → Eu ___ când mergem în vacanță.', opts: ['am hotărât', 'a hotărât', 'ai hotărât'], a: 'am hotărât' },
        { q: 'Tu pregătești cina în fiecare seară. → Tu ___ cina.', opts: ['ai pregătit', 'a pregătit', 'ați pregătit'], a: 'ai pregătit' },
        { q: 'Ele citesc multe cărți de dragoste. → Ele ___ multe cărți de dragoste.', opts: ['au citit', 'a citit', 'am citit'], a: 'au citit' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (завтрак)',
      help: 'Утверждения из учебника (ov1, U9, упр. 2).',
      items: [
        { q: 'Ana și Laura iau micul dejun acasă, într-o zi liberă. — ___', a: 'adevărat' },
        { q: 'Huseyin a venit la micul dejun. — ___', a: 'adevărat' },
        { q: 'Laura a pregătit un mic dejun cu specific românesc. — ___', a: 'fals' },
        { q: 'Laura a copt pateuri cu mere și cornuri cu unt. — ___', a: 'adevărat' },
        { q: 'Ana a așezat masa cu tot ce este necesar. — ___', a: 'adevărat' },
      ] },
    { id: 'acest', type: 'choice', title: 'acest / această / acești / aceste',
      help: 'Перед существительным без артикля.',
      items: [
        { q: '___ tort este delicios.', opts: ['Acest', 'Această', 'Aceste'], a: 'Acest' },
        { q: '___ cafenea este liniștită.', opts: ['Această', 'Acest', 'Acești'], a: 'Această' },
        { q: '___ prune sunt coapte.', opts: ['Aceste', 'Acești', 'Această'], a: 'Aceste' },
        { q: '___ tren oprește în fiecare stație.', opts: ['Acest', 'Această', 'Acești'], a: 'Acest' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Из учебника (ov1, U9) и Tatoeba.',
      items: [
        { words: ['Am', 'vorbit', 'deja', 'la telefon.'], a: 'Am vorbit deja la telefon.' },
        { words: ['Totul', 'a', 'fost', 'delicios.'], a: 'Totul a fost delicios.' },
        { words: ['Nu', 'am', 'mâncat.'], a: 'Nu am mâncat.' },
        { words: ['Pot', 'să', 'văd', 'meniul?'], a: 'Pot să văd meniul?' },
        { words: ['Nota', 'de plată,', 'vă rog.'], a: 'Nota de plată, vă rog.' },
      ] },
  ],

  sentences: [
    ['Мы ели яйца.', 'Am mâncat ouă.'],
    ['Я пил молоко.', 'Am băut lapte.'],
    ['Я кое-что видел.', 'Am văzut ceva.'],
    ['Я забыл об этом.', 'Am uitat asta.'],
    ['Ты забыл?', 'Ai uitat?'],
    ['Ты понял?', 'Ai înțeles?'],
    ['Это было хорошо?', 'A fost bun?'],
    ['Это было вчера?', 'A fost ieri?'],
    ['Пришло лето.', 'A venit vara.'],
    ['Я не ел.', 'Nu am mâncat.'],
    ['Я ничего не знал.', 'N-am știut nimic.'],
    ['Я испёк печенье.', 'Am copt prăjituri.'],
    ['Я принёс печенье.', 'Am adus prăjituri.'],
    ['Было очень вкусно!', 'A fost delicios!'],
    ['Этот торт очень вкусный.', 'Acest tort este delicios.'],
    ['Приятного аппетита!', 'Poftă bună!'],
    ['Можно посмотреть меню?', 'Pot să văd meniul?'],
    ['Счёт, пожалуйста.', 'Nota de plată, vă rog.'],
    ['Хотите десерт?', 'Doriți un desert?'],
    ['Ты поужинал?', 'Ai luat cina?'],
    ['Положи яйца в холодильник.', 'Pune ouăle în frigider.'],
  ],
});
