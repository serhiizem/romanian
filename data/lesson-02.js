/* Урок 2 · по учебникам: md1 2.1 «În sala de curs»; ov1 U4 «Locuința». */
COURSE.lesson({
  id: 'L02',
  num: 2,
  title: 'Род и число. Неопределённый артикль',
  intro: 'В румынском три рода: мужской, женский и <b>средний</b> — он ведёт себя как мужской в единственном числе и как женский во множественном. Неопределённый артикль <b>un / o / niște</b>, окончания множественного числа, предлоги места (pe, sub, lângă, între, în). Тема: аудитория и квартира.',

  grammar: `
<h3 class="sub">1. Три рода и неопределённый артикль</h3>
<table class="rule small">
  <thead><tr><th>род</th><th>ед. ч.</th><th>мн. ч.</th><th>«два»</th><th>примеры</th></tr></thead>
  <tbody>
    <tr><th>мужской</th><td><b>un</b></td><td><b>niște</b></td><td><b>doi</b></td><td>un profesor — niște profesori — doi profesori</td></tr>
    <tr><th>женский</th><td><b>o</b></td><td><b>niște</b></td><td><b>două</b></td><td>o masă — niște mese — două mese</td></tr>
    <tr><th>средний</th><td><b>un</b></td><td><b>niște</b></td><td><b>două</b></td><td>un scaun — niște scaune — două scaune</td></tr>
  </tbody>
</table>
<p>Поэтому в списках слов у каждого существительного указаны род и множественное число: <b>un caiet</b> (ср.), мн. <b>caiete</b>. Средний род по форме не угадать, его надо запоминать вместе со словом: в ед. ч. он ведёт себя как мужской (<i>un</i>), во мн. ч. как женский (<i>două</i>, <i>niște</i>…).
  Средний род — в основном неодушевлённые предметы: <i>scaun, pat, caiet, dulap, tablou</i>. Одушевлённые — почти всегда м. или ж.</p>
<p class="cmp"><b>niște</b> — «несколько, какие-то, немного»: <i>niște cărți</i> — (какие-то) книги, <i>niște ceai</i> — немного чаю. Часто его можно опустить: <i>Pe mese sunt cărți.</i></p>
<div class="tip"><p>Род румынского слова не обязан совпадать с русским: <i>o masă</i> (ж.) — стол, <i>un scaun</i> (ср.) — стул, <i>o carte</i> (ж.) — книга, <i>un pat</i> (ср.) — кровать.</p></div>

<h3 class="sub">2. Как образуется множественное число</h3>
<table class="rule small">
  <thead><tr><th>род</th><th>окончания</th><th>примеры</th></tr></thead>
  <tbody>
    <tr><th>м.</th><td>→ <b>-i</b></td><td>profesor → profesori, elev → elevi, perete → pereți, student → studenți; без изменения: ochi → ochi; особые: om → oameni, copil → copii</td></tr>
    <tr><th>ж.</th><td>-ă → <b>-e</b> / <b>-i</b>; -e → -i; -ie → -ii; -ea → -ele</td><td>casă → case, masă → mese; ușă → uși, carte → cărți; lecție → lecții; canapea → canapele; zi → zile</td></tr>
    <tr><th>ср.</th><td>→ <b>-e</b> / <b>-uri</b>; -iu → -ii</td><td>caiet → caiete, scaun → scaune, televizor → televizoare; pat → paturi, dulap → dulapuri, tablou → tablouri; fotoliu → fotolii</td></tr>
  </tbody>
</table>
<p>Перед <b>-i</b> согласные меняются (это слышно!): <b>t → ț</b> (student → studenți), <b>d → z</b>, <b>s → ș</b>, <b>c, g</b> перед i читаются «ч, дж» (medic → medici, coleg → colegi).
  Гласные основы тоже чередуются: <b>a → e</b> (masă → mese), <b>ea → e</b> (fereastră → ferestre), <b>o → oa</b> (covor → covoare), <b>a → ă</b> (sală → săli).</p>

<h3 class="sub">3. Где? Предлоги и наречия места</h3>
<table class="rule small">
  <tbody>
    <tr><th>în</th><td>в</td><td><i>Cartea este în cutie.</i></td></tr>
    <tr><th>pe</th><td>на</td><td><i>Pixul este pe masă.</i></td></tr>
    <tr><th>sub</th><td>под</td><td><i>Geanta este sub masă.</i></td></tr>
    <tr><th>lângă</th><td>рядом с, возле</td><td><i>Dulapul este lângă perete.</i></td></tr>
    <tr><th>între</th><td>между</td><td><i>Între televizor și canapea este o masă.</i></td></tr>
    <tr><th>la</th><td>в, на, у (место, учреждение)</td><td><i>la bloc, la parter, la etaj, la curs</i></td></tr>
  </tbody>
</table>
<p>После этих предлогов существительное стоит <b>без артикля</b>, если у него нет определения: <i>pe masă</i> (на столе), но <i>pe masa din bucătărie</i> (на столе в кухне, урок 4).
  Наречия: <i>sus</i> — наверху, <i>jos</i> — внизу, <i>la dreapta / la stânga</i> — справа / слева, <i>în față / în spate</i> — впереди / сзади, <i>în mijloc</i> — посередине.</p>
<p class="cmp"><b>este</b> / <b>sunt</b> = «есть, находится»: <i>În sala de curs <b>este</b> o tablă și <b>sunt</b> niște mese.</i> Глагол согласуется с тем, что стоит после него.</p>
`,

  words: [
    { group: 'В аудитории', items: [
      ['o sală – două săli', 'зал; аудитория (sală de curs)', 'Unde e sala de mese?', 'Где столовая?', 'T4427393'],
      ['o tablă – două table', 'доска', 'Cristian, vino la tablă și rezolvă problema.', 'Кристиан, иди к доске и реши задачу.', 'T13907340'],
      ['un caiet – două caiete', 'тетрадь', 'Este un caiet.', 'Это тетрадь.', 'T8862621'],
      ['un manual – două manuale', 'учебник'],
      ['un dicționar – două dicționare', 'словарь', 'Am dicționarul.', 'Словарь у меня.', 'T6397514'],
      ['un pix – două pixuri', 'ручка (шариковая)', 'Este un pix.', 'Это ручка.', 'T8862619'],
      ['un creion – două creioane', 'карандаш', 'Ai un creion?', 'У тебя есть карандаш?', 'T13109770'],
      ['o masă – două mese', 'стол', 'Ce e pe masă?', 'Что на столе?', 'T5908763'],
      ['un scaun – două scaune', 'стул', 'Câte scaune avem?', 'Сколько у нас стульев?', 'T11540834'],
      ['un computer – două computere', 'компьютер', 'Nu am computer acasă.', 'У меня дома нет компьютера.', 'T2705589'],
      ['o lecție – două lecții', 'урок', 'Lecția a doua este ușoară.', 'Второй урок лёгкий.', 'T5120569'],
      ['un exercițiu – două exerciții', 'упражнение', 'Acesta este un exercițiu ușor.', 'Это лёгкое упражнение.', 'T1138126'],
      ['o geantă – două genți', 'сумка', 'Ce ai în geantă?', 'Что у тебя в сумке?', 'T1128611'],
      ['o hartă – două hărți', 'карта', 'Am o hartă.', 'У меня есть карта.', 'T10800688'],
      ['un perete – doi pereți', 'стена', 'Harta este pe perete.', 'Карта на стене.', 'T9735768'],
      ['un cursant – doi cursanți', 'слушатель курсов', 'La lecție sunt niște cursante și niște cursanți.', 'На уроке несколько слушательниц и слушателей.'],
      ['o cursantă – două cursante', 'слушательница курсов'],
    ]},
    { group: 'Дом и квартира', items: [
      ['un bloc – două blocuri', 'многоквартирный дом; la bloc — в многоэтажке'],
      ['un apartament – două apartamente', 'квартира', 'Avem un apartament mare.', 'У нас большая квартира.', 'T8979831'],
      ['o cameră – două camere', 'комната', 'În cameră este un televizor.', 'В комнате есть телевизор.', 'T2709494'],
      ['o bucătărie – două bucătării', 'кухня', 'Ei sunt în bucătărie.', 'Они на кухне.', 'T5120294'],
      ['o baie – două băi', 'ванная; ванна', 'E baia curată?', 'Ванная чистая?', 'T5156658'],
      ['un dormitor – două dormitoare', 'спальня', 'Eu dorm în dormitor!', 'Я сплю в спальне!', 'T11876668'],
      ['un balcon – două balcoane', 'балкон', 'A nins pe balcon.', 'На балконе выпал снег.', 'T10810989'],
      ['un pat – două paturi', 'кровать', 'Băieții sunt sub pat.', 'Мальчики под кроватью.', 'T10700079'],
      ['o fereastră – două ferestre', 'окно', 'Nu deschide fereastra!', 'Не открывай окно!', 'T2708232'],
      ['o ușă – două uși', 'дверь', 'A bătut ușor la ușă.', 'В дверь слегка постучали.', 'T4697127'],
      ['un dulap – două dulapuri', 'шкаф', 'Hainele sunt în dulap.', 'Одежда в шкафу.', 'T12173857'],
      ['un covor – două covoare', 'ковёр', 'Nu vreau să cumpăr acest covor.', 'Я не хочу покупать этот ковёр.', 'T11475204'],
      ['un fotoliu – două fotolii', 'кресло', 'Canapeaua este mai confortabilă decât fotoliul.', 'Диван удобнее кресла.', 'T14043048'],
      ['o canapea – două canapele', 'диван', 'Bunicul moțăie pe canapea.', 'Дедушка дремлет на диване.', 'T5406459'],
      ['un tablou – două tablouri', 'картина', 'Cine a pictat acest tablou?', 'Кто написал эту картину?', 'T5120372'],
      ['o grădină – două grădini', 'сад', 'Câinii sunt în grădină.', 'Собаки в саду.', 'T2711153'],
      ['un etaj – două etaje', 'этаж; la etaj — на (верхнем) этаже', 'Biroul domnului Popescu este la etajul zece.', 'Кабинет господина Попеску на десятом этаже.', 'T405829'],
      ['un cartier – două cartiere', 'район (города)', 'Ce este bine în cartier?', 'Что хорошего в районе?', 'T1136685'],
    ]},
    { group: 'Люди и особые формы', items: [
      ['un om – doi oameni', 'человек', 'Sunt om.', 'Я человек.', 'T2704919'],
      ['un copil – doi copii', 'ребёнок', 'Am doi copii.', 'У меня двое детей.', 'T12704254'],
      ['o femeie – două femei', 'женщина', 'Femeia este foarte frumoasă.', 'Эта женщина очень красивая.', 'T2634357'],
      ['o zi – două zile', 'день', 'Și mâine e o zi.', 'Завтра будет ещё один день.', 'T2704861'],
      ['o noapte – două nopți', 'ночь'],
      ['un ou – două ouă', 'яйцо', 'Am mâncat ouă.', 'Мы ели яйца.', 'T4831996'],
    ]},
    { group: 'Где? Какой?', items: [
      ['niște', 'несколько, какие-то; немного', 'Sunt niște portocale pe masă.', 'На столе есть несколько апельсинов.', 'T4211103'],
      ['pe', 'на', 'Harta este pe perete.', 'Карта на стене.', 'T9735768'],
      ['sub', 'под', 'Băieții sunt sub pat.', 'Мальчики под кроватью.', 'T10700079'],
      ['lângă', 'рядом с, возле', 'Lângă casa mea există o biserică.', 'Возле моего дома есть церковь.', 'T2705573'],
      ['între', 'между', 'Nu mânca între mese.', 'Не ешь между приёмами пищи.', 'T6558570'],
      ['la dreapta / la stânga', 'справа, направо / слева, налево', 'Ușa de ieșire este pe dreapta.', 'Выход справа.', 'T12107289'],
      ['în față / în spate', 'впереди / сзади'],
      ['sus / jos', 'наверху / внизу', 'Vii sus?', 'Поднимешься (наверх)?', 'T11521855'],
      ['mare, mare', 'большой, большая', 'Avem un apartament mare.', 'У нас большая квартира.', 'T8979831'],
      ['mic, mică', 'маленький', 'Camera lui Tom este foarte mică.', 'Комната Тома очень маленькая.', 'T11521866'],
      ['nou, nouă', 'новый', 'Este un bloc nou cu arhitectură modernă și două lifturi spațioase.', 'Это новый дом современной архитектуры с двумя просторными лифтами.'],
    ]},
  ],

  texts: [
    { title: 'În sala de curs (В аудитории)', src: ['md1', 'урок 2.1, упр. 1'],
      paras: [
        ['Bună ziua. Mă numesc Victor Efrim. Sunt profesor de limba română. Acum suntem în sala de curs. Învățăm limba română. La lecție sunt niște cursante și niște cursanți. Ei sunt colegi. În sala de curs este o tablă, un computer, sunt niște mese și niște scaune. Pe mese sunt cărți, caiete, dicționare.',
          'Добрый день. Меня зовут Виктор Ефрим. Я преподаватель румынского языка. Сейчас мы в аудитории. Мы учим румынский язык. На уроке несколько слушательниц и слушателей. Они однокурсники. В аудитории есть доска, компьютер, несколько столов и стульев. На столах книги, тетради, словари.'],
      ],
    },
    { title: 'La bloc (В многоэтажке)', src: ['ov1', 'U4, упр. 2 A'],
      paras: [
        ['Alexandru este student la Facultatea de Medicină și acum locuiește în Constanța. Aici sunt multe cartiere cu blocuri și câteva cartiere cu case.',
          'Александру — студент медицинского факультета, сейчас он живёт в Констанце. Здесь много районов с многоэтажками и несколько районов с домами.'],
        ['Alexandru stă cu chirie într-un apartament mic, cu două camere, o bucătărie și o baie. Nu are balcon.',
          'Александру снимает маленькую квартиру: две комнаты, кухня и ванная. Балкона нет.'],
        ['Apartamentul este la parter, într-un bloc-turn cu multe etaje, pe Bulevardul Mamaia, numărul 52, aproape de mare. Este un bloc nou cu arhitectură modernă și două lifturi spațioase. Lângă bloc este un minimarket cu program non-stop.',
          'Квартира на первом этаже многоэтажной башни на бульваре Мамая, 52, недалеко от моря. Это новый дом современной архитектуры с двумя просторными лифтами. Рядом с домом — круглосуточный минимаркет.'],
      ],
      notes: [
        ['stă cu chirie', 'снимает жильё (живёт в аренду)'],
        ['într-un', '= în + un'],
        ['la parter', 'на первом этаже (parter — первый этаж; etajul unu — второй!)'],
        ['aproape de mare', 'близко к морю'],
      ],
    },
    { title: 'La casă (В частном доме)', src: ['ov1', 'U4, упр. 2 B'],
      paras: [
        ['Laura este din Constanța. Ea locuiește împreună cu familia la casă, într-un cartier liniștit. Casa nu este foarte mare, dar este frumoasă și confortabilă.',
          'Лаура из Констанцы. Она живёт с семьёй в частном доме, в тихом районе. Дом не очень большой, но красивый и удобный.'],
        ['La parter are un living spațios cu mobilă elegantă, un hol și o bucătărie. La mansardă sunt două dormitoare, două băi și o terasă.',
          'На первом этаже — просторная гостиная с элегантной мебелью, прихожая и кухня. В мансарде — две спальни, две ванные и терраса.'],
        ['În față, casa are o grădină cu multe flori, iarbă și câțiva copaci. În dreapta, este un garaj, iar în stânga este o piscină. Vara, Laura stă pe terasă, bea cafea, citește o carte sau ascultă muzică.',
          'Перед домом сад с множеством цветов, травой и несколькими деревьями. Справа гараж, а слева бассейн. Летом Лаура сидит на террасе, пьёт кофе, читает книгу или слушает музыку.'],
      ],
    },
    { title: 'Camera mea (Моя комната)', src: ['ov1', 'U4, упр. 16'],
      paras: [
        ['Eu sunt Cristina din Norvegia. Acum sunt studentă la Facultatea de Litere în Anul Pregătitor de limba română. Este seară. Nu mai am cursuri, sunt acasă în camera mea unde este cald, curat și multă liniște.',
          'Я Кристина из Норвегии. Сейчас я студентка филологического факультета, подготовительный год румынского языка. Вечер. Занятий больше нет, я дома в своей комнате, где тепло, чисто и очень тихо.'],
        ['Pe peretele din față, lângă fereastră, am un șifonier, o bibliotecă mică, un birou și un fotoliu. Lângă peretele din stânga, am un pat mare cu două noptiere. Pe fiecare noptieră este o veioză. La dreapta, pe perete am un televizor și două tablouri.',
          'У стены напротив, возле окна, у меня платяной шкаф, маленький книжный шкаф, письменный стол и кресло. У левой стены — большая кровать с двумя тумбочками. На каждой тумбочке ночник. Справа на стене — телевизор и две картины.'],
        ['Pe jos, în mijloc, am un covor colorat, iar la fereastră, o perdea albă. Sub pat, am mereu o pereche de papuci.',
          'На полу посередине — цветной ковёр, а на окне — белая занавеска. Под кроватью у меня всегда пара тапочек.'],
      ],
      notes: [
        ['am', 'у меня есть (a avea — урок 3)'],
        ['un birou', 'письменный стол; также офис, кабинет'],
        ['o bibliotecă', 'книжный шкаф; библиотека'],
      ],
    },
  ],

  dialogues: [
    { title: 'В гостях у Роберта', src: ['ov1', 'U4, упр. 5'], lines: [
      ['Ahmed', 'Bună, Robert! Ce bine că ești acasă!', 'Привет, Роберт! Как хорошо, что ты дома!'],
      ['Robert', 'Bună, Ahmed! Bine ai venit! Intră, te rog!', 'Привет, Ахмед! Добро пожаловать! Заходи!'],
      ['Ahmed', 'Deranjez?', 'Не помешаю?'],
      ['Robert', 'Nu, astăzi sunt singur acasă. Părinții sunt la țară, la bunici.', 'Нет, сегодня я дома один. Родители в деревне, у бабушки с дедушкой.'],
      ['Ahmed', 'Ce casă frumoasă ai! Are și etaj!', 'Какой у тебя красивый дом! И второй этаж есть!'],
      ['Robert', 'Da, am o casă mare iar camera mea este sus, la etaj.', 'Да, у меня большой дом, а моя комната наверху, на втором этаже.'],
      ['Robert', 'Dar tu, ce faci? Cum este la cămin?', 'А ты как? Как в общежитии?'],
      ['Ahmed', 'E foarte bine. Am camera la etajul doi și stau împreună cu trei colegi din țări diferite.', 'Очень хорошо. Моя комната на третьем этаже, я живу с тремя ребятами из разных стран.'],
      ['Ahmed', 'În cameră, fiecare are un birou, un scaun, un pat, o noptieră, un șifonier și un dulap pentru cărți. Pe perete avem un televizor.', 'В комнате у каждого есть стол, стул, кровать, тумбочка, платяной шкаф и книжный шкаф. На стене у нас телевизор.'],
      ['Robert', 'Aveți și frigider?', 'А холодильник у вас есть?'],
      ['Ahmed', 'Nu, din nefericire nu avem frigider în cameră, dar este un frigider pe hol.', 'Нет, к сожалению, в комнате холодильника нет, но есть холодильник в коридоре.'],
    ]},
  ],

  sets: [
    { id: 'art', type: 'choice', opts: ['un', 'o', 'niște'], title: 'un, o или niște?',
      help: 'Предложения из учебника (md1, урок 2.1, упр. 4–6).',
      items: [
        { q: 'În sala de curs este ___ profesor.', a: 'un' },
        { q: 'Aici sunt ___ colegi.', a: 'niște' },
        { q: 'La curs sunt ___ cursante.', a: 'niște' },
        { q: 'În sala de curs este și ___ computer.', a: 'un' },
        { q: 'La lecție este ___ cursant și o cursantă.', a: 'un' },
        { q: 'În sala de curs este ___ doamnă și un domn.', a: 'o' },
        { q: 'În sala de curs sunt ___ caiete.', a: 'niște' },
        { q: '___ bibliotecă', a: 'o' },
        { q: '___ tablou', a: 'un' },
        { q: '___ grădină', a: 'o' },
        { q: '___ canapea', a: 'o' },
        { q: '___ covor', a: 'un' },
        { q: '___ ușă', a: 'o' },
        { q: '___ șifonier', a: 'un' },
      ] },
    { id: 'two', type: 'choice', opts: ['doi', 'două'], title: 'doi или două? (средний род!)',
      help: 'Средний род: un в ед. ч., но două во мн. ч. Мужской — un / doi, женский — o / două.',
      items: [
        { q: 'un scaun – ___ scaune', a: 'două' },
        { q: 'un copil – ___ copii', a: 'doi' },
        { q: 'un pat – ___ paturi', a: 'două' },
        { q: 'un perete – ___ pereți', a: 'doi' },
        { q: 'un caiet – ___ caiete', a: 'două' },
        { q: 'un om – ___ oameni', a: 'doi' },
        { q: 'un dulap – ___ dulapuri', a: 'două' },
        { q: 'un student – ___ studenți', a: 'doi' },
        { q: 'un ou – ___ ouă', a: 'două' },
        { q: 'un ochi – ___ ochi', a: 'doi' },
        { q: 'un tablou – ___ tablouri', a: 'două' },
        { q: 'un câine – ___ câini', a: 'doi' },
      ] },
    { id: 'pl', type: 'choice', title: 'Множественное число',
      help: 'Слова из упражнений учебника (md1, урок 2.1, упр. 7; ov1, U4, упр. 7).',
      items: [
        { q: 'o clasă – niște ___', opts: ['clase', 'clasi', 'claseuri'], a: 'clase' },
        { q: 'un dicționar – niște ___', opts: ['dicționari', 'dicționare', 'dicționaruri'], a: 'dicționare' },
        { q: 'un cursant – niște ___', opts: ['cursanți', 'cursante', 'cursanti'], a: 'cursanți' },
        { q: 'un exercițiu – niște ___', opts: ['exerciții', 'exercițiuri', 'exercițe'], a: 'exerciții' },
        { q: 'o lecție – niște ___', opts: ['lecți', 'lecții', 'lecție'], a: 'lecții' },
        { q: 'o cheie – niște ___', opts: ['chei', 'cheii', 'cheie'], a: 'chei' },
        { q: 'un apartament – niște ___', opts: ['apartamenți', 'apartamente', 'apartamenturi'], a: 'apartamente' },
        { q: 'o familie – niște ___', opts: ['familii', 'familie', 'famili'], a: 'familii' },
        { q: 'un munte – niște ___', opts: ['munte', 'munți', 'munturi'], a: 'munți' },
        { q: 'un pat – niște ___', opts: ['pate', 'paturi', 'pați'], a: 'paturi' },
        { q: 'un televizor – niște ___', opts: ['televizori', 'televizoare', 'televizore'], a: 'televizoare' },
        { q: 'o mașină – niște ___', opts: ['mașine', 'mașini', 'mașinuri'], a: 'mașini' },
        { q: 'un avion – niște ___', opts: ['avioni', 'avioane', 'avionuri'], a: 'avioane' },
        { q: 'o fereastră – niște ___', opts: ['ferestre', 'fereastre', 'ferestri'], a: 'ferestre' },
        { q: 'o perdea – niște ___', opts: ['perdele', 'perdei', 'perdeale'], a: 'perdele' },
        { q: 'un dormitor – niște ___', opts: ['dormitori', 'dormitoare', 'dormitore'], a: 'dormitoare' },
      ] },
    { id: 'sg', type: 'choice', title: 'Единственное число',
      help: 'Из упражнения учебника (ov1, U4, упр. 11): două case → o casă.',
      items: [
        { q: 'două mese → ___', opts: ['o masă', 'un mes', 'o mesă'], a: 'o masă' },
        { q: 'doi copii → ___', opts: ['un copil', 'un copiu', 'o copie'], a: 'un copil' },
        { q: 'două exerciții → ___', opts: ['un exercițiu', 'o exerciție', 'un exerciț'], a: 'un exercițiu' },
        { q: 'două canapele → ___', opts: ['o canapea', 'o canapelă', 'un canapel'], a: 'o canapea' },
        { q: 'două uși → ___', opts: ['o ușă', 'un uș', 'o ușe'], a: 'o ușă' },
        { q: 'două covoare → ___', opts: ['un covor', 'o covoară', 'un covoar'], a: 'un covor' },
        { q: 'doi pereți → ___', opts: ['un perete', 'un pereț', 'un peret'], a: 'un perete' },
        { q: 'două scaune → ___', opts: ['un scaun', 'o scaună', 'un scaune'], a: 'un scaun' },
      ] },
    { id: 'prep', type: 'choice', opts: ['în', 'pe', 'sub', 'lângă', 'între'], title: 'Где? Предлог',
      help: 'Из учебника (md1, урок 2.2, упр. 9; ov1, U4, упр. 14).',
      items: [
        { q: 'Cartea este ___ cutie.', a: 'în' },
        { q: 'Pixul este ___ masă.', a: 'pe' },
        { q: 'Geanta este ___ masă.', a: 'sub' },
        { q: 'Dulapul este ___ perete.', a: 'lângă' },
        { q: 'Rigla este ___ computer.', a: 'lângă' },
        { q: '___ pat sunt două perne.', a: ['Pe', 'pe'] },
        { q: '___ televizor și canapea este o masă de cafea.', a: ['Între', 'între'] },
        { q: '___ noptieră este o veioză.', a: ['Pe', 'pe'] },
        { q: 'Cursanții sunt ___ clasă.', a: 'în' },
      ] },
    { id: 'text', type: 'choice', title: 'Вопросы к текстам',
      help: 'Вопросы из учебника (ov1, U4, упр. 2 и 17).',
      items: [
        { q: 'Unde locuiește Alexandru? — În ___.', opts: ['Constanța', 'Norvegia', 'Mamaia'], a: 'Constanța' },
        { q: 'Câte camere are apartamentul lui Alexandru? — ___ camere.', opts: ['Două', 'Trei', 'Patru'], a: 'Două' },
        { q: 'Apartamentul are balcon? — ___.', opts: ['Nu', 'Da'], a: 'Nu' },
        { q: 'Alexandru locuiește la ___.', opts: ['parter', 'mansardă', 'etajul zece'], a: 'parter' },
        { q: 'Laura locuiește la ___.', opts: ['casă', 'bloc', 'cămin'], a: 'casă' },
        { q: 'Cristina este din ___.', opts: ['Norvegia', 'Constanța', 'Iordania'], a: 'Norvegia' },
        { q: 'Pe fiecare noptieră este o ___.', opts: ['veioză', 'perdea', 'carte'], a: 'veioză' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (диалог)',
      help: 'Утверждения из учебника (ov1, U4, упр. 5).',
      items: [
        { q: 'Robert este un student român. — ___', a: 'adevărat' },
        { q: 'Robert locuiește la bloc. — ___', a: 'fals' },
        { q: 'Ahmed merge acasă la Robert. — ___', a: 'adevărat' },
        { q: 'Robert nu este singur acasă. — ___', a: 'fals' },
        { q: 'Camera lui Robert este la parter. — ___', a: 'fals' },
        { q: 'Ahmed nu are colegi de cameră. — ___', a: 'fals' },
      ] },
  ],

  sentences: [
    ['Что на столе?', 'Ce e pe masă?'],
    ['На столе есть несколько апельсинов.', 'Sunt niște portocale pe masă.'],
    ['В комнате есть телевизор.', 'În cameră este un televizor.'],
    ['Они на кухне.', 'Ei sunt în bucătărie.'],
    ['На кухне кот.', 'În bucătărie este o pisică.'],
    ['Мальчики под кроватью.', 'Băieții sunt sub pat.'],
    ['Карта на стене.', 'Harta este pe perete.'],
    ['Одежда в шкафу.', 'Hainele sunt în dulap.'],
    ['Это ручка.', 'Este un pix.'],
    ['Это тетрадь.', 'Este un caiet.'],
    ['У тебя есть карандаш?', 'Ai un creion?'],
    ['У меня есть карта.', 'Am o hartă.'],
    ['У меня двое детей.', 'Am doi copii.'],
    ['У нас большая квартира.', 'Avem un apartament mare.'],
    ['Возле моего дома есть церковь.', 'Lângă casa mea există o biserică.'],
    ['Комната Тома очень маленькая.', 'Camera lui Tom este foarte mică.'],
    ['В твоей комнате никого нет.', 'Nu este nimeni în camera ta.'],
    ['Собаки в саду.', 'Câinii sunt în grădină.'],
  ],
});
