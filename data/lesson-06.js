/* Урок 6 · по учебникам: ov1 U6 «Viața de student» (глаголы на -ea и -e, a putea + инфинитив, îmi place), md1 4.2 (a vedea). */
COURSE.lesson({
  id: 'L06',
  num: 6,
  title: 'Глаголы на -ea и -e. Мне нравится',
  intro: 'Вторая и третья группы глаголов: на <b>-ea</b> (<i>a vedea</i> — видеть) и на <b>-e</b> (<i>a face</i> — делать). Окончания у них почти одинаковые, и главное правило простое: <b>форма «я» = форма «они»</b> (<i>eu văd — ei văd</i>). Плюс самые нужные неправильные глаголы: <i>a putea, a vrea, a bea</i> — и конструкция <i>îmi place</i>.',

  grammar: `
<h3 class="sub">1. Глаголы на -ea и -e</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>a vedea — видеть</th><th>a face — делать</th><th>a spune — сказать</th><th>окончание</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>văd</td><td>fac</td><td>spun</td><td>—</td></tr>
    <tr><th>tu</th><td>ve<b>zi</b></td><td>fac<b>i</b></td><td>spu<b>i</b></td><td>-i</td></tr>
    <tr><th>el / ea</th><td>vede</td><td>face</td><td>spune</td><td>-e</td></tr>
    <tr><th>noi</th><td>ved<b>em</b></td><td>fac<b>em</b></td><td>spun<b>em</b></td><td>-em</td></tr>
    <tr><th>voi</th><td>ved<b>eți</b></td><td>fac<b>eți</b></td><td>spun<b>eți</b></td><td>-eți</td></tr>
    <tr><th>ei / ele</th><td>văd</td><td>fac</td><td>spun</td><td>—</td></tr>
  </tbody>
</table>
<ul>
  <li><b>eu = ei/ele</b>: <i>eu tac — ei tac; eu spun — ei spun</i>. (У глаголов на -a было наоборот: el = ei.)</li>
  <li>Разница -ea и -e — только в ударении у noi/voi: <i>ve<u>dem</u>, ve<u>deți</u></i>, но <i><u>fa</u>cem, <u>fa</u>ceți</i>. На письме окончания те же.</li>
  <li>Перед -i (tu) согласная меняется: d → z (<i>văd → vezi, cad → cazi, deschid → deschizi</i>), t → ț, s → ș; n выпадает (<i>spun → spui, pun → pui, rămân → rămâi</i>).</li>
  <li>Гласная в корне: ă ↔ e (<i>văd — vedem, tac — tăcem</i>), o ↔ oa (<i>pot — poate</i>).</li>
</ul>

<h3 class="sub">2. a putea, a vrea, a bea</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>a putea — мочь</th><th>a vrea — хотеть</th><th>a bea — пить</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>pot</td><td>vreau</td><td>beau</td></tr>
    <tr><th>tu</th><td>poți</td><td>vrei</td><td>bei</td></tr>
    <tr><th>el / ea</th><td>poate</td><td>vrea</td><td>bea</td></tr>
    <tr><th>noi</th><td>putem</td><td>vrem</td><td>bem</td></tr>
    <tr><th>voi</th><td>puteți</td><td>vreți</td><td>beți</td></tr>
    <tr><th>ei / ele</th><td>pot</td><td>vor</td><td>beau</td></tr>
  </tbody>
</table>
<p><b>a putea + инфинитив</b> (без частицы <i>a</i>): <i>Poți pleca. Poți intra. Maria poate vorbi bine românește.</i> Так же часто: <i>pot să merg</i> (с să — это урок 9).</p>

<h3 class="sub">3. Îmi place — мне нравится</h3>
<p>Как в русском: «мне нравится» — <b>что</b> нравится, то и подлежащее. Поэтому <i>place</i> (ед. ч.) / <i>plac</i> (мн. ч.), а существительное — <b>с артиклем</b>.</p>
<table class="rule small conj1">
  <tbody>
    <tr><th>мне</th><td><b>îmi</b> place / plac</td></tr>
    <tr><th>тебе</th><td><b>îți</b> place / plac</td></tr>
    <tr><th>ему / ей</th><td><b>îi</b> place / plac</td></tr>
    <tr><th>нам</th><td><b>ne</b> place / plac</td></tr>
    <tr><th>вам</th><td><b>vă</b> place / plac</td></tr>
    <tr><th>им</th><td><b>le</b> place / plac</td></tr>
  </tbody>
</table>
<p><i>Îmi place iarna. Îmi plac copiii. Nu-mi place muzica clasică. Îți place să dansezi?</i> (нравится делать — <i>să</i> + глагол). О человеке: <i>Îmi place de Angelina.</i></p>
`,

  words: [
    { group: 'Глаголы на -ea', items: [
      ['a vedea (văd)', 'видеть', 'Văd o casă.', 'Я вижу дом.', 'T4831862'],
      ['a putea (pot)', 'мочь', 'Poți intra.', 'Можешь войти.', 'T5676529'],
      ['a vrea (vreau)', 'хотеть', 'Vrei un ceai?', 'Хочешь чаю?', 'T13554773'],
      ['a bea (beau)', 'пить', 'Bei cafea?', 'Ты пьёшь кофе?', 'T1168718'],
      ['a plăcea (plac)', 'нравиться: îmi place', 'Îmi place iarna.', 'Мне нравится зима.', 'T7667122'],
      ['a tăcea (tac)', 'молчать', 'De ce taci?', 'Почему ты молчишь?', 'T8385024'],
      ['a cădea (cad)', 'падать', 'Cade zăpadă.', 'Идёт снег.', 'T7726375'],
      ['a părea (par)', 'казаться', 'Pari ocupat.', 'Ты, кажется, занят.', 'T1064029'],
      ['a apărea (apar)', 'появляться', 'Tom de obicei apare la timp.', 'Том обычно приходит вовремя.', 'T5349423'],
    ]},
    { group: 'Глаголы на -e', items: [
      ['a face (fac)', 'делать', 'Ce faci?', 'Что ты делаешь? / Как дела?', 'T2527397'],
      ['a scrie (scriu)', 'писать', 'El scrie o scrisoare.', 'Он пишет письмо.', 'T3241505'],
      ['a spune (spun)', 'говорить, сказать', 'Toți o spun.', 'Все так говорят.', 'T5123455'],
      ['a pune (pun)', 'класть, ставить', 'Pune cutia jos.', 'Поставь коробку.', 'T10787875'],
      ['a aduce (aduc)', 'приносить', 'Ea aduce brânza.', 'Она приносит сыр.', 'T11665964'],
      ['a conduce (conduc)', 'водить (машину); руководить', 'Dacă bei, nu conduce.', 'Если пьёшь, не садись за руль.', 'T11487764'],
      ['a răspunde (răspund)', 'отвечать', 'Răspunde-mi.', 'Ответь мне.', 'T1130802'],
      ['a deschide (deschid)', 'открывать', 'Deschide ușa.', 'Открой дверь.', 'T8436262'],
      ['a închide (închid)', 'закрывать', 'Închide ușa.', 'Закрой дверь.', 'T8436257'],
      ['a crede (cred)', 'верить; думать, полагать', 'Te cred.', 'Я тебе верю.', 'T4948816'],
      ['a alege (aleg)', 'выбирать', 'Alege una.', 'Выбери одну.', 'T5195212'],
      ['a înțelege (înțeleg)', 'понимать', 'Nu înțeleg.', 'Я не понимаю.', 'T3372465'],
      ['a începe (încep)', 'начинать(ся)', 'Când încep?', 'Когда мне начинать?', 'T1144331'],
      ['a trece (trec)', 'проходить, переходить', 'Câinele trece strada.', 'Собака переходит улицу.', 'T10491494'],
      ['a cere (cer)', 'просить, требовать', 'Îți cer ajutor.', 'Я прошу тебя о помощи.', 'T7362300'],
      ['a vinde (vând)', 'продавать', 'Ei vând pește și carne.', 'Они продают рыбу и мясо.', 'T6547792'],
      ['a rămâne (rămân)', 'оставаться', 'Astăzi rămân acasă.', 'Сегодня я остаюсь дома.', 'T4823932'],
    ]},
    { group: 'Что нравится', items: [
      ['o muzică', 'музыка', 'Nu-mi place muzica clasică.', 'Я не люблю классическую музыку.', 'T4225577'],
      ['un film – două filme', 'фильм', 'Îmi place să vizionez filme.', 'Я люблю смотреть фильмы.', 'T2705571'],
      ['un spectacol – două spectacole', 'спектакль, шоу', 'Îmi place spectacolul acesta.', 'Мне нравится это шоу.', 'T8871952'],
      ['un sport – două sporturi', 'спорт; вид спорта', 'Ce sporturi îți plac?', 'Какие виды спорта тебе нравятся?', 'T708960'],
      ['un fotbal', 'футбол', 'Ea joacă fotbal.', 'Она играет в футбол.', 'T10169302'],
      ['un ceai – două ceaiuri', 'чай', 'Fac un ceai.', 'Я завариваю чай.', 'T13554760'],
      ['o apă – două ape', 'вода', 'Bei apă?', 'Ты пьёшь воду?', 'T8879735'],
      ['un vin – două vinuri', 'вино'],
      ['o bere – două beri', 'пиво', 'Dă-mi o bere.', 'Дай мне пиво.', 'T7707550'],
      ['un fruct – două fructe', 'фрукт', 'Nu mănânc fructe.', 'Я не ем фрукты.', 'T8427948'],
      ['o legumă – două legume', 'овощ', 'De ce nu mâncați legume?', 'Почему вы не едите овощи?', 'T2705069'],
      ['o ușă – două uși', 'дверь', 'Nu deschide ușa aceasta, te rog.', 'Не открывай эту дверь, пожалуйста.', 'T2709587'],
      ['o cheie – două chei', 'ключ', 'Dă-i cheile.', 'Дай ей ключи.', 'T12120724'],
      ['Îmi pare rău!', 'Мне жаль! Простите!', 'Îmi pare rău!', 'Сожалею!', 'T4948768'],
    ]},
  ],

  texts: [
    { title: 'La balcon (На балконе)', src: ['md1', 'урок 4.2, упр. 8'],
      task: 'Найди глаголы на -ea: vede, șade, tace, bea, cad, apare, pare, dispare.',
      paras: [
        ['Andreea stă la balcon. De aici vede orașul cu blocuri înalte și case frumoase. Ea șade la masa. Pe masa are o tabletă și o cafea. Ea tace și bea cafea. Pe balcon cad flori de tei. Pe stradă, din stânga apare o mașină. De sus ea pare mică. Apoi mașina dispare după clădirea din dreapta.',
          'Андреа стоит на балконе. Отсюда она видит город с высокими домами и красивыми особняками. Она сидит за столом. На столе у неё планшет и кофе. Она молчит и пьёт кофе. На балкон падают цветы липы. На улице слева появляется машина. Сверху она кажется маленькой. Потом машина исчезает за зданием справа.'],
      ],
      notes: [
        ['la masa / pe masa', 'так в учебнике; по правилу после предлога без определения — la masă, pe masă'],
        ['a ședea (șed)', 'сидеть (книжн.; обычно говорят a sta)'],
        ['a dispărea (dispar)', 'исчезать'],
        ['un tei', 'липа'],
      ],
    },
    { title: 'La sala de sport (В спортзале)', src: ['ov1', 'U6, упр. 20'],
      task: 'Что делают Роберт и Эрай до тренировки и после?',
      paras: [
        ['Robert și Eray pleacă de la cursuri fericiți și merg la Baza sportivă unde sunt terenuri și săli de sport. Intră pe poartă și arată legitimațiile de student. Portarul deschide o sală de sport cu echipamente de fitness. La vestiar, băieții schimbă hainele și încep antrenamentul.',
          'Роберт и Эрай довольные уходят с занятий и идут на спортивную базу, где есть площадки и спортзалы. Они входят через ворота и показывают студенческие удостоверения. Вахтёр открывает спортзал с тренажёрами. В раздевалке ребята переодеваются и начинают тренировку.'],
        ['După antrenament, încuie sala și returnează cheia. Apoi merg la cafeneaua din campus pentru a bea un ceai și a face un program cu colegii de grupă. Ei pot spune acum că știu cum este o zi de student la Constanța.',
          'После тренировки они запирают зал и возвращают ключ. Потом идут в кафе в кампусе, чтобы выпить чаю и составить план с одногруппниками. Теперь они могут сказать, что знают, каков студенческий день в Констанце.'],
      ],
      notes: [
        ['a arăta (arăt)', 'показывать'],
        ['a încuia (încui)', 'запирать на ключ'],
        ['un vestiar', 'раздевалка'],
      ],
    },
    { title: 'La sala de spectacol (В зрительном зале)', src: ['ov1', 'U6, упр. 25'],
      task: 'Найди глаголы на -e (pun, joacă — не на -e!, aplaudă, decid, rămâne…).',
      paras: [
        ['Facultatea de Arte organizează un spectacol cu studenții din anul I. Ei pun în scenă o piesă de teatru de I. L. Caragiale. Studenții străini intră în sală și ocupă locurile din față pentru a filma evenimentul artistic.',
          'Факультет искусств устраивает спектакль со студентами первого курса. Они ставят пьесу И. Л. Караджале. Иностранные студенты входят в зал и занимают передние места, чтобы снять событие на видео.'],
        ['Tinerii actori joacă bine iar spectatorii studiază cu interes nu doar jocul, ci și costumele și decorurile de epocă. La final, toți aplaudă. Profesorii de la Facultatea de Arte felicită actorii și invită spectatorii în holul central pentru a socializa și a bea un pahar de șampanie. Toți sunt fericiți.',
          'Молодые актёры играют хорошо, а зрители с интересом рассматривают не только игру, но и костюмы и исторические декорации. В конце все аплодируют. Преподаватели факультета искусств поздравляют актёров и приглашают зрителей в главный холл пообщаться и выпить бокал шампанского. Все счастливы.'],
        ['Pe hol, studenții străini pun întrebări despre Caragiale. Află multe lucruri interesante despre el și despre textele dramatice. Profesorii și studenții discută apoi ce piesă este potrivită pentru spectacolul de anul viitor. Decid împreună, dar totul rămâne secret....',
          'В холле иностранные студенты задают вопросы о Караджале. Узнают много интересного о нём и его пьесах. Потом преподаватели и студенты обсуждают, какая пьеса подойдёт для спектакля в следующем году. Решают вместе, но всё остаётся в секрете…'],
      ],
      notes: [
        ['a pune în scenă', 'ставить (пьесу)'],
        ['a pune întrebări', 'задавать вопросы'],
        ['nu doar …, ci și …', 'не только …, но и …'],
        ['a decide (decid)', 'решать'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'vedea', type: 'choice', opts: ['văd', 'vezi', 'vede', 'vedem', 'vedeți'], title: 'a vedea: кто что видит?',
      help: 'Из учебника (md1, урок 4.2, упр. 9).',
      items: [
        { q: 'Eu ___ un apartament.', a: 'văd' },
        { q: 'Tu ce ___ în bucătărie?', a: 'vezi' },
        { q: 'El nu ___ nimic.', a: 'vede' },
        { q: 'Noi ___ dormitorul de la etaj.', a: 'vedem' },
        { q: 'Dvs. ___ camera copiilor?', a: 'vedeți' },
        { q: 'Ei nu ___ casa din spate.', a: 'văd', note: 'eu văd = ei văd' },
      ] },
    { id: 'form', type: 'choice', title: 'Поставь глагол в нужную форму',
      help: 'Из учебника (ov1, U6, упр. 23).',
      items: [
        { q: 'Tu (a cădea) ___ pentru că nu ești atent niciodată.', opts: ['cazi', 'cadi', 'cade'], a: 'cazi' },
        { q: 'Noi (a vedea) ___ multe filme documentare.', opts: ['vedem', 'văd', 'vedeți'], a: 'vedem' },
        { q: 'El (a putea) ___ cumpăra bilete ieftine pentru concert.', opts: ['poate', 'pot', 'pote'], a: 'poate' },
        { q: 'Ea (a bea) ___ un pahar de vin după cină.', opts: ['bea', 'beau', 'bei'], a: 'bea' },
        { q: 'Ei (a vrea) ___ două beri reci.', opts: ['vor', 'vreau', 'vrea'], a: 'vor' },
        { q: 'Cartea de anatomie (a apărea) ___ săptămâna viitoare în librării.', opts: ['apare', 'apară', 'apar'], a: 'apare' },
      ] },
    { id: 'pers', type: 'choice', title: 'Смени лицо',
      help: 'Из учебника (ov1, U6, упр. 29): «Tu duci / Noi ducem cărțile la bibliotecă.»',
      items: [
        { q: 'Eu răspund / Tu ___ mereu la toate întrebările.', opts: ['răspunzi', 'răspunde', 'răspundi'], a: 'răspunzi' },
        { q: 'Voi spuneți / Ele ___ multe povești interesante.', opts: ['spun', 'spune', 'spunem'], a: 'spun' },
        { q: 'Noi credem / Voi ___ în legenda lui Dracula?', opts: ['credeți', 'credem', 'crede'], a: 'credeți' },
        { q: 'El vrea / Ei ___ un ceai fierbinte.', opts: ['vor', 'vrea', 'vreau'], a: 'vor' },
        { q: 'Eu nu înțeleg / Noi ___ toate cuvintele din limba română.', opts: ['înțelegem', 'înțeleg', 'înțelegeți'], a: 'înțelegem' },
        { q: 'Tu duci / Noi ___ cărțile la bibliotecă.', opts: ['ducem', 'duc', 'duceți'], a: 'ducem' },
      ] },
    { id: 'putea', type: 'choice', title: 'a putea + инфинитив',
      help: 'Из учебника (ov1, U6, упр. 19): «Maria poate vorbi bine românește.»',
      items: [
        { q: 'Studenții ___ alege cursul de limba română.', opts: ['pot', 'poate', 'putem'], a: 'pot' },
        { q: 'Profesoara ___ organiza o excursie în Dobrogea.', opts: ['poate', 'pot', 'poți'], a: 'poate' },
        { q: 'Noi ___ căuta pe internet imagini din Delta Dunării.', opts: ['putem', 'puteți', 'pot'], a: 'putem' },
        { q: 'Mâine, tu ___ merge la Muzeul de Artă populară.', opts: ['poți', 'poate', 'pot'], a: 'poți' },
        { q: 'Claudia și Roberta ___ începe un curs de dans.', opts: ['pot', 'poate', 'puteți'], a: 'pot' },
      ] },
    { id: 'place', type: 'choice', opts: ['place', 'plac'], title: 'place или plac?',
      help: 'Что нравится — одно (place) или много (plac)? Из учебника (ov1, U6) и Tatoeba.',
      items: [
        { q: 'Îmi ___ pizza.', a: 'place' },
        { q: 'Îmi ___ copiii.', a: 'plac' },
        { q: 'Nu îmi ___ mâncarea românească.', a: 'place' },
        { q: 'Îmi ___ alunele, fructele, legumele.', a: 'plac' },
        { q: 'Îmi ___ colegii de grupă.', a: 'plac' },
        { q: 'Îți ___ muzica?', a: 'place' },
        { q: 'Ce sporturi îți ___?', a: 'plac' },
        { q: 'Îmi ___ basmele.', a: 'plac' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (спектакль)',
      help: 'Утверждения из учебника (ov1, U6, упр. 25).',
      items: [
        { q: 'Facultatea de Litere organizează un spectacol cu studenții. — ___', a: 'fals' },
        { q: 'Studenții străini intră în sală și ocupă locurile din spate. — ___', a: 'fals' },
        { q: 'Studenții filmează evenimentul. — ___', a: 'adevărat' },
        { q: 'Studenții străini pun întrebări despre Facultatea de Arte. — ___', a: 'fals' },
        { q: 'Nimeni nu știe ce spectacol organizează studenții anul viitor. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Из учебника (ov1, U6, упр. 36) и Tatoeba.',
      items: [
        { words: ['Toți', 'putem', 'vorbi', 'acum', 'puțin', 'românește.'], a: 'Toți putem vorbi acum puțin românește.' },
        { words: ['Nu-mi', 'place', 'muzica', 'clasică.'], a: 'Nu-mi place muzica clasică.' },
        { words: ['Ei', 'vând', 'pește', 'și', 'carne.'], a: 'Ei vând pește și carne.' },
        { words: ['Astăzi', 'rămân', 'acasă.'], a: 'Astăzi rămân acasă.' },
        { words: ['Îți', 'place', 'să', 'dansezi?'], a: 'Îți place să dansezi?' },
      ] },
  ],

  sentences: [
    ['Я вижу дом.', 'Văd o casă.'],
    ['Ты видишь человека?', 'Vezi un om?'],
    ['Можешь войти.', 'Poți intra.'],
    ['Можно закурить?', 'Pot fuma?'],
    ['Хочешь чаю?', 'Vrei un ceai?'],
    ['Ты пьёшь воду?', 'Bei apă?'],
    ['Мне нравится зима.', 'Îmi place iarna.'],
    ['Мне нравятся дети.', 'Îmi plac copiii.'],
    ['Мне это не нравится.', 'Nu-mi place asta.'],
    ['Тебе нравится музыка?', 'Îți place muzica?'],
    ['Тебе нравится танцевать?', 'Îți place să dansezi?'],
    ['Что ты делаешь?', 'Ce faci?'],
    ['Он пишет письмо.', 'El scrie o scrisoare.'],
    ['Я не понимаю.', 'Nu înțeleg.'],
    ['Они не понимают.', 'Ei nu înțeleg.'],
    ['Я тебе верю.', 'Te cred.'],
    ['Открой дверь.', 'Deschide ușa.'],
    ['Сегодня я остаюсь дома.', 'Astăzi rămân acasă.'],
    ['Я продаю свою машину.', 'Îmi vând mașina.'],
    ['Идёт снег.', 'Cade zăpadă.'],
    ['Сожалею!', 'Îmi pare rău!'],
  ],
});
