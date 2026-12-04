/* Урок 18 · по учебнику md2 3.1–3.3 «Prestări servicii» (112, граница, парикмахерская): конъюнктив 3-го лица, отрицания, al cui. */
COURSE.lesson({
  id: 'L18',
  num: 18,
  title: 'Конъюнктив 3-го лица. Отрицания',
  intro: '«Я хочу, чтобы <b>он</b> остался» — <i>Vreau ca Tom <b>să rămână</b></i>. В 3-м лице у конъюнктива своя форма (урок 9: <i>să lucreze, să meargă, să fie, să aibă</i>); здесь — неправильные <i>să vină, să dea, să treacă, să ia</i> и конструкция <i>vreau ca … să</i>. И отрицание: в румынском, как в русском, <b>двойное</b> — <i>Nu știu nimic. Nimeni nu vine.</i> Тема — экстренные службы, граница, аэропорт, парикмахерская.',

  grammar: `
<h3 class="sub">1. Конъюнктив: el / ea / ei — одна форма</h3>
<table class="rule small conj1">
  <thead><tr><th>глагол</th><th>el / ea = ei / ele</th></tr></thead>
  <tbody>
    <tr><th>a lucra</th><td>să lucr<b>eze</b></td></tr>
    <tr><th>a vorbi</th><td>să vorb<b>ească</b></td></tr>
    <tr><th>a merge</th><td>să m<b>ea</b>rg<b>ă</b></td></tr>
    <tr><th>a fi</th><td>să <b>fie</b></td></tr>
    <tr><th>a avea</th><td>să <b>aibă</b></td></tr>
    <tr><th>a veni</th><td>să <b>vină</b></td></tr>
    <tr><th>a da</th><td>să <b>dea</b></td></tr>
    <tr><th>a lua</th><td>să <b>ia</b></td></tr>
    <tr><th>a ști</th><td>să <b>știe</b></td></tr>
    <tr><th>a trece</th><td>să <b>treacă</b></td></tr>
    <tr><th>a rămâne</th><td>să <b>rămână</b></td></tr>
  </tbody>
</table>
<p>Правило урока 9: если в настоящем 3-е лицо на <b>-ă</b>, в конъюнктиве <b>-e</b> (<i>lucrează → să lucreze</i>), и наоборот (<i>merge → să meargă</i>).</p>

<h3 class="sub">2. Хочу, чтобы он…</h3>
<ul>
  <li><i>vreau <b>ca</b> + подлежащее + <b>să</b> …</i>: <i>Vreau ca Tom să rămână. Nu vrem ca el să plece.</i></li>
  <li><i>pentru ca … să</i> — «чтобы»: <i>… pentru ca operatorul 112 să anunțe cât mai repede serviciile competente.</i></li>
  <li><i>trebuie să</i> + 3-е лицо: <i>Pasagerii trebuie să vină la aeroport cu două ore înainte.</i></li>
</ul>

<h3 class="sub">3. Двойное отрицание</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>nimic</th><td>ничего: Nu știu <b>nimic</b>.</td></tr>
    <tr><th>nimeni</th><td>никто: <b>Nimeni</b> nu vine. Nu e <b>nimeni</b> acasă.</td></tr>
    <tr><th>niciodată</th><td>никогда: Nu mănânc <b>niciodată</b> carne.</td></tr>
    <tr><th>niciun / nicio</th><td>ни один, никакой: Nu am <b>nicio</b> idee. Nu are <b>niciun</b> rost.</td></tr>
    <tr><th>nici … nici</th><td>ни … ни: <b>Nici</b> înainte, <b>nici</b> după.</td></tr>
  </tbody>
</table>
<p>Как в русском, <i>nu</i> при глаголе остаётся: «никто <b>не</b> пришёл» — <i>nimeni <b>nu</b> a venit</i>.</p>

<h3 class="sub">4. Чей? — al cui, a cui, ai cui, ale cui</h3>
<p>Согласуется с предметом: <i><b>Al</b> cui este pașaportul acesta? — Al meu.</i> <i><b>A</b> cui e cartea?</i> <i><b>Ale</b> cui sunt cărțile?</i> <i><b>Ai</b> cui sunt studenții?</i></p>
`,

  words: [
    { group: 'Экстренные службы', items: [
      ['o urgență – două urgențe', 'срочный случай; serviciul de urgență — экстренная служба', 'Care este urgența?', 'Что случилось? (Что за срочность?)', 'T6602974'],
      ['o ambulanță – două ambulanțe', 'скорая помощь', 'Ai chemat deja o ambulanță?', 'Ты уже вызвал скорую?', 'T10746130'],
      ['o poliție', 'полиция', 'Cheamă poliția!', 'Вызови полицию!', 'T2536629'],
      ['un pompier – doi pompieri', 'пожарный', 'Vă rog să chemați pompierii.', 'Пожалуйста, вызовите пожарных.', 'T1657483'],
      ['un incendiu – două incendii', 'пожар', 'Ai auzit de incendiul de ieri?', 'Ты слышал о вчерашнем пожаре?', 'T4830962'],
      ['un accident – două accidente', 'авария, несчастный случай', 'Nu am văzut accidentul.', 'Я не видел аварию.', 'T6614199'],
      ['a suna (sun)', 'звонить', 'Sun la poliție.', 'Я звоню в полицию.', 'T10450568'],
      ['a chema (chem)', 'вызывать, звать', 'Ați chemat deja o ambulanță?', 'Вы уже вызвали скорую?', 'T10746128'],
      ['a anunța (anunț)', 'сообщать, объявлять'],
      ['a avea nevoie de', 'нуждаться в'],
      ['Vorbiți mai tare!', 'Говорите громче!'],
    ]},
    { group: 'Граница и аэропорт', items: [
      ['o frontieră – două frontiere', 'граница', 'A trecut frontiera.', 'Он пересёк границу.', 'T706147'],
      ['un pașaport – două pașapoarte', 'паспорт', 'Acesta este pașaportul meu.', 'Это мой паспорт.', 'T13683411'],
      ['un bagaj – două bagaje', 'багаж', 'Nu uitați bagajul!', 'Не забудьте багаж!', 'T3146867'],
      ['o valiză – două valize', 'чемодан', 'Care e valiza ta?', 'Который твой чемодан?', 'T12974842'],
      ['un aeroport – două aeroporturi', 'аэропорт', 'Unde este aeroportul?', 'Где аэропорт?', 'T1346283'],
      ['un bilet – două bilete', 'билет', 'Biletele, vă rog!', 'Билеты, пожалуйста!', 'T12786970'],
      ['un zbor – două zboruri', 'рейс, полёт', 'La ce ora este zborul?', 'Во сколько рейс?', 'T12009569'],
      ['a decola (decolez)', 'взлетать', 'Avionul decolează la 17:30.', 'Самолёт вылетает в 17:30.', 'T2433802'],
      ['a ateriza (aterizez)', 'приземляться', 'Elicopterul a aterizat.', 'Вертолёт приземлился.', 'T12884819'],
      ['a trece (trec)', 'проходить, пересекать', 'O să treacă.', 'Это пройдёт.', 'T8573960'],
      ['a declara (declar)', 'декларировать, заявлять'],
      ['un act – două acte', 'документ; actele — документы'],
      ['un concediu – două concedii', 'отпуск'],
      ['un rucsac – două rucsacuri', 'рюкзак'],
      ['a verifica (verific)', 'проверять'],
      ['a dura (durează)', 'длиться'],
    ]},
    { group: 'Парикмахерская', items: [
      ['un păr', 'волосы', 'Are părul scurt.', 'У неё короткие волосы.', 'T448266'],
      ['a se tunde (mă tund)', 'стричься', 'De ce nu te tunzi?', 'Почему ты не подстрижёшься?', 'T8389686'],
      ['o programare – două programări', 'запись (на приём)', 'Fă o programare.', 'Запишись на приём.', 'T8433834'],
      ['o tunsoare – două tunsori', 'стрижка'],
      ['a vopsi (vopsesc)', 'красить'],
      ['o barbă – două bărbi', 'борода'],
    ]},
    { group: 'Отрицания', items: [
      ['nimic', 'ничего', 'Nu știu nimic!', 'Я ничего не знаю!', 'T8640257'],
      ['nimeni', 'никто', 'Nimeni nu vine.', 'Никто не идёт.', 'T5123358'],
      ['niciodată', 'никогда', 'Nu mănânc niciodată carne.', 'Я никогда не ем мясо.', 'T6579794'],
      ['niciun, nicio', 'никакой, ни один', 'Nu am nicio idee.', 'Понятия не имею.', 'T5164114'],
      ['nici … nici', 'ни … ни', 'Rezultatul nu este nici bun nici rău.', 'Результат ни хороший, ни плохой.', 'T9387814'],
      ['al cui, a cui', 'чей, чья', 'Al cui este acest portofel?', 'Чей это кошелёк?', 'T11766720'],
      ['a rămâne (rămân)', 'оставаться', 'Vreau ca Tom să rămână.', 'Я хочу, чтобы Том остался.', 'T10356688'],
    ]},
  ],

  texts: [
    { title: 'Alo, serviciul de urgență 112? (Алло, служба 112?)', src: ['md2', 'урок 3.1, упр. 1'],
      task: 'Найди конъюнктив 3-го лица (să anunțe, să poată). Что нужно сообщить оператору?',
      paras: [
        ['Numărul unic 112 este stabilit pentru apelurile de urgență. Acesta e activ în toate statele membre ale Uniunii Europene. El funcționează în regim nonstop, poate fi format de la telefonul fix sau de la telefonul mobil. Apelul este gratuit.',
          'Единый номер 112 установлен для экстренных вызовов. Он действует во всех странах Евросоюза. Работает круглосуточно, набрать его можно со стационарного или мобильного телефона. Звонок бесплатный.'],
        ['Când sunăm la numărul 112? În situații de urgență. Dacă avem nevoie de ambulanță, de intervenția poliției sau a pompierilor.',
          'Когда звонить на 112? В экстренных ситуациях. Если нужна скорая, вмешательство полиции или пожарных.'],
        ['Când apelăm 112, trebuie să anunțăm următoarele: Ce urgență avem: descriem succint situația, pentru ca operatorul 112 să anunțe cât mai repede serviciile competente. Unde ne aflăm: indicăm adresa completă și, dacă e necesar, descriem cea mai rapidă cale de acces.',
          'Звоня на 112, нужно сообщить: какое у нас происшествие — кратко описываем ситуацию, чтобы оператор 112 как можно быстрее оповестил нужные службы; где мы находимся — называем полный адрес и, если нужно, описываем самый быстрый путь.'],
        ['Cum ne numim: spunem clar numele și prenumele, alte detalii solicitate de operator.',
          'Как нас зовут: чётко называем имя и фамилию и другие данные, которые просит оператор.'],
      ],
      notes: [
        ['un apel – două apeluri', 'звонок, вызов'],
        ['succint', 'кратко'],
        ['cât mai repede', 'как можно быстрее'],
      ],
    },
    { title: 'La frontieră (На границе)', src: ['md2', 'урок 3.2, упр. 1 и 8'],
      task: 'Что делают путешественники перед поездкой? Что должен сделать Виктор в аэропорту?',
      paras: [
        ['Ilie Munteanu și prietenii săi, Alexei și Radu, sunt în concediu. Au hotărât să organizeze o excursie prin câteva țări europene: România, Bulgaria, Serbia, Muntenegru și Albania. Vor călători cu automobilul lui Radu. E o mașină bună și Radu este șofer profesionist.',
          'Илие Мунтяну и его друзья Алексей и Раду в отпуске. Они решили устроить поездку по нескольким европейским странам: Румынии, Болгарии, Сербии, Черногории и Албании. Поедут на машине Раду. Машина хорошая, а Раду — профессиональный водитель.'],
        ['Excursia va dura în jur de o săptămână. Prietenii se pregătesc serios de călătorie: aranjează hainele în valize, iau obiecte de uz personal, puțină mâncare și apă în rucsacuri, verifică actele.',
          'Поездка продлится около недели. Друзья серьёзно готовятся: укладывают одежду в чемоданы, берут личные вещи, немного еды и воды в рюкзаки, проверяют документы.'],
        ['Victor Tataru pleacă la studii în Danemarca. Pentru a ajunge mai repede, a cumpărat un bilet la avion. Pasagerii trebuie să vină la aeroport cu două ore înainte de decolarea avionului. Victor trebuie să dea valiza la bagaje și să treacă controlul pașapoartelor.',
          'Виктор Татару уезжает учиться в Данию. Чтобы добраться быстрее, он купил билет на самолёт. Пассажиры должны приезжать в аэропорт за два часа до вылета. Виктору нужно сдать чемодан в багаж и пройти паспортный контроль.'],
      ],
      notes: [
        ['în jur de', 'около, примерно'],
        ['controlul pașapoartelor', 'паспортный контроль'],
      ],
    },
  ],

  dialogues: [
    { title: 'La punctul de trecere a frontierei', src: ['md2', 'урок 3.2, упр. 1'], lines: [
      ['Polițistul', 'Bună ziua! Prezentați pașapoartele, vă rog!', 'Добрый день! Предъявите паспорта, пожалуйста!'],
      ['Radu', 'Bună ziua! Iată pașapoartele!', 'Добрый день! Вот паспорта!'],
      ['Polițistul', 'Permisul de conducere și pașaportul tehnic al automobilului, vă rog!', 'Водительские права и техпаспорт автомобиля, пожалуйста!'],
      ['Radu', 'Luați actele. Eu sunt șoferul și proprietarul automobilului.', 'Возьмите документы. Я водитель и владелец машины.'],
      ['Polițistul', 'Unde mergeți?', 'Куда едете?'],
      ['Radu', 'Suntem în concediu și plecăm într-o excursie prin câteva țări balcanice.', 'Мы в отпуске и едем в путешествие по нескольким балканским странам.'],
      ['Vameșul', 'Bagajul la control! Aveți de declarat ceva?', 'Багаж на досмотр! Есть что декларировать?'],
      ['Radu', 'Nu, nu avem nimic de declarat.', 'Нет, нам нечего декларировать.'],
      ['Vameșul', 'Totul e în regulă. Drum bun!', 'Всё в порядке. Счастливого пути!'],
    ]},
    { title: 'Alo, 112?', src: ['md2', 'урок 3.1, упр. 5'], lines: [
      ['A', 'Alo, serviciul 112?', 'Алло, служба 112?'],
      ['Operatorul', 'Da, 112. Ce urgență aveți?', 'Да, 112. Что у вас случилось?'],
      ['A', 'Mă simt foarte rău, am febră și dureri acute în burtă.', 'Мне очень плохо, температура и острая боль в животе.'],
      ['Operatorul', 'Dictați adresa, vă rog!', 'Продиктуйте адрес, пожалуйста!'],
      ['A', 'Stradela Nufărului 5/2, scara 2, apartamentul 73.', 'Переулок Нуферулуй 5/2, подъезд 2, квартира 73.'],
      ['Operatorul', 'Numele, prenumele și vârsta dvs.', 'Ваши фамилия, имя и возраст.'],
      ['A', 'Peșterev Denis, 45 de ani.', 'Пештерев Денис, 45 лет.'],
      ['Operatorul', 'Informația a fost preluată și transmisă. Așteptați intervenția echipei!', 'Информация принята и передана. Ждите бригаду!'],
      ['A', 'Mulțumesc! Aștept.', 'Спасибо! Жду.'],
    ]},
    { title: 'La frizerie', src: ['md2', 'урок 3.3, упр. 1'], lines: [
      ['Maria', 'Bună ziua! Am făcut o programare la telefon pentru ora 10.00.', 'Добрый день! Я записывалась по телефону на 10:00.'],
      ['Administratorul', 'Da! Sunteți Maria și Dan Pușcașu? Maria, intrați în salonul pentru doamne, iar dvs., Dan, în salonul pentru bărbați. Sunteți așteptați.', 'Да! Вы Мария и Дан Пушкашу? Мария, проходите в женский зал, а вы, Дан, — в мужской. Вас ждут.'],
      ['Coafeza', 'Bună ziua! Luați loc în fotoliu. Ce doriți?', 'Добрый день! Садитесь в кресло. Что желаете?'],
      ['Maria', 'Vreau să-mi scurtați puțin părul și să-l aranjați.', 'Хочу, чтобы вы немного укоротили волосы и уложили их.'],
      ['Coafeza', 'Nu vopsim părul?', 'Красить не будем?'],
      ['Maria', 'Nu, îmi place culoarea lui naturală.', 'Нет, мне нравится их натуральный цвет.'],
      ['Frizerul', 'Bună ziua, Dan! Ce doriți?', 'Добрый день, Дан! Что желаете?'],
      ['Dan', 'Vreau o tunsoare modernă. Vă rog să-mi aranjați barba și mustața.', 'Хочу современную стрижку. Пожалуйста, подровняйте бороду и усы.'],
    ]},
  ],

  sets: [
    { id: 'subj', type: 'choice', title: 'să vină, să dea, să treacă…',
      help: 'Из учебника (md2, урок 3.2–3.3) и Tatoeba.',
      items: [
        { q: 'Pasagerii trebuie să ___ la aeroport cu două ore înainte de decolarea avionului.', opts: ['vină', 'vin', 'vine'], a: 'vină' },
        { q: 'Victor trebuie să ___ valiza la bagaje.', opts: ['dea', 'dă', 'da'], a: 'dea' },
        { q: 'Victor trebuie să ___ controlul pașapoartelor.', opts: ['treacă', 'trece', 'trec'], a: 'treacă' },
        { q: 'Pentru a arăta mai bine, un bărbat tânăr trebuie să ___ o barbă scurtă.', opts: ['aibă', 'are', 'aiba'], a: 'aibă' },
        { q: 'Vreau ca Tom să ___.', opts: ['rămână', 'rămâne', 'rămân'], a: 'rămână' },
        { q: 'Nu vrem ca el să ___.', opts: ['plece', 'pleacă', 'plec'], a: 'plece' },
        { q: 'Tom vrea să ___ pilot.', opts: ['fie', 'este', 'fi'], a: 'fie' },
        { q: 'Fata vrea să ___ adevărul.', opts: ['știe', 'știu', 'știa'], a: 'știe' },
        { q: 'Ea vrea să ___.', opts: ['vorbească', 'vorbește', 'vorbi'], a: 'vorbească' },
      ] },
    { id: 'neg', type: 'choice', opts: ['nimic', 'nimeni', 'niciodată', 'nicio', 'niciun'], title: 'nimic, nimeni, niciodată',
      help: 'Предложения — Tatoeba и учебник.',
      items: [
        { q: 'Nu știu ___ despre ea.', a: 'nimic' },
        { q: '___ nu a venit.', a: 'Nimeni' },
        { q: 'Nu-l voi ierta ___.', a: 'niciodată' },
        { q: 'Nu e ___ problemă.', a: 'nicio' },
        { q: 'Nu are ___ rost.', a: 'niciun' },
        { q: 'Nu este ___ în bibliotecă.', a: 'nimeni' },
        { q: 'Nu, nu avem ___ de declarat.', a: 'nimic' },
        { q: 'El nu a plâns ___.', a: 'niciodată' },
      ] },
    { id: 'cui', type: 'choice', opts: ['Al', 'A', 'Ai', 'Ale'], title: 'Al cui? A cui?',
      help: 'Из учебника (md2, урок 3.2, упр. 5) и Tatoeba.',
      items: [
        { q: '___ cui este pașaportul acesta?', a: 'Al' },
        { q: '___ cui e cartea?', a: 'A' },
        { q: '___ cui sunt cărțile?', a: 'Ale' },
        { q: '___ cui sunt studenții?', a: 'Ai' },
        { q: '___ cui este valiza aceasta?', a: 'A' },
        { q: '___ cui sunt actele acestea?', a: 'Ale' },
        { q: '___ cui sunt dolarii aceștia?', a: 'Ai' },
      ] },
    { id: 'al', type: 'choice', opts: ['a', 'al', 'ai', 'ale'], title: 'a, al, ai, ale',
      help: 'Из учебника (md2, урок 3.2, упр. 6).',
      items: [
        { q: 'Această geantă este ___ fratelui meu.', a: 'a' },
        { q: 'Contractul este ___ acestei agenții.', a: 'al' },
        { q: 'Biletele sunt ___ călătorilor.', a: 'ale' },
        { q: 'Banii sunt ___ tatălui meu.', a: 'ai' },
        { q: 'Aceste haine sunt ___ Danielei.', a: 'ale' },
      ] },
    { id: 'refl', type: 'choice', title: 'a duce или a se duce?',
      help: 'Из учебника (md2, урок 3.3, упр. 6).',
      items: [
        { q: '___ la serviciu?', opts: ['Te duci', 'Duci'], a: 'Te duci' },
        { q: 'Ce ___ în rucsac?', opts: ['duci', 'te duci'], a: 'duci' },
        { q: 'Azi ___ cu un specialist în medicină.', opts: ['mă consult', 'consult'], a: 'mă consult' },
        { q: 'Pasagerul ___ pe geam.', opts: ['se uită', 'uită'], a: 'se uită' },
        { q: '___ repede cifrele.', opts: ['Uit', 'Mă uit'], a: 'Uit' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (аэропорт)',
      help: 'Утверждения из учебника (md2, урок 3.2, упр. 9).',
      items: [
        { q: 'Avionul este cel mai rapid mijloc de deplasare. — ___', a: 'adevărat' },
        { q: 'Bagajul de cală este luat în salonul avionului. — ___', a: 'fals' },
        { q: 'Pasagerii pot veni cu jumătate de oră înainte de decolarea avionului. — ___', a: 'fals' },
        { q: 'Pasagerii nu sunt întrebați unde pleacă. — ___', a: 'fals' },
      ] },
  ],

  sentences: [
    ['Вызови полицию!', 'Cheamă poliția!'],
    ['Ты уже вызвал скорую?', 'Ai chemat deja o ambulanță?'],
    ['Пожалуйста, вызовите пожарных.', 'Vă rog să chemați pompierii.'],
    ['Это не срочно.', 'Nu e o urgență.'],
    ['Это мой паспорт.', 'Acesta este pașaportul meu.'],
    ['Не забудьте багаж!', 'Nu uitați bagajul!'],
    ['Билеты, пожалуйста!', 'Biletele, vă rog!'],
    ['Где аэропорт?', 'Unde este aeroportul?'],
    ['Во сколько рейс?', 'La ce ora este zborul?'],
    ['Запишись на приём.', 'Fă o programare.'],
    ['Я хочу, чтобы Том остался.', 'Vreau ca Tom să rămână.'],
    ['Мы не хотим, чтобы он уходил.', 'Nu vrem ca el să plece.'],
    ['Куда он хочет пойти?', 'Unde vrea să meargă?'],
    ['Должно быть, это ошибка.', 'Trebuie să fie o greșeală.'],
    ['Я ничего не знаю!', 'Nu știu nimic!'],
    ['Мне нечего сказать.', 'Nu am nimic de spus.'],
    ['Никто не пришёл.', 'Nimeni nu a venit.'],
    ['Дома никого не было.', 'Nu era nimeni acasă.'],
    ['Я никогда не ем мясо.', 'Nu mănânc niciodată carne.'],
    ['Понятия не имею.', 'Nu am nicio idee.'],
    ['Чей это кошелёк?', 'Al cui este acest portofel?'],
  ],
});
