/* Урок 30 · по учебнику ov2 U2 «Constanța — trecut și prezent» (словообразование; парные конструкции atât… cât și, cu cât… cu atât, atât de… încât). */
COURSE.lesson({
  id: 'L30',
  num: 30,
  title: 'Словообразование. Парные конструкции',
  intro: 'Зная корень, можно понять десяток слов: <i>fericit → <b>ne</b>fericit</i>, <i>a veni → a <b>re</b>veni</i>, <i>a face → a <b>des</b>face</i>, <i>a scrie → scri<b>itor</b></i>, <i>adânc → adânc<b>ime</b></i>, <i>aur → aur<b>iu</b></i>, <i>român → român<b>esc</b></i>. И конструкции для связной речи: <i>atât… cât și</i>, <i>cu cât… cu atât</i>, <i>atât de… încât</i>. Это последний урок B1. Тема — Констанца.',

  grammar: `
<h3 class="sub">1. Приставки</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>ne- (не-)</th><td>fericit → <b>ne</b>fericit, sigur → <b>ne</b>sigur, înțeles → <b>ne</b>înțeles</td></tr>
    <tr><th>in-, im-, a- (не-)</th><td>adecvat → <b>in</b>adecvat, posibil → <b>im</b>posibil, normal → <b>a</b>normal</td></tr>
    <tr><th>re- (пере-, снова)</th><td>a citi → a <b>re</b>citi, a veni → a <b>re</b>veni, a porni → a <b>re</b>porni</td></tr>
    <tr><th>des-, dez-, de- (раз-)</th><td>a face → a <b>des</b>face, a lega → a <b>dez</b>lega, a bloca → a <b>de</b>bloca</td></tr>
  </tbody>
</table>

<h3 class="sub">2. Суффиксы</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>-tor (кто делает)</th><td>a munci → munci<b>tor</b>, a scrie → scrii<b>tor</b>, a citi → citi<b>tor</b>, a vinde → vânză<b>tor</b></td></tr>
    <tr><th>-ist (профессия)</th><td>pian → pian<b>ist</b>, fotbal → fotbal<b>ist</b>, economie → econom<b>ist</b></td></tr>
    <tr><th>-ar (ремесло)</th><td>pește → pesc<b>ar</b></td></tr>
    <tr><th>-ime (размер)</th><td>mare → măr<b>ime</b>, lung → lung<b>ime</b>, adânc → adânc<b>ime</b>, înalt → înălț<b>ime</b></td></tr>
    <tr><th>-iu (цвет)</th><td>aur → aur<b>iu</b>, argint → argint<b>iu</b>, portocală → portocal<b>iu</b></td></tr>
    <tr><th>-esc (-ский)</th><td>român → român<b>esc</b>, prieten → prieten<b>esc</b>, turc → turc<b>esc</b></td></tr>
    <tr><th>-ean (житель)</th><td>Constanța → constănț<b>ean</b>, Moldova → moldov<b>ean</b></td></tr>
    <tr><th>-uț, -ică, -el (уменьш.)</th><td>drag → drăg<b>uț</b>, fată → fet<b>iță</b>, copil → copil<b>aș</b></td></tr>
  </tbody>
</table>
<p class="cmp">Прилагательные на <i>-esc</i>: ж. р. <i>-ească</i>, мн. <i>-ești</i>: <i>un restaurant românesc, o operetă românească, tradiții românești</i>.</p>

<h3 class="sub">3. Парные конструкции</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>как… так и</th><td><b>atât</b> pentru constănțeni, <b>cât și</b> pentru turiști</td></tr>
    <tr><th>не только… но и</th><td><b>nu numai</b> engleză, <b>ci și</b> franceză</td></tr>
    <tr><th>чем… тем</th><td><b>Cu cât</b> înveți mai mult, <b>cu atât</b> ești mai sigur pe tine.</td></tr>
    <tr><th>с одной… с другой</th><td><b>Pe de o parte</b>… <b>pe de altă parte</b>…</td></tr>
    <tr><th>хотя… всё же</th><td><b>Cu toate că</b> plouă, <b>totuși</b> mergem la plimbare.</td></tr>
    <tr><th>так… что</th><td>Era <b>așa de</b> zgomotos <b>încât</b> n-am putut vorbi.</td></tr>
  </tbody>
</table>
`,

  words: [
    { group: 'Констанца', items: [
      ['un port – două porturi', 'порт'],
      ['o plajă – două plaje', 'пляж', 'Încotro e plaja?', 'Где пляж?', 'T6561576'],
      ['o faleză – două faleze', 'набережная (на скалистом берегу)'],
      ['o statuie – două statui', 'статуя', 'Statuia exprimă libertate.', 'Статуя выражает свободу.', 'T8612338'],
      ['un muzeu – două muzee', 'музей', 'Ei sunt în muzeu.', 'Они в музее.', 'T10306750'],
      ['un negustor – doi negustori', 'купец, торговец', 'El era fiul unui negustor bogat.', 'Он был сыном богатого купца.', 'T7058567'],
      ['o stațiune – două stațiuni', 'курорт'],
      ['o scoică – două scoici', 'ракушка'],
      ['un val – două valuri', 'волна'],
      ['un far – două faruri', 'маяк; фара'],
      ['o colonie – două colonii', 'колония'],
      ['un împărat – doi împărați', 'император'],
      ['o cale ferată', 'железная дорога'],
      ['o priveliște – două priveliști', 'вид, пейзаж'],
      ['un trecător – doi trecători', 'прохожий'],
      ['a stăpâni (stăpânesc)', 'владеть, господствовать'],
      ['a se întinde (se întinde)', 'простираться'],
    ]},
    { group: 'Производные слова', items: [
      ['nefericit, nefericită', 'несчастный', 'Tom arăta nefericit.', 'Том выглядел несчастным.', 'T7478798'],
      ['nesigur, nesigură', 'неуверенный', 'Tom pare nesigur.', 'Том выглядит неуверенным.', 'T6914667'],
      ['imposibil, imposibilă', 'невозможный', 'Imposibil!', 'Невозможно!', 'T4209809'],
      ['inutil, inutilă', 'бесполезный', 'Este complet inutil.', 'Это совершенно бесполезно.', 'T11586273'],
      ['a reveni (revin)', 'возвращаться', 'Revin în câteva minute.', 'Я вернусь через несколько минут.', 'T1136664'],
      ['a reciti (recitesc)', 'перечитывать'],
      ['a desface (desfac)', 'развязывать, раскрывать'],
      ['a dezlega (dezleg)', 'развязывать; разгадывать'],
      ['un scriitor – doi scriitori', 'писатель', 'Nu sunt scriitor.', 'Я не писатель.', 'T13978400'],
      ['un cititor – doi cititori', 'читатель'],
      ['un muncitor – doi muncitori', 'рабочий', 'Eu sunt un muncitor.', 'Я рабочий.', 'T12031199'],
      ['un vânzător – doi vânzători', 'продавец', 'Tom nu este vânzător.', 'Том не продавец.', 'T8979781'],
      ['un pianist – doi pianiști', 'пианист', 'Tom nu este pianist.', 'Том не пианист.', 'T8961104'],
      ['un fotbalist – doi fotbaliști', 'футболист', 'Tom este fotbalist.', 'Том — футболист.', 'T11087961'],
      ['o lungime – două lungimi', 'длина', 'Podul are o lungime de 100 de metri.', 'Длина моста — 100 метров.', 'T5301930'],
      ['o înălțime – două înălțimi', 'высота; рост', 'Tom și Mary au aproape aceeași înălțime.', 'Том и Мэри почти одного роста.', 'T5252604'],
      ['o mărime – două mărimi', 'размер', 'Ai o mărime mai mare pentru asta?', 'У вас есть это размером больше?', 'T7576580'],
      ['o adâncime – două adâncimi', 'глубина'],
      ['auriu, aurie', 'золотистый'],
      ['portocaliu, portocalie', 'оранжевый', 'Culoarea mea preferată este portocaliu.', 'Мой любимый цвет — оранжевый.', 'T8732129'],
      ['românesc, românească', 'румынский', 'Eu sunt aproape de un restaurant românesc.', 'Я рядом с румынским рестораном.', 'T12071584'],
      ['drăguț, drăguță', 'милый', 'Ce drăguț!', 'Как мило!', 'T6824663'],
      ['cu cât… cu atât', 'чем… тем', 'Cu cât avem mai multe, cu atât ne dorim mai mult.', 'Чем больше у нас есть, тем больше хочется.', 'T12353016'],
      ['atât de… încât', 'так… что', 'Era așa de zgomotos încât n-am putut vorbi.', 'Было так шумно, что мы не могли говорить.', 'T10559978'],
    ]},
  ],

  texts: [
    { title: 'Constanța — trecut și prezent (Констанца: прошлое и настоящее)', src: ['ov2', 'U2, упр. 1'],
      task: 'Найди atât… cât și, nu numai… ci și, atât de… încât. Как назывался город раньше? Что можно делать в Мамае?',
      paras: [
        ['Când ajungi la malul Mării Negre, trebuie să vizitezi și Constanța, unul dintre cele mai vechi orașe de pe teritoriul României, aflat în partea de sud-est a țării, într-o zonă mixtă de lagună, deal și câmpie.',
          'Когда доберёшься до берега Чёрного моря, обязательно посети Констанцу — один из древнейших городов на территории Румынии, расположенный на юго-востоке страны, в смешанной зоне лагун, холмов и равнин.'],
        ['Istoria spune că în anul 657 î.e.n., pe locul actualei peninsule din zona Cazinoului s-a format o colonie grecească, numită Tomis. Mai târziu, polisul grecesc a fost cucerit de romani, iar numele orașului a devenit Constantiana după numele surorii împăratului roman Constantin cel Mare.',
          'История гласит, что в 657 году до н. э. на месте нынешнего полуострова у Казино возникла греческая колония Томис. Позже греческий полис завоевали римляне, и город стал называться Константиана — по имени сестры римского императора Константина Великого.'],
        ['Astăzi, orașul este unul cosmopolit cu multe etnii ce trăiesc într-o bună înțelegere. Atracțiile de tot felul nu lipsesc, iar turistul nu se plictisește aici niciodată.',
          'Сегодня это космополитичный город, где в согласии живут многие народы. Развлечений всякого рода хватает, и турист здесь никогда не скучает.'],
        ['Falezele Constanței sunt cele mai îndrăgite locuri de promenadă, atât pentru constănțeni, cât și pentru turiști. Oamenii pot vedea aici Cazinoul, Acvariul, Farul genovez și pot admira vapoarele și priveliștea oferită de valurile mării.',
          'Набережные Констанцы — самые любимые места для прогулок как у жителей, так и у туристов. Здесь можно увидеть Казино, Аквариум, Генуэзский маяк и полюбоваться кораблями и видом на морские волны.'],
        ['În stațiunea Mamaia turiștii găsesc nu numai magazine, restaurante și cafenele, ci și cluburi selecte cu muzică pentru toate gusturile. În fiecare an, în Constanța și Mamaia au loc numeroase festivaluri și concerte în aer liber. Este atât de frumoasă atmosfera, încât vei dori să te întorci mereu aici.',
          'На курорте Мамая туристы найдут не только магазины, рестораны и кафе, но и элитные клубы с музыкой на любой вкус. Каждый год в Констанце и Мамае проходят многочисленные фестивали и концерты под открытым небом. Атмосфера так прекрасна, что захочется возвращаться сюда снова и снова.'],
      ],
      notes: [
        ['î.e.n. (înaintea erei noastre)', 'до н. э.'],
        ['într-o bună înțelegere', 'в согласии'],
        ['de tot felul', 'всякого рода'],
        ['constănțeni', 'жители Констанцы'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'pref', type: 'choice', title: 'Приставка',
      help: 'Пары слов из учебника (ov2, U2, «Formarea cuvintelor»).',
      items: [
        { q: 'fericire → ___ (несчастье)', opts: ['nefericire', 'refericire', 'desfericire'], a: 'nefericire' },
        { q: 'a citi → ___ (перечитать)', opts: ['a reciti', 'a neciti', 'a desciti'], a: 'a reciti' },
        { q: 'a face → ___ (развязать, разобрать)', opts: ['a desface', 'a reface', 'a neface'], a: 'a desface' },
        { q: 'a lega → ___ (развязать)', opts: ['a dezlega', 'a relega', 'a nelega'], a: 'a dezlega' },
        { q: 'a bloca → ___ (разблокировать)', opts: ['a debloca', 'a rebloca', 'a nebloca'], a: 'a debloca' },
        { q: 'adecvat → ___ (неподходящий)', opts: ['inadecvat', 'neadecvat', 'readecvat'], a: 'inadecvat' },
        { q: 'normal → ___ (ненормальный)', opts: ['anormal', 'innormal', 'renormal'], a: 'anormal' },
      ] },
    { id: 'suf', type: 'choice', title: 'Суффикс',
      help: 'Пары слов из учебника (ov2, U2, «Formarea cuvintelor»).',
      items: [
        { q: 'a munci → ___', opts: ['muncitor', 'muncist', 'muncime'], a: 'muncitor' },
        { q: 'a citi → ___', opts: ['cititor', 'citist', 'citesc'], a: 'cititor' },
        { q: 'vioară → ___', opts: ['violonist', 'viorar', 'vioritor'], a: 'violonist' },
        { q: 'lat → ___ (ширина)', opts: ['lățime', 'latiu', 'latist'], a: 'lățime' },
        { q: 'adânc → ___ (глубина)', opts: ['adâncime', 'adânciu', 'adâncitor'], a: 'adâncime' },
        { q: 'argint → ___ (серебристый)', opts: ['argintiu', 'argintesc', 'argintime'], a: 'argintiu' },
        { q: 'turc → ___ (турецкий)', opts: ['turcesc', 'turciu', 'turcist'], a: 'turcesc' },
      ] },
    { id: 'struct', type: 'choice', title: 'Парные конструкции',
      help: 'Примеры из учебника (ov2, U2, «Structuri lexicale») и Tatoeba.',
      items: [
        { q: 'Îi place atât la munte, ___ la mare.', opts: ['cât și', 'ci și', 'cu atât'], a: 'cât și' },
        { q: 'Cumpăr nu numai fructe, ___ legume.', opts: ['ci și', 'cât și', 'încât'], a: 'ci și' },
        { q: 'Cu cât înveți mai mult, ___ ești mai sigur pe tine.', opts: ['cu atât', 'cât și', 'totuși'], a: 'cu atât' },
        { q: 'Cu toate că plouă, ___ mergem la plimbare.', opts: ['totuși', 'încât', 'ci și'], a: 'totuși' },
        { q: 'Este așa de frumos afară, ___ nu pot sta în casă.', opts: ['încât', 'cât și', 'cu atât'], a: 'încât' },
        { q: 'El poate vorbi nu numai engleză ___ franceză.', opts: ['ci și', 'cât și', 'încât'], a: 'ci și' },
        { q: 'Căldura era așa de intensă ___ am leșinat.', opts: ['încât', 'cu atât', 'totuși'], a: 'încât' },
      ] },
    { id: 'gen', type: 'choice', opts: ['lungimea', 'mărime', 'adâncimea', 'grosime', 'vechimea'], title: 'Существительное на -ime',
      help: 'Из учебника (ov2, U2, упр. 9).',
      items: [
        { q: 'Pe toată ___ râului, în stânga și în dreapta se găsesc flori albastre și galbene.', a: 'lungimea' },
        { q: 'Flori albastre și galbene de ___ medie.', a: 'mărime' },
        { q: '___ apei nu este mare și poți trece pe partea cealaltă cu ușurință.', opts: ['Lungimea', 'Adâncimea', 'Vechimea'], a: 'Adâncimea' },
        { q: 'Arbori seculari, cu trunchiul de o ___ considerabilă.', a: 'grosime' },
        { q: 'Puteți afla mai multe informații despre ___ orașului Constanța de la Muzeul Național de Istorie și Arheologie.', a: 'vechimea' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Cu cât', 'avem mai multe,', 'cu atât', 'ne dorim mai mult.'], a: 'Cu cât avem mai multe, cu atât ne dorim mai mult.' },
        { words: ['Era', 'așa de zgomotos', 'încât', 'n-am putut vorbi.'], a: 'Era așa de zgomotos încât n-am putut vorbi.' },
        { words: ['Scriu recenzii', 'nu numai despre filme,', 'ci și', 'despre desene animate.'], a: 'Scriu recenzii nu numai despre filme, ci și despre desene animate.' },
      ] },
  ],

  sentences: [
    ['Том выглядел несчастным.', 'Tom arăta nefericit.'],
    ['Невозможно!', 'Imposibil!'],
    ['Это бесполезно!', 'Este inutil!'],
    ['Это было действительно необходимо?', 'A fost chiar necesar?'],
    ['Я вернусь.', 'Revin.'],
    ['Мои родители вернутся через две недели.', 'Părinții mei revin în două săptămâni.'],
    ['Он сказал, что вернётся.', 'A zis că va reveni.'],
    ['Открой глаза!', 'Deschide ochii!'],
    ['Разбирайся сам!', 'Descurcă-te!'],
    ['Я не писатель.', 'Nu sunt scriitor.'],
    ['Сантиметр — единица длины.', 'Centimetrul este o unitate de lungime.'],
    ['Длина этой реки — 500 миль.', 'Acest râu are o lungime de 500 de mile.'],
    ['Том примерно моего роста.', 'Tom este cam de aceeași înălțime ca mine.'],
    ['Моё имя румынское, а его — американское.', 'Numele meu este românesc, al lui e american.'],
    ['Первая румынская оперетта была поставлена в Яссах в 1848 году.', 'Prima operetă românească a fost jucată la Iași în 1848.'],
    ['Чем выше давление, тем выше температура.', 'Cu cât este mai mare presiunea, cu atât este mai mare temperatura.'],
    ['Я так рад, что ты смог прийти.', 'Sunt așa de bucuros că ai reușit.'],
    ['Я не настолько уверен, что это был несчастный случай.', 'Nu sunt atât de sigur că a fost un accident.'],
    ['Я пойду на пляж.', 'Eu voi merge la plajă.'],
    ['Перед мостом стоит статуя.', 'În fața podului stă o statuie.'],
  ],
});
