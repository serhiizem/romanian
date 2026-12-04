/* Урок 4 · по учебникам: ov1 U5 «Orașul» (артикль, прилагательные, tot/toți), md1 4.1–4.2 (прилагательные с 4 формами). */
COURSE.lesson({
  id: 'L04',
  num: 4,
  title: 'Определённый артикль. Прилагательные',
  intro: 'В румынском определённый артикль <b>приклеивается к концу слова</b>: <i>un oraș</i> — какой-то город, <i>orașul</i> — (этот) город. Прилагательное стоит <b>после</b> существительного и согласуется с ним в роде и числе: <i>un oraș mare, o stradă îngustă, străzi înguste</i>. Тема — город и транспорт.',

  grammar: `
<h3 class="sub">1. Определённый артикль — окончание</h3>
<table class="rule small">
  <thead><tr><th></th><th>без артикля</th><th>с артиклем</th><th>правило</th></tr></thead>
  <tbody>
    <tr><th>м./ср. ед.</th><td>un student, un muzeu, un munte</td><td>student<b>ul</b>, muzeu<b>l</b>, munte<b>le</b></td><td>-ul; после -u просто -l; после -e → -le</td></tr>
    <tr><th>ж. ед.</th><td>o mașină, o universitate, o cafea</td><td>mașin<b>a</b>, universitate<b>a</b>, cafea<b>ua</b></td><td>-ă → -a; -e → -ea; -ea → -eaua</td></tr>
    <tr><th>м. мн.</th><td>niște studenți, niște munți</td><td>studenți<b>i</b>, munți<b>i</b></td><td>+ -i (пишется -ii)</td></tr>
    <tr><th>ж. и ср. мн.</th><td>niște mașini, niște muzee</td><td>mașini<b>le</b>, muzee<b>le</b></td><td>+ -le</td></tr>
  </tbody>
</table>
<p class="cmp">Из учебника: <i>În clasă este un student. Studentul este din Franța.</i> — сначала «какой-то» (un), потом «тот самый» (-ul). <i>Pe stradă este o mașină. Mașina este roșie.</i></p>
<p><b>Когда артикль нужен:</b> у подлежащего (<i>Taxiul este ocupat.</i>), у слова с определением (<i>Merg la Facultatea de Litere</i>, но <i>Merg la facultate</i>), после <i>cu</i> (<i>Merg în centru cu taxiul.</i>), после <i>tot/toată/toți/toate</i>.<br>
<b>Когда не нужен:</b> после большинства предлогов без определения (<i>Mașina este în garaj. Pe scaun nu este nimeni.</i>), после <i>fiecare, câți/câte, mulți/multe</i> и чисел (<i>Fiecare stradă are un nume. Câte cărți sunt pe masă?</i>).</p>

<h3 class="sub">2. Прилагательные</h3>
<table class="rule small">
  <thead><tr><th>форм</th><th>м. ед.</th><th>ж. ед.</th><th>м. мн.</th><th>ж./ср. мн.</th></tr></thead>
  <tbody>
    <tr><th>4</th><td>bun</td><td>bun<b>ă</b></td><td>bun<b>i</b></td><td>bun<b>e</b></td></tr>
    <tr><th>4</th><td>frumos</td><td>frum<b>oa</b>să</td><td>frumoși</td><td>frumoase</td></tr>
    <tr><th>4</th><td>tânăr</td><td>tânără</td><td>t<b>i</b>neri</td><td>tinere</td></tr>
    <tr><th>4</th><td>înalt, cald</td><td>înaltă, caldă</td><td>înal<b>ți</b>, cal<b>zi</b></td><td>înalte, calde</td></tr>
    <tr><th>3</th><td>mic, lung</td><td>mică, lungă</td><td colspan="2">mici, lungi</td></tr>
    <tr><th>3</th><td>nou, roșu</td><td>nouă, roșie</td><td colspan="2">noi, roșii</td></tr>
    <tr><th>2</th><td colspan="2">mare, rece</td><td colspan="2">mari, reci</td></tr>
    <tr><th>2</th><td>vechi</td><td>veche</td><td colspan="2">vechi</td></tr>
    <tr><th>1</th><td colspan="4">mov, gri, roz, maro, bej — не изменяются</td></tr>
  </tbody>
</table>
<p>Средний род: в ед. ч. как мужской, во мн. ч. как женский: <i>un oraș vechi — niște orașe vechi; un bloc nou — niște blocuri noi</i>.</p>
<p>Чередования при изменении: o → oa (<i>frumos → frumoasă</i>), e → ea (<i>negru → neagră</i>), t → ț, d → z, s → ș, st → șt (<i>albastru → albaștri</i>).</p>

<h3 class="sub">3. tot, toată, toți, toate — весь, все</h3>
<p>Стоят перед существительным <b>с артиклем</b>: <i>tot ceaiul</i> (весь чай), <i>toată lumea</i> (все люди), <i>toți studenții</i>, <i>toate străzile</i>. Похоже: <i>mulți / multe</i> — много (без артикля): <i>mulți oameni, multe magazine</i>.</p>
`,

  words: [
    { group: 'В городе', items: [
      ['o stradă – două străzi', 'улица', 'El a traversat strada.', 'Он перешёл улицу.', 'T2433822'],
      ['un bulevard – două bulevarde', 'проспект, бульвар', 'Mă plimbam pe bulevard.', 'Я гулял по бульвару.', 'T1153169'],
      ['o clădire – două clădiri', 'здание', 'Acea clădire este școala noastră.', 'То здание — наша школа.', 'T2704962'],
      ['un centru – două centre', 'центр', 'Unde este centrul orașului?', 'Где центр города?', 'T4118001'],
      ['un cartier – două cartiere', 'район (города)'],
      ['un magazin – două magazine', 'магазин', 'Magazinul este închis duminica.', 'Магазин не работает в воскресенье.', 'T2708414'],
      ['o bancă – două bănci', 'банк; скамейка', 'Unde este banca?', 'Где банк?', 'T1089733'],
      ['o poștă – două poște', 'почта', 'Poșta este vizavi de bancă.', 'Почта напротив банка.', 'T14090357'],
      ['o farmacie – două farmacii', 'аптека'],
      ['un spital – două spitale', 'больница', 'Acum e în spital.', 'Она сейчас в больнице.', 'T1185180'],
      ['un muzeu – două muzee', 'музей', 'Ei sunt în muzeu.', 'Они в музее.', 'T10306750'],
      ['un teatru – două teatre', 'театр', 'Plec de la teatru.', 'Я ухожу из театра.', 'T10000052'],
      ['un parc – două parcuri', 'парк', 'Vezi oameni în parc?', 'Ты видишь людей в парке?', 'T7058639'],
      ['o cafenea – două cafenele', 'кафе, кофейня', 'Această cafenea este liniștită.', 'Это кафе уютное.', 'T5868920'],
      ['un restaurant – două restaurante', 'ресторан', 'Unde este restaurantul?', 'Где ресторан?', 'T2706005'],
      ['un hotel – două hoteluri', 'гостиница', 'Stau la acest hotel.', 'Я остановился в этом отеле.', 'T1163906'],
      ['o școală – două școli', 'школа', 'Nu sunt la școală.', 'Я не в школе.', 'T3451674'],
      ['o universitate – două universități', 'университет', 'Studiez la universitate.', 'Я учусь в университете.', 'T3049847'],
      ['o piață – două piețe', 'рынок; площадь', 'Tom merge la piață.', 'Том идёт на рынок.', 'T11915489'],
      ['o plajă – două plaje', 'пляж', 'Încotro e plaja?', 'В какую сторону пляж?', 'T6561576'],
      ['o stație – două stații', 'остановка, станция', 'Unde este stația de autobuz?', 'Где автобусная остановка?', 'T12292167'],
    ]},
    { group: 'Транспорт', items: [
      ['un autobuz – două autobuze', 'автобус', 'Merg la școală cu autobuzul.', 'Я езжу в школу на автобусе.', 'T6065162'],
      ['un tramvai – două tramvaie', 'трамвай', 'Nu există tramvaie în orașul nostru.', 'В нашем городе нет трамваев.', 'T8961105'],
      ['un metrou – două metrouri', 'метро', 'Merg cu metroul la școală.', 'Я езжу в школу на метро.', 'T10183155'],
      ['un tren – două trenuri', 'поезд', 'Aștept trenul.', 'Я жду поезда.', 'T2705562'],
      ['un avion – două avioane', 'самолёт', 'Văd un avion.', 'Я вижу самолёт.', 'T9080091'],
      ['o mașină – două mașini', 'машина, автомобиль', 'Mașina este galbenă.', 'Машина жёлтая.', 'T4229285'],
      ['un taxi – două taxiuri', 'такси', 'El este un șofer de taxi.', 'Он таксист.', 'T4938224'],
      ['o bicicletă – două biciclete', 'велосипед', 'Aveți o bicicletă?', 'У вас есть велосипед?', 'T1160422'],
      ['cu (autobuzul, trenul)', 'на (автобусе, поезде) — с артиклем', 'A venit cu trenul.', 'Он приехал поездом.', 'T12216987'],
    ]},
    { group: 'Какой? Прилагательные', items: [
      ['bun, bună', 'хороший', 'Noroc bun!', 'Удачи!', 'T3609903'],
      ['mare, mare', 'большой (мн. mari)', 'Ce oraș mare!', 'Какой большой город!', 'T4974897'],
      ['mic, mică', 'маленький (мн. mici)', 'Camera lui Tom este foarte mică.', 'Комната Тома очень маленькая.', 'T11521866'],
      ['nou, nouă', 'новый (мн. noi)'],
      ['vechi, veche', 'старый (о вещах; мн. vechi)', 'Primăria este foarte veche.', 'Ратуша очень старая.', 'T8773567'],
      ['tânăr, tânără', 'молодой (мн. tineri, tinere)', 'Ea este bogată, tânără și frumoasă.', 'Она богата, молода и красива.', 'T10535250'],
      ['frumos, frumoasă', 'красивый', 'Ce casă mare ai!', 'Какой у тебя большой дом!', 'T2705215'],
      ['înalt, înaltă', 'высокий (мн. înalți, înalte)', 'Sunt la fel de înalt ca el.', 'Я такой же высокий, как он.', 'T2705294'],
      ['lung, lungă', 'длинный (мн. lungi)', 'El are părul lung.', 'У него длинные волосы.', 'T2705558'],
      ['îngust, îngustă', 'узкий (мн. înguști, înguste)', 'E îngust.', 'Он узкий.', 'T11978154'],
      ['cald, caldă', 'тёплый (мн. calzi, calde)', 'Iarna asta este caldă.', 'Эта зима тёплая.', 'T7749216'],
      ['rece, rece', 'холодный (мн. reci)', 'Apa este rece.', 'Вода холодная.', 'T3772575'],
      ['curat, curată', 'чистый', 'E baia curată?', 'Ванная чистая?', 'T5156658'],
      ['aglomerat, aglomerată', 'многолюдный, переполненный', 'Trenul era aglomerat.', 'Поезд был переполнен.', 'T4948807'],
      ['ieftin, ieftină', 'дешёвый', 'E ieftin, nu-i așa?', 'Дёшево, правда?', 'T670698'],
      ['scump, scumpă', 'дорогой', 'E prea scump!', 'Слишком дорого!', 'T2536630'],
      ['interesant, interesantă', 'интересный', 'Acesta este un nume interesant.', 'Это интересное имя.', 'T9860173'],
    ]},
    { group: 'Где? Сколько?', items: [
      ['a locui (locuiesc)', 'жить, проживать', 'Locuiesc în oraș.', 'Я живу в городе.', 'T5191436'],
      ['a merge (merg)', 'идти, ехать', 'Mergi pe jos?', 'Вы пешком пойдёте?', 'T12161042'],
      ['departe (de)', 'далеко (от)', 'E departe?', 'Это далеко?', 'T8573974'],
      ['aproape (de)', 'близко (от); почти', 'Aproape am ajuns.', 'Я почти пришёл.', 'T11985990'],
      ['lângă', 'рядом с, возле', 'Lângă casa mea există o biserică.', 'Возле моего дома есть церковь.', 'T2705573'],
      ['acolo', 'там, туда', 'El nu mai locuiește acolo.', 'Он там больше не живёт.', 'T2708225'],
      ['fiecare', 'каждый', 'Acest tren oprește în fiecare stație.', 'Этот поезд останавливается на каждой станции.', 'T862434'],
      ['tot, toată, toți, toate', 'весь, вся, все', 'Toată lumea râde.', 'Все смеются.', 'T4832020'],
      ['mult, multă, mulți, multe', 'много', 'Am muncit mult azi.', 'Сегодня я много работал.', 'T4175839'],
      ['puțin, puțină, puțini, puține', 'мало; немного', 'Sunt puțin obosit.', 'Я немного устал.', 'T12047710'],
    ]},
  ],

  texts: [
    { title: 'La sat sau la oraș? (В деревне или в городе?)', src: ['ov1', 'U5, упр. 2'],
      task: 'Прочитай и ответь: откуда Катерина и откуда Александр? Где, по их словам, жить лучше?',
      paras: [
        ['Katerina și Alexander sunt doi studenți străini, acum colegi de grupă la Facultatea de Medicină. Astăzi au cursuri dimineață de la ora 8:00 până la ora 12:00. În pauză, ei merg la cafeneaua din campusul universitar.',
          'Катерина и Александр — двое иностранных студентов, теперь одногруппники на медицинском факультете. Сегодня у них занятия утром с 8:00 до 12:00. На перерыве они идут в кафе в университетском кампусе.'],
        ['— Katerina, de unde ești? — Sunt din Grecia. Locuiesc cu părinții și bunicii într-un sat mic. — Aaaa, ce frumos, ești de la țară!',
          '— Катерина, откуда ты? — Я из Греции. Живу с родителями и бабушкой с дедушкой в маленькой деревне. — А-а, как здорово, ты из деревни!'],
        ['— Da, sunt dintr-un sat de munte cu drumuri înguste, cu case tradiționale și cochete cu grădini pline de flori, cu oameni simpli și fericiți. — Interesant! Cred că sunt peisaje minunate acolo.',
          '— Да, я из горной деревни с узкими дорогами, с традиционными уютными домами с садами, полными цветов, с простыми и счастливыми людьми. — Интересно! Думаю, там чудесные пейзажи.'],
        ['— Da, sunt. De la fereastră eu văd munții înalți cu păduri de brad și, uneori, chiar animale sălbatice. Lângă casă este un râu cu apă limpede și rece. Dar tu? De unde ești?',
          '— Да. Из окна я вижу высокие горы с еловыми лесами, а иногда даже диких животных. Возле дома — река с прозрачной и холодной водой. А ты? Откуда ты?'],
        ['— Eu sunt din Franța, dintr-un oraș mare și aglomerat cu multe blocuri și clădiri înalte, cu parcuri puține și mici. Locuiesc cu mama și cu tata într-un bloc de 10 etaje. În oraș, sunt multe mașini, taxiuri, autobuze și tramvaie. Oamenii sunt mereu grăbiți și ocupați. Nu cred că este bine la oraș. Viața la țară este mai frumoasă și mai fericită.',
          '— Я из Франции, из большого и многолюдного города с множеством многоэтажек и высоких зданий, с немногими маленькими парками. Я живу с мамой и папой в десятиэтажном доме. В городе много машин, такси, автобусов и трамваев. Люди всегда спешат и заняты. Не думаю, что в городе хорошо. Жизнь в деревне красивее и счастливее.'],
      ],
      notes: [
        ['de la țară', 'из деревни (la țară — в деревне, за городом)'],
        ['un bloc de 10 etaje', 'десятиэтажный многоквартирный дом'],
        ['mai frumoasă', 'красивее (mai — «более»)'],
      ],
    },
    { title: 'Constanța, orașul de la Marea Neagră', src: ['ov1', 'U5, упр. 14'],
      task: 'Найди все прилагательные и определи их род и число.',
      paras: [
        ['Orașul Constanța este mare, frumos, modern și curat, cu multe cartiere vechi și noi, cu oameni tineri, dinamici și amabili. În fiecare cartier sunt școli, magazine, farmacii, cofetării, case și blocuri. Blocurile sunt înalte sau scunde, cu patru, opt sau zece etaje și cu apartamente confortabile. Multe apartamente au flori la balcoane.',
          'Город Констанца большой, красивый, современный и чистый, с множеством старых и новых районов, с молодыми, энергичными и приветливыми людьми. В каждом районе есть школы, магазины, аптеки, кондитерские, дома и многоэтажки. Многоэтажки высокие или низкие, в четыре, восемь или десять этажей, с удобными квартирами. У многих квартир цветы на балконах.'],
        ['Aproape de centru este un spital mare cu multe etaje și diverse cabinete medicale. În centru sunt două muzee, un mall, un parc și două teatre. Spre sud este orașul vechi cu străzi înguste, curate și fermecătoare. Tot acolo sunt Piața Ovidiu cu Muzeul de Istorie, Cazinoul, Acvariul și portul. Departe, pe mare putem vedea mereu multe vapoare mari și mici.',
          'Недалеко от центра — большая многоэтажная больница с разными кабинетами. В центре два музея, торговый центр, парк и два театра. К югу — старый город с узкими, чистыми и очаровательными улицами. Там же площадь Овидия с Историческим музеем, Казино, Аквариум и порт. Вдали в море всегда видно много больших и маленьких кораблей.'],
        ['Spre nord, sunt Universitatea „Ovidius”, lacul Siutghiol și Stațiunea Mamaia, foarte cunoscută de turiștii români și străini. Aici sunt multe hoteluri elegante, magazine scumpe și restaurante cochete, cluburi celebre. Plaja este largă, cu nisip fin, șezlonguri și umbrele de soare. Vara, aici vine foarte multă lume și este foarte aglomerat.',
          'К северу — университет «Овидиус», озеро Сютгьол и курорт Мамая, хорошо известный румынским и иностранным туристам. Здесь много элегантных отелей, дорогих магазинов, уютных ресторанов, знаменитых клубов. Пляж широкий, с мелким песком, шезлонгами и зонтиками от солнца. Летом сюда приезжает очень много людей, и здесь очень многолюдно.'],
      ],
      notes: [
        ['scund, scundă', 'низкий'],
        ['fermecător, fermecătoare', 'очаровательный'],
        ['un vapor – două vapoare', 'корабль, пароход'],
        ['o stațiune', 'курорт'],
      ],
    },
  ],

  dialogues: [
    { title: 'În taxi', src: ['ov1', 'U5, упр. 6 a'], lines: [
      ['Clientul', 'Bună ziua! La Hotelul Malibu, vă rog!', 'Добрый день! К отелю «Малибу», пожалуйста!'],
      ['Șoferul', 'Bună ziua! Desigur, urcați!', 'Добрый день! Конечно, садитесь!'],
      ['Șoferul', 'Aici este Hotelul Malibu. 18 lei, vă rog!', 'Вот отель «Малибу». 18 леев, пожалуйста!'],
      ['Clientul', 'Sigur. Poftiți 20 de lei, păstrați restul!', 'Конечно. Вот 20 леев, сдачи не надо!'],
      ['Șoferul', 'Mulțumesc frumos!', 'Большое спасибо!'],
      ['Clientul', 'Mulțumesc și eu. O zi bună!', 'И вам спасибо. Хорошего дня!'],
    ]},
    { title: 'La hotel', src: ['ov1', 'U5, упр. 6 b'], lines: [
      ['Clientul', 'Bună ziua!', 'Добрый день!'],
      ['Recepționera', 'Bună ziua! Bine ați venit! Spuneți, vă rog!', 'Добрый день! Добро пожаловать! Слушаю вас!'],
      ['Clientul', 'Am o rezervare pentru două nopți, o cameră dublă.', 'У меня бронь на две ночи, двухместный номер.'],
      ['Recepționera', 'Verific imediat. Numele, vă rog!', 'Сейчас проверю. Ваше имя, пожалуйста!'],
      ['Clientul', 'Mircea Popescu.', 'Мирча Попеску.'],
      ['Recepționera', 'Pașaportul sau cartea de identitate, vă rog!', 'Паспорт или удостоверение личности, пожалуйста!'],
      ['Clientul', 'Desigur. Poftiți!', 'Конечно. Пожалуйста!'],
      ['Recepționera', 'Gata, am găsit. Totul este în regulă. Camera dumneavoastră este la etajul trei.', 'Готово, нашла. Всё в порядке. Ваш номер на третьем этаже.'],
    ]},
    { title: 'Unde mergem azi?', src: ['ov1', 'U5, упр. 7'], lines: [
      ['Hamza', 'Unde mergem azi? La mall la KFC sau la restaurant în centru?', 'Куда пойдём сегодня? В торговый центр в KFC или в ресторан в центре?'],
      ['Nabil', 'Hai la restaurant! Restaurantul Ca la mama acasă nu este departe și mâncarea este bună.', 'Пошли в ресторан! Ресторан «Как у мамы дома» недалеко, и еда хорошая.'],
      ['Hamza', 'Ai dreptate, la mall este mereu aglomerat.', 'Ты прав, в торговом центре всегда полно народу.'],
      ['Nabil', 'În plus, după masă, putem face o plimbare scurtă în centru.', 'К тому же после еды можем немного погулять по центру.'],
      ['Hamza', 'Uite autobuzul! Hai să urcăm!', 'Вон автобус! Давай садиться!'],
    ]},
    { title: 'La muzeu', src: ['ov1', 'U5, упр. 6 d'], lines: [
      ['Turistul', 'Bună ziua! Cât costă un bilet de intrare?', 'Добрый день! Сколько стоит входной билет?'],
      ['Casiera', 'Bună ziua! 20 de lei pentru adulți și 5 lei pentru copii.', 'Добрый день! 20 леев для взрослых и 5 леев для детей.'],
      ['Turistul', 'Două bilete de adulți și două pentru copii, vă rog!', 'Два взрослых и два детских, пожалуйста!'],
      ['Casiera', 'Poftiți! În total 50 de lei.', 'Пожалуйста! Всего 50 леев.'],
    ]},
  ],

  sets: [
    { id: 'art', type: 'choice', title: 'Поставь определённый артикль',
      help: 'Слова из учебника (ov1, U5, упр. 8). м./ср. -ul (-l, -le), ж. -a (-ua), мн. -i / -le.',
      items: [
        { q: 'casă → ___', opts: ['casa', 'casul', 'casăle'], a: 'casa' },
        { q: 'oraș → ___', opts: ['orașul', 'orașa', 'orașle'], a: 'orașul' },
        { q: 'muzeu → ___', opts: ['muzeul', 'muzeuul', 'muzeua'], a: 'muzeul' },
        { q: 'universitate → ___', opts: ['universitatea', 'universitatele', 'universitata'], a: 'universitatea' },
        { q: 'farmacie → ___', opts: ['farmacia', 'farmaciea', 'farmaciul'], a: 'farmacia' },
        { q: 'cafea → ___', opts: ['cafeaua', 'cafeala', 'cafea'], a: 'cafeaua' },
        { q: 'munte → ___', opts: ['muntele', 'munteul', 'muntea'], a: 'muntele' },
        { q: 'taxiuri → ___', opts: ['taxiurile', 'taxiurii', 'taxiurla'], a: 'taxiurile' },
        { q: 'munți → ___', opts: ['munții', 'munțile', 'munțul'], a: 'munții' },
        { q: 'cărți → ___', opts: ['cărțile', 'cărții', 'cărțila'], a: 'cărțile' },
        { q: 'copii → ___', opts: ['copiii', 'copiile', 'copiul'], a: 'copiii' },
        { q: 'mese → ___', opts: ['mesele', 'mesei', 'mesa'], a: 'mesele' },
      ] },
    { id: 'unul', type: 'choice', title: 'Сначала un/o, потом артикль',
      help: 'Пары из учебника (ov1, U5, примеры к артиклю): «În clasă este un student. Studentul este din Franța.»',
      items: [
        { q: 'Acolo este un munte. ___ este înalt.', opts: ['Muntele', 'Un munte', 'Munte'], a: 'Muntele' },
        { q: 'Pe stradă este o mașină. ___ este roșie.', opts: ['Mașina', 'O mașină', 'Mașină'], a: 'Mașina' },
        { q: 'În oraș este o universitate. ___ este mare.', opts: ['Universitatea', 'O universitate', 'Universitate'], a: 'Universitatea' },
        { q: 'Mihai bea o cafea. ___ este turcească.', opts: ['Cafeaua', 'Cafea', 'O cafea'], a: 'Cafeaua' },
        { q: 'Acolo sunt niște munți. ___ sunt înalți.', opts: ['Munții', 'Munți', 'Munțile'], a: 'Munții' },
        { q: 'La Paris sunt niște muzee. ___ sunt interesante.', opts: ['Muzeele', 'Muzeii', 'Muzee'], a: 'Muzeele' },
      ] },
    { id: 'when', type: 'choice', title: 'С артиклем или без?',
      help: 'Из учебника (ov1, U5, упр. 9): выбери правильный вариант.',
      items: [
        { q: 'Pe ___ sunt multe cărți și caiete.', opts: ['masă', 'masa'], a: 'masă', note: 'После предлога без определения — без артикля.' },
        { q: 'Merg la curs cu ___, cinci stații.', opts: ['autobuzul', 'autobuz'], a: 'autobuzul', note: 'После cu — с артиклем.' },
        { q: '___ sunt frumoase, au multe flori la ferestre.', opts: ['Casele', 'Case'], a: 'Casele' },
        { q: 'Câți ___ sunt pe stradă?', opts: ['oameni', 'oamenii'], a: 'oameni', note: 'После câți/câte — без артикля.' },
        { q: 'Toate ___ sunt înalte.', opts: ['blocurile', 'blocuri'], a: 'blocurile', note: 'После toate — с артиклем.' },
        { q: 'Merg la ___ din centru cu taxiul.', opts: ['spitalul', 'spital'], a: 'spitalul', note: 'Есть определение (din centru) — с артиклем.' },
        { q: 'Locuiesc la ___ împreună cu familia mea.', opts: ['bloc', 'blocul'], a: 'bloc' },
      ] },
    { id: 'tot', type: 'choice', opts: ['tot', 'toată', 'toți', 'toate'], title: 'tot / toată / toți / toate',
      help: 'Из учебника (ov1, U5, упр. 10). Смотри на род и число слова с артиклем.',
      items: [
        { q: 'La oraș ___ străzile sunt aglomerate.', a: 'toate' },
        { q: 'La curs nu sunt ___ studenții.', a: 'toți' },
        { q: '___ fetele sunt la mall.', a: 'Toate' },
        { q: 'Sunt la Constanța ___ luna.', a: 'toată' },
        { q: 'Locuiesc la casă cu ___ familia.', a: 'toată' },
        { q: 'Învăț limba română ___ anul.', a: 'tot' },
        { q: '___ cărțile sunt pe masă.', a: 'Toate' },
      ] },
    { id: 'adj', type: 'choice', title: 'Форма прилагательного',
      help: 'Из учебников (ov1, U5, упр. 19; md1, урок 4.2, упр. 6).',
      items: [
        { q: 'o cameră (curat) → o cameră ___', opts: ['curată', 'curat', 'curate'], a: 'curată' },
        { q: 'două caiete (nou) → două caiete ___', opts: ['noi', 'nouă', 'noue'], a: 'noi' },
        { q: 'câțiva prieteni (bun) → câțiva prieteni ___', opts: ['buni', 'bune', 'bun'], a: 'buni' },
        { q: 'pantofi (negru) → pantofi ___', opts: ['negri', 'negre', 'negrii'], a: 'negri' },
        { q: 'două mașini (frumos) → două mașini ___', opts: ['frumoase', 'frumoși', 'frumosă'], a: 'frumoase' },
        { q: 'cărți (interesant) → cărți ___', opts: ['interesante', 'interesanți', 'interesantă'], a: 'interesante' },
        { q: 'În apartament avem două băi (spațios) → două băi ___', opts: ['spațioase', 'spațioși', 'spațioasă'], a: 'spațioase' },
        { q: 'În dormitor este un covor (tradițional) → un covor ___', opts: ['tradițional', 'tradițională', 'tradiționali'], a: 'tradițional' },
        { q: 'O măsuță (elegant) de cafea → o măsuță ___', opts: ['elegantă', 'elegant', 'elegante'], a: 'elegantă' },
        { q: 'munții (înalt) → munții ___', opts: ['înalți', 'înalte', 'înalții'], a: 'înalți' },
      ] },
    { id: 'pl', type: 'choice', title: 'Во множественное число',
      help: 'Из учебника (ov1, U5, упр. 20). Образец: În oraș este un bloc nou. → În orașe sunt niște blocuri noi.',
      items: [
        { q: 'o mașină roșie → niște mașini ___', opts: ['roșii', 'roșie', 'roși'], a: 'roșii' },
        { q: 'un câine alb → niște câini ___', opts: ['albi', 'albe', 'alb'], a: 'albi' },
        { q: 'o floare galbenă → niște flori ___', opts: ['galbene', 'galbeni', 'galbenă'], a: 'galbene' },
        { q: 'un copac înalt → niște copaci ___', opts: ['înalți', 'înalte', 'înalt'], a: 'înalți' },
        { q: 'o profesoară tânără → niște profesoare ___', opts: ['tinere', 'tânăre', 'tineri'], a: 'tinere' },
        { q: 'un oraș vechi → niște orașe ___', opts: ['vechi', 'veche', 'vechie'], a: 'vechi' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (Констанца)',
      help: 'Утверждения из учебника (ov1, U5, упр. 14) к тексту «Constanța, orașul de la Marea Neagră».',
      items: [
        { q: 'Constanța este un oraș lângă Marea Neagră. — ___', a: 'adevărat' },
        { q: 'În Constanța nu sunt cartiere noi. — ___', a: 'fals' },
        { q: 'În Constanța sunt blocuri numai cu zece etaje. — ___', a: 'fals' },
        { q: 'Puține apartamente din Constanța au flori la balcoane. — ___', a: 'fals' },
        { q: 'Orașul vechi este la sud, aproape de mare. — ___', a: 'adevărat' },
        { q: 'Mulți turiști vin vara în Stațiunea Mamaia. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения из учебника (ov1, U5) и Tatoeba.',
      items: [
        { words: ['Merg', 'în centru', 'cu', 'taxiul.'], a: 'Merg în centru cu taxiul.' },
        { words: ['Toți', 'studenții', 'sunt', 'la curs.'], a: 'Toți studenții sunt la curs.' },
        { words: ['Fiecare', 'stradă', 'are', 'un nume.'], a: 'Fiecare stradă are un nume.' },
        { words: ['Unde', 'este', 'stația', 'de autobuz?'], a: 'Unde este stația de autobuz?' },
        { words: ['Am', 'doi', 'frați', 'și', 'două', 'surori.'], a: 'Am doi frați și două surori.' },
      ] },
  ],

  sentences: [
    ['Где банк?', 'Unde este banca?'],
    ['Где ресторан?', 'Unde este restaurantul?'],
    ['Где центр города?', 'Unde este centrul orașului?'],
    ['Где автобусная остановка?', 'Unde este stația de autobuz?'],
    ['Почта напротив банка.', 'Poșta este vizavi de bancă.'],
    ['Я живу в городе.', 'Locuiesc în oraș.'],
    ['Это далеко?', 'E departe?'],
    ['Я езжу в школу на автобусе.', 'Merg la școală cu autobuzul.'],
    ['Я езжу в школу на метро.', 'Merg cu metroul la școală.'],
    ['Я жду поезда.', 'Aștept trenul.'],
    ['Машина жёлтая.', 'Mașina este galbenă.'],
    ['Стол красный.', 'Masa e roșie.'],
    ['Книга большая.', 'Cartea este mare.'],
    ['Цветы жёлтые.', 'Florile sunt galbene.'],
    ['Вода холодная.', 'Apa este rece.'],
    ['Какой большой город!', 'Ce oraș mare!'],
    ['Слишком дорого!', 'E prea scump!'],
    ['Ратуша очень старая.', 'Primăria este foarte veche.'],
    ['Все смеются.', 'Toată lumea râde.'],
    ['Снег белый.', 'Zăpada este albă.'],
  ],
});
