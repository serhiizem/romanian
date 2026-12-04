/* Урок 9 · по учебнику ov1 U8 «De cumpărat» (конъюнктив, повелительное для «вы», продукты, рынок, супермаркет). */
COURSE.lesson({
  id: 'L09',
  num: 9,
  title: 'Конъюнктив. Повелительное (вы)',
  intro: 'В румынском почти нет «хочу пойти» с инфинитивом — говорят «хочу, чтобы я пошёл»: <i>vreau <b>să</b> merg</i>. Эта форма — <b>конъюнктив</b>: <i>să</i> + почти то же, что настоящее время. Она нужна после <i>vreau, pot, trebuie, hai, e bine</i>… Плюс просьбы к «вы»: <i>Luați! Intrați! Așteptați puțin!</i> Тема — рынок и супермаркет.',

  grammar: `
<h3 class="sub">1. Конъюнктив = să + настоящее время</h3>
<p>Для eu, tu, noi, voi конъюнктив совпадает с настоящим временем. Меняется только <b>3-е лицо</b> (el/ea и ei/ele — одна форма):</p>
<table class="rule small conj1">
  <thead><tr><th></th><th>a mânca (-a)</th><th>a face (-e)</th><th>a citi (-i)</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>să mănânc</td><td>să fac</td><td>să citesc</td></tr>
    <tr><th>tu</th><td>să mănânci</td><td>să faci</td><td>să citești</td></tr>
    <tr><th>el / ea</th><td>să mănânc<b>e</b></td><td>să fac<b>ă</b></td><td>să citeasc<b>ă</b></td></tr>
    <tr><th>noi</th><td>să mâncăm</td><td>să facem</td><td>să citim</td></tr>
    <tr><th>voi</th><td>să mâncați</td><td>să faceți</td><td>să citiți</td></tr>
    <tr><th>ei / ele</th><td>să mănânc<b>e</b></td><td>să fac<b>ă</b></td><td>să citeasc<b>ă</b></td></tr>
  </tbody>
</table>
<ul>
  <li>Правило учебника: у глаголов на -a и -î окончание 3-го лица <b>-ă → -e</b> (<i>el mănâncă → să mănânce; el lucrează → să lucreze; el urcă → să urce</i>); у глаголов на -e, -ea, -i — <b>-e → -ă</b> (<i>el face → să facă; el merge → să meargă; el citește → să citească</i>).</li>
  <li>Неправильные: <i>a fi → să fiu, să fii, să fie, să fim, să fiți, să fie</i>; <i>a avea → să am, să ai, să aibă, să avem, să aveți, să aibă</i>; <i>a da / a sta → să dea / să stea; a lua → să ia; a bea → să bea; a ști → să știe; a scrie → să scrie</i>.</li>
</ul>
<p>Полные таблицы — на странице <a href="conj.html?t=subj">Спряжение → Conjunctiv</a>.</p>

<h3 class="sub">2. Когда нужен să</h3>
<ul>
  <li>После второго глагола: <i>Pot să merg în parc. Trebuie să muncim. Vrei să cumperi fructe? Știu să vorbesc.</i> (<i>a putea</i> можно и с инфинитивом: <i>Pot merge = Pot să merg</i>.)</li>
  <li>После безличных выражений: <i>E bine să stai în casă. E interzis să fumați. Nu e ușor să lucrezi singur.</i></li>
  <li>После <i>a avea</i> + сущ.: <i>Nu avem timp să mergem la mall. Avem chef să ascultăm muzică.</i></li>
  <li>Как призыв: <i>Să plecăm repede! <b>Hai să</b> alergăm!</i> — Давай(те)…!</li>
</ul>
<p class="cmp"><i>Trebuie</i> не меняется по лицам: <i>trebuie să plec, trebuie să pleci, trebuie să plecăm</i> — лицо видно по второму глаголу.</p>

<h3 class="sub">3. Повелительное для «вы» = форма voi</h3>
<p>Просьба к нескольким людям или вежливая к одному — это просто форма <i>voi</i> настоящего времени: <i>Luați! Intrați! Veniți cu noi! Așteptați puțin! Poftiți!</i> Отрицание: <i>Nu fumați!</i> (Форма для «ты» сложнее — урок 23.)</p>
`,

  words: [
    { group: 'Нужные глаголы', items: [
      ['trebuie să…', 'надо, нужно, должен', 'Trebuie să plec.', 'Мне надо идти.', 'T3113253'],
      ['hai să…', 'давай(те)…', 'Hai să începem!', 'Давайте начнём!', 'T8764756'],
      ['a costa (costă)', 'стоить', 'Cât costă un măr?', 'Сколько стоит яблоко?', 'T5349476'],
      ['a găti (gătesc)', 'готовить (еду)', 'Ce gătiți?', 'Что вы готовите?', 'T584006'],
      ['a încerca (încerc)', 'пробовать, пытаться', 'Hai să încercăm.', 'Давай попробуем.', 'T5024493'],
      ['a ajuta (ajut)', 'помогать', 'Hai să te ajut.', 'Давай я тебе помогу.', 'T6066290'],
      ['a spera (sper)', 'надеяться'],
      ['a prefera (prefer)', 'предпочитать'],
    ]},
    { group: 'На рынке', items: [
      ['un fruct – două fructe', 'фрукт', 'Nu mănânc fructe.', 'Я не ем фрукты.', 'T8427948'],
      ['un măr – două mere', 'яблоко', 'Nu-ți plac merele?', 'Ты не любишь яблоки?', 'T6542200'],
      ['o pară – două pere', 'груша'],
      ['o prună – două prune', 'слива', 'Aceste prune sunt coapte.', 'Эти сливы спелые.', 'T5406402'],
      ['un strugure – doi struguri', 'виноград (ягода); struguri — виноград'],
      ['o lămâie – două lămâi', 'лимон'],
      ['o portocală – două portocale', 'апельсин', 'Sunt niște portocale pe masă.', 'На столе есть несколько апельсинов.', 'T4211103'],
      ['o roșie – două roșii', 'помидор', 'Eu mănânc roșii.', 'Я ем помидоры.', 'T8618160'],
      ['un cartof – doi cartofi', 'картофель', 'Taie cartofii.', 'Нарежь картошку.', 'T11103145'],
      ['o ceapă – două cepe', 'лук'],
      ['un castravete – doi castraveți', 'огурец', 'Ea ura castraveții.', 'Она ненавидела огурцы.', 'T12085118'],
      ['proaspăt, proaspătă', 'свежий (мн. proaspeți, proaspete)'],
      ['un preț – două prețuri', 'цена', 'Prețurile sunt mari.', 'Цены высокие.', 'T706032'],
      ['un kilogram', 'килограмм (kg)', 'Acela costă 1,5 euro fiecare kilogram.', 'Это стоит 1,5 евро за килограмм.', 'T4316557'],
      ['un gram – două grame', 'грамм', 'Am luat câteva mere verzi, 1 kg de struguri, 4 pere, 1/2 kg de prune, 500 de grame de zmeură și o caserolă de mure.', 'Я взяла несколько зелёных яблок, 1 кг винограда, 4 груши, полкило слив, 500 граммов малины и контейнер ежевики.'],
      ['un litru – doi litri', 'литр'],
      ['o sticlă – două sticle', 'бутылка'],
      ['un pachet – două pachete', 'пачка, пакет'],
      ['un leu – doi lei', 'лей (деньги); лев', 'Poftiți 20 de lei, păstrați restul!', 'Вот 20 леев, сдачи не надо!'],
      ['un ban – doi bani', 'бань (1/100 лея); bani — деньги'],
      ['un rest', 'сдача; остаток', 'Poftiți restul.', 'Вот ваша сдача.', 'T5172869'],
      ['o listă – două liste', 'список', 'Fă o listă.', 'Составь список.', 'T8433831'],
      ['o sacoșă – două sacoșe', 'сумка для покупок'],
    ]},
    { group: 'В супермаркете', items: [
      ['o pâine – două pâini', 'хлеб; буханка', 'Nu mai avem pâine.', 'У нас больше нет хлеба.', 'T11951188'],
      ['lapte (ср.)', 'молоко', 'Beau lapte.', 'Я пью молоко.', 'T3655931'],
      ['brânză (ж.)', 'сыр, брынза', 'Îmi place brânza.', 'Я люблю сыр.', 'T2152880'],
      ['carne (ж.)', 'мясо', 'Carnea este ieftină.', 'Мясо дешёвое.', 'T11512574'],
      ['un pește – doi pești', 'рыба', 'Vreți pește?', 'Хотите рыбы?', 'T2639134'],
      ['un ou – două ouă', 'яйцо', 'Am mâncat ouă.', 'Мы ели яйца.', 'T4831996'],
      ['zahăr (ср.)', 'сахар', 'Noi nu avem zahăr.', 'У нас нет сахара.', 'T1118254'],
      ['sare (ж.)', 'соль', 'Piper sau sare?', 'Перец или соль?', 'T11650071'],
      ['ulei (ср.)', 'масло (растительное)', 'Uleiul este scump.', 'Масло дорогое.', 'T11956222'],
      ['orez (ср.)', 'рис', 'Ai uitat de orez.', 'Ты забыл про рис.', 'T12198758'],
      ['o supă – două supe', 'суп', 'Supa este rece.', 'Суп холодный.', 'T3672232'],
      ['o salată – două salate', 'салат', 'Ei îi place salata de cartofi.', 'Она любит картофельный салат.', 'T3709908'],
    ]},
  ],

  texts: [
    { title: 'La piață (На рынке)', src: ['ov1', 'U8, упр. 2'],
      task: 'Найди формы конъюнктива (să + глагол) и повелительного (-ți!).',
      paras: [
        ['Pierre și Daniela vor să pregătească o petrecere pentru prietenii lor. Ei merg la piața din centru, pentru că acolo găsesc întotdeauna legume și fructe proaspete, la prețuri bune. Doi dintre invitați sunt vegetarieni și pentru ei gătesc numai salate și preparate din legume. Pierre face mereu o listă de cumpărături pentru că este bine organizat.',
          'Пьер и Даниэла хотят устроить вечеринку для друзей. Они идут на рынок в центре, потому что там всегда есть свежие овощи и фрукты по хорошим ценам. Двое гостей — вегетарианцы, и для них они готовят только салаты и блюда из овощей. Пьер всегда составляет список покупок, потому что он хорошо организован.'],
        ['Pierre: — Bună ziua! Vânzătoarea: — Bună ziua! Ce doriți? Avem de toate pentru toți. Pierre: — Am aici o listă lungă. Poftiți! Vânzătoarea: — Ooo! Sunteți în locul potrivit. Fructele și legumele noastre sunt proaspete. Sunt culese chiar azi de pe terenul propriu. Durează numai 10 minute până pun produsele în 3 sacoșe rezistente.',
          'Пьер: — Добрый день! Продавщица: — Добрый день! Что желаете? У нас всё для всех. Пьер: — У меня длинный список. Вот, пожалуйста! Продавщица: — О! Вы пришли по адресу. Наши фрукты и овощи свежие. Собраны прямо сегодня на нашем участке. Всего 10 минут — и я положу всё в 3 прочные сумки.'],
        ['Pierre: — Cât costă? Vânzătoarea: — 72 de lei și 40 de bani, dar puteți plăti numai 70 de lei. Sunteți un client simpatic și poate mai treceți pe la noi. Vă așteptăm cu drag! Pierre: — Mulțumesc! Vânzare bună!',
          'Пьер: — Сколько стоит? Продавщица: — 72 лея 40 баней, но можете заплатить только 70 леев. Вы симпатичный покупатель, может, ещё к нам заглянете. Ждём вас с радостью! Пьер: — Спасибо! Удачной торговли!'],
      ],
      notes: [
        ['să pregătească', 'конъюнктив 3-го лица от a pregăti: «чтобы они приготовили»'],
        ['de toate', 'всё что угодно'],
        ['cules, culeasă', 'собранный (урожай)'],
      ],
    },
    { title: 'La supermarket', src: ['ov1', 'U8, упр. 7'],
      task: 'Что покупает Пьер, а что Даниэла?',
      paras: [
        ['Daniela și Pierre vor să termine cumpărăturile începute de dimineață. Trebuie să ia mașina pentru că supermarketul este departe de casă și sacoșele sunt grele.',
          'Даниэла и Пьер хотят закончить покупки, начатые утром. Им нужно взять машину, потому что супермаркет далеко от дома, а сумки тяжёлые.'],
        ['Pierre: — Să împărțim munca și să terminăm mai repede! Daniela: — Eu merg să cumpăr pâinea, produsele din carne și pe cele din lapte. Pierre: — Eu cumpăr restul. Este bine să ai întotdeauna o listă pregătită.',
          'Пьер: — Давай разделим работу и закончим побыстрее! Даниэла: — Я пойду куплю хлеб, мясо и молочное. Пьер: — А я куплю остальное. Хорошо всегда иметь готовый список.'],
        ['Pierre este foarte organizat și aduce 2 cărucioare: unul pentru el și altul pentru Daniela. Mai întâi, pune în cărucior apa minerală, sticlele de vin, berea și sucurile, apoi merge la rafturile cu alimente de bază să ia ulei, zahăr, făină, cafea, ciocolată amară pentru prăjituri, un borcan de miere, un pachet de migdale, zahăr vanilat și esență de rom.',
          'Пьер очень организованный и берёт 2 тележки: одну себе, другую Даниэле. Сначала он кладёт в тележку минеральную воду, бутылки вина, пиво и соки, потом идёт к полкам с основными продуктами взять масло, сахар, муку, кофе, горький шоколад для пирожных, банку мёда, пачку миндаля, ванильный сахар и ромовую эссенцию.'],
        ['Daniela știe ce vrea să cumpere fără listă. Ea alege mai multe feluri de chifle proaspete și o pâine neagră feliată, din zona cu produse de panificație, apoi aleargă spre rafturile cu lactate, de unde ia 1 litru de lapte, o cutie de brânză dulce, 2 pachete de unt, smântână pentru frișcă, brânză telemea puțin sărată.',
          'Даниэла знает, что хочет купить, без списка. Она выбирает несколько видов свежих булочек и нарезанный чёрный хлеб в хлебном отделе, потом бежит к молочным полкам, откуда берёт литр молока, коробку творога, 2 пачки масла, сливки для взбивания и слегка солёную брынзу телемя.'],
        ['Pierre vine repede spre Daniela să o ajute și merg împreună spre casa de marcat. Așază toate produsele pe bandă. Daniela: — Plătesc eu acum, păstrez bonul și împărțim acasă cheltuielile. Fata scoate cardul din portofel și introduce PIN-ul. Între timp, Pierre pune cumpărăturile în sacoșe.',
          'Пьер быстро подходит к Даниэле, чтобы ей помочь, и они вместе идут к кассе. Выкладывают все продукты на ленту. Даниэла: — Я сейчас заплачу, сохраню чек, а дома поделим расходы. Девушка достаёт карту из кошелька и вводит ПИН. Тем временем Пьер складывает покупки в сумки.'],
      ],
      notes: [
        ['un cărucior – două cărucioare', 'тележка'],
        ['casa de marcat', 'касса'],
        ['unt', 'сливочное масло (ulei — растительное)'],
        ['brânză dulce', 'творог (букв. «сладкий сыр»)'],
      ],
    },
  ],

  dialogues: [
    { title: 'Ce ai în sacoșă?', src: ['ov1', 'U8, упр. 2 C'], lines: [
      ['Daniela', 'Ce faci, Pierre? Ai găsit toate legumele de pe listă?', 'Как дела, Пьер? Нашёл все овощи из списка?'],
      ['Pierre', 'Desigur. Dar tu ce ai în sacoșă?', 'Конечно. А у тебя что в сумке?'],
      ['Daniela', 'Am luat câteva mere verzi, 1 kg de struguri, 4 pere, 1/2 kg de prune, 500 de grame de zmeură și o caserolă de mure.', 'Я взяла несколько зелёных яблок, 1 кг винограда, 4 груши, полкило слив, 500 граммов малины и контейнер ежевики.'],
      ['Pierre', 'Uite, aici au pepeni verzi. Luăm și noi unul?', 'Смотри, тут арбузы. Возьмём один?'],
      ['Daniela', 'Nu putem duce așa multe. Data viitoare vreau să luăm și un dovleac mare pentru plăcintă. Știu o rețetă grozavă de la bunica.', 'Мы не унесём так много. В следующий раз хочу, чтобы мы взяли и большую тыкву для пирога. Я знаю отличный рецепт от бабушки.'],
      ['Pierre', 'După-amiază mergem la supermarket pentru alte cumpărături.', 'Днём пойдём в супермаркет за остальными покупками.'],
    ]},
  ],

  sets: [
    { id: 'subj3', type: 'choice', title: 'Конъюнктив 3-го лица',
      help: 'По образцу учебника (ov1, U8, упр. 12): a urca — (el) urcă — să urce.',
      items: [
        { q: 'a pleca — el pleacă — să ___', opts: ['plece', 'pleacă', 'plecă'], a: 'plece' },
        { q: 'a lucra — el lucrează — să ___', opts: ['lucreze', 'lucrează', 'lucră'], a: 'lucreze' },
        { q: 'a cumpăra — el cumpără — să ___', opts: ['cumpere', 'cumpără', 'cumpăre'], a: 'cumpere' },
        { q: 'a hotărî — el hotărăște — să ___', opts: ['hotărască', 'hotărăște', 'hotăre'], a: 'hotărască' },
        { q: 'a pune — el pune — să ___', opts: ['pună', 'pune', 'pun'], a: 'pună' },
        { q: 'a vorbi — el vorbește — să ___', opts: ['vorbească', 'vorbește', 'vorbe'], a: 'vorbească' },
        { q: 'a merge — el merge — să ___', opts: ['meargă', 'merge', 'mergă'], a: 'meargă' },
        { q: 'a veni — el vine — să ___', opts: ['vină', 'vine', 'vie'], a: 'vină' },
        { q: 'a avea — el are — să ___', opts: ['aibă', 'are', 'avă'], a: 'aibă' },
        { q: 'a fi — el este — să ___', opts: ['fie', 'fii', 'este'], a: 'fie' },
        { q: 'a da — el dă — să ___', opts: ['dea', 'dă', 'de'], a: 'dea' },
      ] },
    { id: 'pot', type: 'choice', title: 'pot + инфинитив → pot să + конъюнктив',
      help: 'Из учебника (ov1, U8, упр. 13): «Pot merge cu autobuzul. → Pot să merg cu autobuzul.»',
      items: [
        { q: 'Putem lucra 8 ore în fiecare zi. → Putem să ___ 8 ore în fiecare zi.', opts: ['lucrăm', 'lucreze', 'lucra'], a: 'lucrăm' },
        { q: 'Poate vorbi bine în limba română. → Poate să ___ bine în limba română.', opts: ['vorbească', 'vorbește', 'vorbesc'], a: 'vorbească' },
        { q: 'Pot cumpăra eu pâine pentru cină. → Pot să ___ eu pâine pentru cină.', opts: ['cumpăr', 'cumpere', 'cumpără'], a: 'cumpăr' },
        { q: 'Poți folosi castraveți proaspeți pentru salată. → Poți să ___ castraveți proaspeți.', opts: ['folosești', 'folosească', 'folosi'], a: 'folosești' },
        { q: 'Ei nu pot găti prăjituri cu frișcă. → Ei nu pot să ___ prăjituri cu frișcă.', opts: ['gătească', 'gătesc', 'găti'], a: 'gătească' },
        { q: 'Ele pot hotărî la ce restaurant merg. → Ele pot să ___ la ce restaurant merg.', opts: ['hotărască', 'hotărăsc', 'hotărî'], a: 'hotărască' },
      ] },
    { id: 'fi', type: 'choice', title: 'să fiu, să fii, să fie…',
      help: 'Из учебника (ov1, U8, упр. 14): формы a fi в конъюнктиве.',
      items: [
        { q: 'Vreau să ___ inginer.', opts: ['fiu', 'fii', 'fie'], a: 'fiu' },
        { q: 'Mama nu poate să ___ mâine la gară.', opts: ['fie', 'fiu', 'fim'], a: 'fie' },
        { q: 'Alexandra și Leila vor să ___ mereu elegante.', opts: ['fie', 'fim', 'fiți'], a: 'fie' },
        { q: 'Studenții trebuie să ___ prezenți la cursuri.', opts: ['fie', 'fiți', 'fiu'], a: 'fie' },
        { q: 'E bine să ___ atenți la cursuri.', opts: ['fiți', 'fiu', 'fie'], a: 'fiți', note: 'Можно и să fim / să fie — смотря о ком речь; здесь — к «вы».' },
        { q: 'Voi sperați să ___ pe plajă vara viitoare.', opts: ['fiți', 'fim', 'fie'], a: 'fiți' },
      ] },
    { id: 'imp', type: 'choice', title: 'Просьба к «вы»',
      help: 'Из диалогов учебника (ov1, U5, U8): повелительное = форма voi.',
      items: [
        { q: 'Desigur, ___! (a urca)', opts: ['urcați', 'urcă', 'urcăm'], a: 'urcați' },
        { q: '___ 20 de lei, păstrați restul! (a pofti)', opts: ['Poftiți', 'Poftește', 'Poftim'], a: 'Poftiți' },
        { q: '___ produsele frumos ambalate de la casă! (a lua)', opts: ['Luați', 'Ia', 'Luăm'], a: 'Luați' },
        { q: '___ puțin să facem un pachet special! (a aștepta)', opts: ['Așteptați', 'Așteaptă', 'Așteptăm'], a: 'Așteptați' },
        { q: '___ cu noi. (a veni)', opts: ['Veniți', 'Vin', 'Venim'], a: 'Veniți' },
      ] },
    { id: 'odd', type: 'choice', title: 'Лишнее слово',
      help: 'Из учебника (ov1, U8, упр. 9).',
      items: [
        { q: 'ulei, orez, portocală, făină → ___', opts: ['portocală', 'ulei', 'orez'], a: 'portocală' },
        { q: 'castravete, sare, cartof, roșie → ___', opts: ['sare', 'cartof', 'roșie'], a: 'sare' },
        { q: 'piper, sare, muștar, mașină → ___', opts: ['mașină', 'piper', 'sare'], a: 'mașină' },
        { q: 'a mânca, a bea, a gusta, a desena → ___', opts: ['a desena', 'a bea', 'a gusta'], a: 'a desena' },
        { q: 'unt, ceapă, lapte, iaurt → ___', opts: ['ceapă', 'unt', 'lapte'], a: 'ceapă' },
        { q: 'pâine, cozonac, ardei, covrig → ___', opts: ['ardei', 'pâine', 'cozonac'], a: 'ardei' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (супермаркет)',
      help: 'Утверждения из учебника (ov1, U8, упр. 7).',
      items: [
        { q: 'Pierre are mereu o listă pentru cumpărături. — ___', a: 'adevărat' },
        { q: 'Daniela ia două cărucioare pentru cumpărături. — ___', a: 'fals' },
        { q: 'Pierre cumpără miere. — ___', a: 'adevărat' },
        { q: 'Daniela nu cumpără pâine pentru acasă. — ___', a: 'fals' },
        { q: 'Daniela plătește cumpărăturile. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Примеры из учебника (ov1, U8) и Tatoeba.',
      items: [
        { words: ['Pot', 'să', 'merg', 'în parc', 'azi.'], a: 'Pot să merg în parc azi.' },
        { words: ['Nu', 'avem', 'timp', 'să', 'mergem', 'la mall.'], a: 'Nu avem timp să mergem la mall.' },
        { words: ['E', 'interzis', 'să', 'fumați', 'în restaurant.'], a: 'E interzis să fumați în restaurant.' },
        { words: ['Hai', 'să', 'alergăm', 'după autobuz!'], a: 'Hai să alergăm după autobuz!' },
        { words: ['Cât', 'costă', 'merele?'], a: 'Cât costă merele?' },
      ] },
  ],

  sentences: [
    ['Сколько стоит?', 'Cât costă?'],
    ['Сколько стоит яблоко?', 'Cât costă un măr?'],
    ['Сколько стоят яблоки?', 'Cât costă merele?'],
    ['Мне надо идти.', 'Trebuie să plec.'],
    ['Тебе нужно уйти.', 'Trebuie să pleci.'],
    ['Я хочу знать.', 'Vreau să știu.'],
    ['Можно войти?', 'Pot să intru?'],
    ['Можно закурить?', 'Pot să fumez?'],
    ['Можно мне чек?', 'Pot să am o chitanță?'],
    ['Давайте начнём!', 'Hai să începem!'],
    ['Давай попробуем.', 'Hai să încercăm.'],
    ['Хочешь быть богатым?', 'Vrei să fii bogat?'],
    ['Войдите!', 'Intrați!'],
    ['Пойдёмте с нами.', 'Veniți cu noi.'],
    ['Я пью молоко.', 'Beau lapte.'],
    ['Я люблю сыр.', 'Îmi place brânza.'],
    ['У нас больше нет хлеба.', 'Nu mai avem pâine.'],
    ['Хотите рыбы?', 'Vreți pește?'],
    ['Цены высокие.', 'Prețurile sunt mari.'],
    ['Что вы готовите?', 'Ce gătiți?'],
  ],
});
