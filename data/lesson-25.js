/* Урок 25 · по учебнику ov2 U3 «Delta Dunării, oameni și locuri» (относительные и вопросительные: care, pe care, cine, cui, căruia; датив в конструкциях). */
COURSE.lesson({
  id: 'L25',
  num: 25,
  title: 'Который: care, pe care, cui, căruia',
  intro: '«Книга, <b>которую</b> ты ищешь» — <i>cartea <b>pe care</b> o cauți</i>. «Друг, <b>которому</b> я дал ключ» — <i>prietenul <b>căruia</b> i-am dat cheia</i>. В румынском одно слово <i>care</i> для всех родов, но падеж надо показать: <i>pe care</i> + повтор местоимения, <i>căruia / căreia / cărora</i>. Тема — дельта Дуная, птицы и животные.',

  grammar: `
<h3 class="sub">1. care — «который» (все роды)</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>кто? (подлежащее)</th><td>Blonda <b>care</b> a venit este sora mea.</td></tr>
    <tr><th>кого? (объект)</th><td>Filmul <b>pe care l</b>-am văzut a fost interesant.</td></tr>
    <tr><th>с предлогом</th><td>Țara <b>despre care</b> am citit este România. Locul <b>în care</b>…</td></tr>
    <tr><th>кому?</th><td>prietenul <b>căruia</b> (м.), persoana <b>căreia</b> (ж.), prietenii <b>cărora</b> (мн.)</td></tr>
  </tbody>
</table>
<p class="cmp">Главная ловушка: после <i>pe care</i> повторяется местоимение: <i>cartea pe care <b>o</b> cauți</i>, <i>filmul pe care <b>l</b>-am văzut</i>, <i>speciile pe care <b>le</b>-am văzut</i>. После <i>căruia</i> — дательное: <i>căruia <b>i</b>-am dat cheia</i>, <i>cărora <b>le</b> place</i>.</p>

<h3 class="sub">2. cine — «кто»</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>кто?</th><td><b>Cine</b> este în clasă? Nu știu cine e în clasă.</td></tr>
    <tr><th>кого?</th><td><b>Pe cine</b> aștepți aici?</td></tr>
    <tr><th>чей?</th><td><b>Al cui</b> este acest pix?</td></tr>
    <tr><th>кому?</th><td><b>Cui</b> îi dai cartea? Nu știu cui îi dai cartea.</td></tr>
  </tbody>
</table>
<p>Вопросительное <i>care?</i> = «какой из»: <i>În care țară te-ai născut? Care dintre voi…?</i></p>

<h3 class="sub">3. Дательные конструкции (повторение)</h3>
<p><i>Mi-e dor de tine</i> — я скучаю по тебе; <i>mi-e frică, mi-e lene, mi-e somn, mi-e poftă de ceva dulce, îmi pare rău, îmi stă bine</i>. Прошедшее: <i>mi-a fost foame</i>; будущее: <i>o să-mi fie foame</i>.</p>
`,

  words: [
    { group: 'Природа дельты', items: [
      ['o pasăre – două păsări', 'птица', 'Ce pasăre frumoasă!', 'Какая красивая птица!', 'T2708242'],
      ['un pește – doi pești', 'рыба', 'Delfinii și balenele nu sunt pești.', 'Дельфины и киты — не рыбы.', 'T4829268'],
      ['un lup – doi lupi', 'волк', 'Mi-e o foame de lup.', 'Я голоден как волк.', 'T584407'],
      ['o vulpe – două vulpi', 'лиса', 'Aia este o vulpe?', 'Это лиса?', 'T6587641'],
      ['un cal – doi cai', 'лошадь', 'Este un cal.', 'Это лошадь.', 'T983708'],
      ['o vacă – două vaci', 'корова', 'Câte vaci ai?', 'Сколько у тебя коров?', 'T9636222'],
      ['un porc – doi porci', 'свинья', 'Porcul este roz.', 'Свинья розовая.', 'T8762596'],
      ['o rață – două rațe', 'утка', 'El are mersul unei rațe.', 'У него утиная походка.', 'T13978386'],
      ['o lebădă – două lebede', 'лебедь', 'Nu toate lebedele sunt albe.', 'Не все лебеди белые.', 'T10525669'],
      ['o barză – două berze', 'аист'],
      ['o găină – două găini', 'курица'],
      ['un cocoș – doi cocoși', 'петух'],
      ['un cuib – două cuiburi', 'гнездо', 'Păsările fac cuiburi.', 'Птицы вьют гнёзда.', 'T6732326'],
      ['o insulă – două insule', 'остров', 'Sunt insule pe mare.', 'В море есть острова.', 'T3676955'],
      ['o barcă – două bărci', 'лодка', 'Luăm cina pe barcă.', 'Мы ужинаем на лодке.', 'T11841018'],
      ['un pescar – doi pescari', 'рыбак', 'Pescarii au prins un pește de 25 de kilograme!', 'Рыбаки поймали рыбу в 25 килограммов!', 'T13910558'],
      ['nisip', 'песок', 'Nisipul plajei este alb.', 'Песок на пляже белый.', 'T11945153'],
      ['un nufăr – doi nuferi', 'кувшинка'],
      ['o trestie – două trestii', 'тростник'],
      ['stuf', 'камыш'],
      ['un canal – două canale', 'канал'],
      ['un localnic – doi localnici', 'местный житель'],
      ['un popas – două popasuri', 'привал, остановка'],
      ['sălbatic, sălbatică', 'дикий', 'Mă uit la păsări sălbatice.', 'Я наблюдаю за дикими птицами.', 'T10525701'],
      ['domestic, domestică', 'домашний'],
      ['vestit, vestită', 'знаменитый'],
      ['a pescui (pescuiesc)', 'рыбачить'],
      ['a pluti (plutesc)', 'плыть (о лодке), держаться на воде'],
      ['a poposi (poposesc)', 'делать привал'],
      ['neapărat', 'обязательно'],
    ]},
    { group: 'Который, кто', items: [
      ['care', 'который; какой', 'Urăsc oamenii care spun asta.', 'Ненавижу людей, которые так говорят.', 'T5159087'],
      ['pe care', 'которого, которую', 'Ea este femeia pe care o iubesc.', 'Это женщина, которую я люблю.', 'T11612557'],
      ['în care, despre care', 'в котором, о котором', 'Ăsta-i modul în care se face.', 'Вот так это делается.', 'T6534372'],
      ['căruia, căreia', 'которому, которой', 'Este prietenul căruia i-am dat cheia.', 'Это друг, которому я дал ключ.', 'T6582848'],
      ['cărora', 'которым', 'Au venit la petrecere toți prietenii cărora le-am trimis invitații.', 'На вечеринку пришли все друзья, которым я послал приглашения.', 'T407997'],
      ['pe cine', 'кого', 'Pe cine căutai?', 'Кого ты искал?', 'T11087963'],
      ['cui', 'кому', 'Cui i-a vândut Tom mașina?', 'Кому Том продал машину?', 'T8269410'],
      ['mi-e dor de', 'я скучаю по', 'Mi-e dor de familia mea.', 'Я скучаю по своей семье.', 'T6061228'],
      ['mi-e frică', 'мне страшно', 'Mi-e frică.', 'Мне страшно.', 'T3507222'],
      ['mi-e lene', 'мне лень', 'Mi-e lene.', 'Мне лень.', 'T1347173'],
    ]},
  ],

  texts: [
    { title: 'Delta Dunării (Дельта Дуная)', src: ['ov2', 'U3, упр. 2'],
      task: 'Найди все care / pe care / cei care. Что можно поесть в дельте? Что нужно обязательно посетить?',
      paras: [
        ['Când vizitezi România, trebuie neapărat să faci un popas în Delta Dunării, un loc unic în Europa prin biodiversitatea sa, prin pădurile și insulele plutitoare, un adevărat paradis al păsărilor și al animalelor sălbatice. În acest spațiu trăiesc peste 90 de specii de pești și mai mult de 300 de specii de păsări.',
          'Когда будешь в Румынии, обязательно остановись в дельте Дуная — уникальном для Европы месте с его биоразнообразием, лесами и плавучими островами, настоящем раю для птиц и диких животных. Здесь обитает более 90 видов рыб и более 300 видов птиц.'],
        ['În martie, multe dintre păsările deltei se întorc din țările calde, își construiesc cuiburi, fac pui iar toamna pleacă din nou spre Africa și Asia. Aceste păsări călătoare sunt așteptate an de an nu doar de localnici, ci și de turiștii îndrăgostiți de natură.',
          'В марте многие птицы дельты возвращаются из тёплых стран, вьют гнёзда, выводят птенцов, а осенью снова улетают в Африку и Азию. Этих перелётных птиц год за годом ждут не только местные жители, но и туристы, влюблённые в природу.'],
        ['Mulți dintre cei care vizitează delta o descriu ca pe un ținut de vis, ce oferă un spectacol impresionant. Locul acesta este potrivit atât pentru persoanele iubitoare de liniște care doresc să se relaxeze, să pescuiască și să se bucure de armonia naturii, cât și pentru cei care, într-o plimbare cu barca printre trestii, papură și nuferi albi sau galbeni, vor fi fascinați de culorile, formele și muzica extraordinară a naturii.',
          'Многие из тех, кто посещает дельту, описывают её как сказочный край, дарящий впечатляющее зрелище. Это место подходит и любителям тишины, которые хотят отдохнуть, порыбачить и насладиться гармонией природы, и тем, кого на прогулке на лодке среди тростника, рогоза и белых или жёлтых кувшинок заворожат краски, формы и необыкновенная музыка природы.'],
        ['Dacă ți se face foame, trebuie să poposești într-un sat de pescari pentru a mânca tradiționalul borș pescăresc (storceag), saramură de pește cu mămăligă, scrumbie pe plită, icre de știucă sau o plachie de crap proaspăt.',
          'Если проголодаешься, загляни в рыбацкую деревню и отведай традиционный рыбацкий борщ (сторчак), рыбу в рассоле с мамалыгой, скумбрию на плите, икру щуки или плакию из свежего карпа.'],
        ['Nu poți pleca din deltă fără a vizita pădurea Letea cu vestiții cai sălbatici și stejarii seculari, orașul Sulina cu cimitirul multietnic (creștin, musulman și evreiesc) sau Mila 23, satul marelui campion olimpic la canotaj, Ivan Patzaikin.',
          'Нельзя уехать из дельты, не побывав в лесу Летя с его знаменитыми дикими лошадьми и вековыми дубами, в городе Сулина с многонациональным кладбищем (христианским, мусульманским и еврейским) или в Миля 23 — деревне великого олимпийского чемпиона по гребле Ивана Пацайкина.'],
      ],
      notes: [
        ['păsări călătoare', 'перелётные птицы'],
        ['un ținut de vis', 'сказочный край'],
        ['dacă ți se face foame', 'если проголодаешься'],
        ['fără a vizita', 'не посетив'],
      ],
    },
  ],

  dialogues: [
    { title: 'Cine? Pe cine? Cui?', src: ['ov2', 'U3 (модели к местоимению cine)'], lines: [
      ['A', 'Pe cine aștepți aici?', 'Кого ты здесь ждёшь?'],
      ['B', 'Nu mi-ai spus pe cine aștepți aici.', 'Ты мне не сказал, кого здесь ждёшь.'],
      ['A', 'Al cui este acest pix?', 'Чья это ручка?'],
      ['B', 'Nu-mi amintesc a cui este adresa.', 'Не помню, чей это адрес.'],
      ['A', 'Cui îi dai cartea?', 'Кому ты даёшь книгу?'],
      ['B', 'Nu știu cui îi dai cartea.', 'Не знаю, кому ты даёшь книгу.'],
    ]},
  ],

  sets: [
    { id: 'care', type: 'choice', title: 'care или pe care?',
      help: 'Из учебника (ov2, U3, упр. 13).',
      items: [
        { q: 'Prietenul ___ l-ai văzut este din Maroc.', opts: ['care', 'pe care'], a: 'pe care' },
        { q: 'Fata ___ vine la noi a vizitat Delta Dunării.', opts: ['care', 'pe care'], a: 'care' },
        { q: 'Concertul ___ au fost nu le-a plăcut.', opts: ['pe care', 'la care'], a: 'la care' },
        { q: 'Orașul ___ am discutat este Constanța.', opts: ['despre care', 'la care'], a: 'despre care' },
        { q: 'Speciile de pești ___ le-am văzut la Acvariu sunt rare.', opts: ['la care', 'pe care'], a: 'pe care' },
        { q: 'Colegii ___ le-am oferit detalii despre animalele sălbatice au fost încântați.', opts: ['căruia', 'cărora'], a: 'cărora' },
        { q: '___ ai stabilit să mergem în drumeție?', opts: ['Cine', 'Cu cine'], a: 'Cu cine' },
        { q: '___ dintre colegi te înțelegi cel mai bine?', opts: ['Cu care', 'Căruia'], a: 'Cu care' },
      ] },
    { id: 'pron', type: 'choice', opts: ['o', 'l-', 'le-', 'i-'], title: 'pe care + местоимение',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Este cartea pe care ___ cauți.', a: 'o' },
        { q: 'Am găsit cheia pe care ___ căutam.', a: 'o' },
        { q: 'Este prietenul căruia ___am dat cheia.', a: 'i-' },
        { q: 'Au venit la petrecere toți prietenii cărora ___am trimis invitații.', a: 'le-' },
        { q: 'Linkul pe care mi ___ai trimis nu funcționează.', a: 'l-' },
      ] },
    { id: 'dat', type: 'choice', title: 'căruia, căreia, cărora',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Bunicii mei au o capră ___ îi place să se cațere.', opts: ['căruia', 'căreia', 'cărora'], a: 'căreia' },
        { q: 'Ultima persoană ___ i-am spus ideea mea credea că-s nebun.', opts: ['căruia', 'căreia', 'cărora'], a: 'căreia' },
        { q: 'Flamingo sunt păsări roz ___ le place să stea într-un picior.', opts: ['căruia', 'căreia', 'cărora'], a: 'cărora' },
        { q: 'Tu nu ești singurul ___ îi place baseballul. Și lui Tom îi place.', opts: ['căruia', 'căreia', 'cărora'], a: 'căruia' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (дельта)',
      help: 'Утверждения из учебника (ov2, U3, упр. 2).',
      items: [
        { q: 'Delta Dunării este un loc unic în Europa. — ___', a: 'adevărat' },
        { q: 'Păsările călătoare se întorc în Delta Dunării în fiecare vară. — ___', a: 'fals' },
        { q: 'În Delta Dunării nu te poți odihni. — ___', a: 'fals' },
        { q: 'În deltă, turiștii pot mânca preparate tradiționale. — ___', a: 'adevărat' },
        { q: 'În Sulina nu există cimitire. — ___', a: 'fals' },
        { q: 'În deltă mai putem găsi cai sălbatici. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Ea este', 'femeia', 'pe care', 'o iubesc.'], a: 'Ea este femeia pe care o iubesc.' },
        { words: ['Iată', 'harta', 'pe care', 'o căutați.'], a: 'Iată harta pe care o căutați.' },
        { words: ['În care', 'țară', 'te-ai', 'născut?'], a: 'În care țară te-ai născut?' },
        { words: ['Nu știu', 'cine', 'a scris', 'această scrisoare.'], a: 'Nu știu cine a scris această scrisoare.' },
      ] },
  ],

  sentences: [
    ['Ненавижу людей, которые так говорят.', 'Urăsc oamenii care spun asta.'],
    ['Я единственная, кто остался.', 'Sunt singura care a mai rămas.'],
    ['Это книга, которую ты ищешь.', 'Este cartea pe care o cauți.'],
    ['Я нашёл ключ, который искал.', 'Am găsit cheia pe care o căutam.'],
    ['Что это за книга, которую ты читаешь?', 'Ce carte e aia pe care o citești?'],
    ['Какую ты будешь использовать?', 'Pe care o vei folosi?'],
    ['Это то, над чем мы работали.', 'Asta e ceva la care am lucrat.'],
    ['В какой кровати ты хочешь спать?', 'În care pat vrei să dormi?'],
    ['Спрятаться негде.', 'Nu este loc în care să te ascunzi.'],
    ['Это друг, которому я дал ключ.', 'Este prietenul căruia i-am dat cheia.'],
    ['Кого ты искал?', 'Pe cine căutai?'],
    ['Кому я плачу?', 'Pe cine plătesc?'],
    ['Кого ищет Том?', 'Pe cine caută Tom?'],
    ['Кому Том продал машину?', 'Cui i-a vândut Tom mașina?'],
    ['Не знаю, кто нарисовал эту картину.', 'Nu știu cine a pictat acest tablou.'],
    ['Не знаю, кто из вас старше.', 'Nu știu care din voi este mai în vârstă.'],
    ['Я скучаю по тебе.', 'Mi-e dor de tine.'],
    ['Мне хочется спать.', 'Mi-e somn.'],
    ['Я на лодке.', 'Sunt pe o barcă.'],
    ['Птицы вьют гнёзда.', 'Păsările fac cuiburi.'],
    ['Я рыбак.', 'Sunt pescar.'],
  ],
});
