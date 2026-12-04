/* Урок 29 · по учебнику umft U5 «Programul meu zilnic» (придаточные: причина, время, образ действия, уступка, следствие). */
COURSE.lesson({
  id: 'L29',
  num: 29,
  title: 'Придаточные: потому что, пока, хотя',
  intro: 'Чтобы говорить связно, нужны союзы: <i>fiindcă / deoarece</i> — потому что, <i>în timp ce</i> — пока, <i>până când</i> — пока не, <i>înainte să</i> — прежде чем, <i>fără să</i> — не (делая), <i>deși</i> — хотя, <i>așa că</i> — так что. Половина из них требует <b>сослагательного</b> (<i>să</i>). Тема — распорядок дня студента.',

  grammar: `
<h3 class="sub">1. С изъявительным (обычная форма)</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>причина</th><td><b>fiindcă, deoarece, pentru că</b>: Ea era fericită <b>fiindcă</b> a luat examenul.</td></tr>
    <tr><th>одновременно</th><td><b>în timp ce</b>: Am citit o carte <b>în timp ce</b> mâncam.</td></tr>
    <tr><th>до тех пор</th><td><b>până când</b>: Voi sta aici <b>până când</b> vine.</td></tr>
    <tr><th>после</th><td><b>după ce</b>: Mă spăl pe dinți <b>după ce</b> mănânc.</td></tr>
    <tr><th>как только</th><td><b>imediat ce</b>: Visez <b>imediat ce</b> adorm.</td></tr>
    <tr><th>уступка</th><td><b>deși, cu toate că</b>: <b>Deși</b> este bogat, nu este fericit.</td></tr>
    <tr><th>следствие</th><td><b>așa că, deci, prin urmare</b>: Ploua, <b>așa că</b> am luat un taxi.</td></tr>
  </tbody>
</table>
<p class="cmp">После <i>până când</i> о будущем — настоящее время: <i>Voi sta aici până când <b>vine</b></i> (а не «va veni»). Русское «пока не придёт» — без «не».</p>

<h3 class="sub">2. С сослагательным (să)</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>прежде чем</th><td><b>înainte să</b> / <b>înainte de a</b> + инфинитив: Să mergem <b>înainte să</b> se întunece! Bate <b>înainte de a</b> intra.</td></tr>
    <tr><th>не делая</th><td><b>fără să</b>: A plecat <b>fără să</b>-și ia la revedere.</td></tr>
    <tr><th>вместо того</th><td><b>în loc să</b>: <b>În loc să</b> mâncăm aici, să mergem acasă.</td></tr>
    <tr><th>чтобы</th><td><b>ca să</b>: Am nevoie de 7-8 ore de somn <b>ca să</b> mă simt odihnit.</td></tr>
  </tbody>
</table>

<h3 class="sub">3. Парные союзы</h3>
<ul>
  <li><i><b>atât</b> cu studiul, <b>cât și</b> cu voluntariatul</i> — как… так и</li>
  <li><i><b>nu numai</b> seara, <b>ci și</b> dimineața</i> — не только… но и</li>
  <li><i><b>nici</b> cu dulciurile, <b>nici</b> cu băuturile</i> — ни… ни</li>
</ul>
`,

  words: [
    { group: 'Распорядок дня', items: [
      ['un program – două programe', 'расписание, распорядок'],
      ['un curs – două cursuri', 'лекция, курс'],
      ['o pauză – două pauze', 'перерыв'],
      ['un duș – două dușuri', 'душ'],
      ['o sală de fitness', 'фитнес-зал'],
      ['o sesiune – două sesiuni', 'сессия'],
      ['un periaj – două periaje', 'чистка (зубов) щёткой'],
      ['o alee – două alei', 'аллея'],
      ['un tramvai – două tramvaie', 'трамвай'],
      ['o stație – două stații', 'остановка, станция'],
      ['o felie – două felii', 'ломтик'],
      ['miere', 'мёд'],
      ['o nucă – două nuci', 'орех'],
      ['a alerga (alerg)', 'бегать', 'Alerg în fiecare zi.', 'Я бегаю каждый день.', 'T1192820'],
      ['a se trezi (mă trezesc)', 'просыпаться'],
      ['a se despărți (mă despart)', 'расставаться'],
      ['a se revedea (mă revăd)', 'снова встречаться'],
      ['a comanda (comand)', 'заказывать'],
      ['a asimila (asimilez)', 'усваивать'],
      ['a se întuneca (se întunecă)', 'темнеть', 'Să mergem înainte să se întunece!', 'Пойдём, пока не стемнело!', 'T11897113'],
      ['a adormi (adorm)', 'засыпать', 'Visez imediat ce adorm.', 'Мне снятся сны, как только я засыпаю.', 'T11783772'],
      ['a se scula (mă scol)', 'вставать', 'Imediat ce mă scol, pregătesc cafeaua.', 'Как только встаю, варю кофе.', 'T411875'],
      ['amândoi, amândouă', 'оба, обе'],
      ['odihnit, odihnită', 'отдохнувший'],
      ['abia', 'только (лишь); едва'],
      ['în schimb', 'зато, взамен'],
    ]},
    { group: 'Союзы', items: [
      ['fiindcă', 'потому что', 'Fiindcă dorm prea puțin, mi-e somn în timpul zilei.', 'Я мало сплю, поэтому днём хочу спать.', 'T5060294'],
      ['deoarece', 'поскольку', 'Deoarece nu știam ce să fac, i-am cerut sfatul.', 'Не зная, что делать, я попросил у него совета.', 'T10450299'],
      ['în timp ce', 'пока, в то время как', 'El râdea în timp ce ea plângea.', 'Он смеялся, а она плакала.', 'T11977038'],
      ['până când', 'пока не; до тех пор, пока', 'Voi sta aici până când vine.', 'Я останусь здесь, пока он не придёт.', 'T10270845'],
      ['după ce', 'после того как', 'Mă spăl pe dinți după ce mănânc.', 'Я чищу зубы после еды.', 'T8962641'],
      ['imediat ce', 'как только'],
      ['înainte să', 'прежде чем', 'Mereu fac baie înainte să mă culc.', 'Я всегда принимаю ванну перед сном.', 'T8807476'],
      ['înainte de a', 'прежде чем (+ инф.)', 'Bate înainte de a intra.', 'Стучи, прежде чем войти.', 'T8563955'],
      ['fără să', 'не (делая), без того чтобы', 'A plecat fără să-și ia la revedere.', 'Она ушла, не попрощавшись.', 'T8829101'],
      ['în loc să', 'вместо того чтобы', 'În loc să mâncăm aici, să mergem acasă.', 'Вместо того чтобы есть здесь, пойдём домой.', 'T12042609'],
      ['deși', 'хотя', 'Deși este tânăr, este un doctor remarcabil.', 'Хотя он молод, он замечательный врач.', 'T6540140'],
      ['cu toate că', 'несмотря на то что', 'Cu toate că era sărac, era totuși fericit.', 'Хотя он был беден, он всё же был счастлив.', 'T6727140'],
      ['așa că', 'так что, поэтому', 'Era frig, așa că am aprins focul.', 'Было холодно, так что мы развели огонь.', 'T13616819'],
      ['atât… cât și', 'как… так и'],
      ['nu numai… ci și', 'не только… но и'],
    ]},
  ],

  texts: [
    { title: 'Programul meu zilnic (Мой распорядок дня)', src: ['umft', 'U5, текст А (Amir)'],
      task: 'Найди все așa că и pentru că. Во сколько Амир встаёт и ложится? Почему он учится и дома?',
      paras: [
        ['Astăzi este luni, 14 martie, iar eu am în față o zi plină. M-am trezit la ora 6.00 și am coborât să fac mișcare. Voi parcurge și azi același traseu de alergare pe aleile parcului din apropiere. Este o dimineață plăcută, se simte în aer aroma primăverii. Alergatul în fiecare dimineață este un ritual pentru mine. Vreau să rămân în formă.',
          'Сегодня понедельник, 14 марта, и у меня впереди насыщенный день. Я встал в 6:00 и спустился размяться. Сегодня я снова пробегу свой обычный маршрут по аллеям соседнего парка. Утро приятное, в воздухе чувствуется аромат весны. Пробежка каждое утро — для меня ритуал. Я хочу оставаться в форме.'],
        ['După micul dejun vom porni spre universitate. Azi vom avea amândoi cursuri de la ora 8, așa că vom merge împreună. Acolo ne vom despărți și ne vom revedea abia la sfârșitul programului acasă, pentru că terminăm cursurile la ore diferite.',
          'После завтрака мы отправимся в университет. Сегодня у нас обоих занятия с 8 часов, так что пойдём вместе. Там мы расстанемся и увидимся только в конце дня дома, потому что заканчиваем занятия в разное время.'],
        ['Voi ajunge acasă pe la 20.15. Voi fi obosit, așa că voi comanda pentru cină mâncare din oraș, de la un restaurant.',
          'Домой я доберусь около 20:15. Я буду уставшим, так что на ужин закажу еду из ресторана.'],
        ['După cină, vom fi destul de obosiți, așa că vom urmări doar jumătate din film și la ora 22.30 ne vom pregăti de culcare. Eu am nevoie de 7-8 ore de somn ca să mă simt odihnit. Mâine voi avea doar două cursuri, dar trebuie să studiez și acasă, pentru că vreau să asimilez informațiile din timp. Așa, efortul va fi mai mic în sesiune.',
          'После ужина мы будем довольно уставшими, так что посмотрим только половину фильма и в 22:30 начнём готовиться ко сну. Мне нужно 7–8 часов сна, чтобы чувствовать себя отдохнувшим. Завтра у меня будет только две пары, но нужно заниматься и дома, потому что я хочу усваивать материал вовремя. Так в сессию будет легче.'],
      ],
      notes: [
        ['am în față o zi plină', 'у меня впереди насыщенный день'],
        ['a face mișcare', 'двигаться, заниматься спортом'],
        ['a se pregăti de culcare', 'готовиться ко сну'],
        ['din timp', 'заранее, вовремя'],
      ],
    },
    { title: 'Dragă mătușă Livia (Письмо тёте)', src: ['umft', 'U5, упр. 39'],
      task: 'Найди atât… cât și, așa că, deoarece. О чём Мария просит совета?',
      paras: [
        ['Îmi cer scuze că nu te-am sunat prea des, nici nu ți-am scris. Adevărul este că sunt destul de ocupată, atât cu studiul, cât și cu acțiunile de voluntariat în care sunt implicată. Nu ajung acasă, la Reșița, în fiecare weekend, așa că nici cu ai mei nu mă întâlnesc foarte des.',
          'Прости, что редко звонила и не писала. Правда в том, что я довольно занята — как учёбой, так и волонтёрскими акциями, в которых участвую. Я не каждые выходные приезжаю домой в Решицу, так что и со своими вижусь нечасто.'],
        ['Acum însă am nevoie de sfaturile tale de specialist. Tu știi că am mare grijă cu igiena dentară, deoarece chiar tu m-ai învățat că prevenția este cel mai bun tratament stomatologic.',
          'Но сейчас мне нужны твои советы как специалиста. Ты знаешь, что я очень слежу за гигиеной зубов, ведь именно ты научила меня, что профилактика — лучшее стоматологическое лечение.'],
      ],
      notes: [
        ['îmi cer scuze', 'прошу прощения'],
        ['ai mei', 'мои родные'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'umft', type: 'choice', title: 'Выбери союз',
      help: 'Половинки предложений из учебника (umft, U5, упр. 21).',
      items: [
        { q: '___ vei încheia periajul, vei clăti bine gura cu apă de gură.', opts: ['După ce', 'Fără să', 'Deși'], a: 'După ce' },
        { q: '___ medicul a curățat dintele cu freza, nu am simțit nicio durere.', opts: ['În timp ce', 'În loc să', 'Până când'], a: 'În timp ce' },
        { q: 'Trebuie să cureți foarte bine dintele cariat ___ înlături toată dentina colorată.', opts: ['până când', 'deși', 'așa că'], a: 'până când' },
        { q: 'Am venit la medicul dentist la control, ___ mă doară nimic.', opts: ['fără să', 'după ce', 'fiindcă'], a: 'fără să' },
        { q: '___ folosesc dușul bucal, eu prefer să utilizez ața dentară.', opts: ['În loc să', 'Imediat ce', 'Deoarece'], a: 'În loc să' },
        { q: '___ i-am arătat copilului meu cum să-și perie dinții, tot nu face încă un periaj corect.', opts: ['Cu toate că', 'Așa că', 'După ce'], a: 'Cu toate că' },
        { q: 'Totuși mănânci dulciuri, ___ știi că nu sunt bune pentru dantură.', opts: ['deși', 'așa că', 'în loc să'], a: 'deși' },
        { q: 'Noi ne spălăm pe dinți nu numai seara, ___ și dimineața.', opts: ['ci', 'cât', 'nici'], a: 'ci' },
        { q: 'Matteo folosește ___ pastă de dinți cu fluor, cât și fără fluor, alternativ.', opts: ['atât', 'nu numai', 'nici'], a: 'atât' },
      ] },
    { id: 'tat', type: 'choice', title: 'Союзы в жизни',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Ploua, ___ am luat un taxi.', opts: ['așa că', 'deși', 'fără să'], a: 'așa că' },
        { q: '___ este bogat, nu este fericit.', opts: ['Deși', 'Fiindcă', 'Așa că'], a: 'Deși' },
        { q: 'Ea era fericită ___ a luat examenul.', opts: ['fiindcă', 'deși', 'până când'], a: 'fiindcă' },
        { q: 'Am citit o carte ___ mâncam.', opts: ['în timp ce', 'fără să', 'înainte să'], a: 'în timp ce' },
        { q: 'Mi-am scos câinele la plimbare, ___ ploua.', opts: ['deși', 'fiindcă', 'așa că'], a: 'deși' },
        { q: 'Termină-ți temele ___ se întoarce tatăl tău acasă.', opts: ['până când', 'deși', 'fără să'], a: 'până când' },
        { q: 'Te rog să suni, ___ de a veni.', opts: ['înainte', 'după', 'fără'], a: 'înainte' },
        { q: 'Vara a trecut ___ să-mi dau seama.', opts: ['fără', 'în loc', 'înainte'], a: 'fără' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (Амир)',
      help: 'Утверждения из учебника (umft, U5, упр. d).',
      items: [
        { q: 'Amir descrie o zi de weekend. — ___', a: 'fals' },
        { q: 'El aleargă în fiecare dimineață. — ___', a: 'adevărat' },
        { q: 'Matteo bea ceai verde la micul dejun. — ___', a: 'fals' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Mereu', 'fac baie', 'înainte să', 'mă culc.'], a: 'Mereu fac baie înainte să mă culc.' },
        { words: ['Tom era beat,', 'așa că', 'l-au trimis', 'acasă.'], a: 'Tom era beat, așa că l-au trimis acasă.' },
        { words: ['A dispărut', 'fără să', 'lase', 'urme.'], a: 'A dispărut fără să lase urme.' },
        { words: ['Imediat ce', 'mă scol,', 'pregătesc', 'cafeaua.'], a: 'Imediat ce mă scol, pregătesc cafeaua.' },
      ] },
  ],

  sentences: [
    ['Будьте осторожны: сковорода на плите горячая.', 'Fiți atenți fiindcă tigaia de pe aragaz este fierbinte.'],
    ['Я не вижу колибри, потому что он слишком далеко.', 'Nu pot să văd pasărea colibri fiindcă e prea departe.'],
    ['Она разговаривала на ходу.', 'Ea vorbea în timp ce mergea.'],
    ['Учительница поймала его, когда он списывал.', 'Profesoara l-a prins în timp ce copia.'],
    ['Люди учатся, когда учат других.', 'Oamenii învață în timp ce predau.'],
    ['Почему бы тебе не подождать здесь, пока я закончу?', 'De ce nu aștepți aici până când termin ce fac?'],
    ['До которого часа кафе открыто в выходные?', 'Până când este deschisă cafeneaua în weekend?'],
    ['Он сказал что-нибудь перед смертью?', 'A spus ceva înainte de a muri?'],
    ['Прежде чем отвечать, подними руку.', 'Ridică mâna înainte de a răspunde.'],
    ['Она нечаянно порвала страницу.', 'Ea a rupt pagina fără să vrea.'],
    ['Как только один входит, другой выходит.', 'Imediat ce intră unul, iese celălalt.'],
    ['Птицы поют, как только наступает утро.', 'Păsările cântă imediat ce vine dimineața.'],
    ['Помыв посуду, я её ополаскиваю.', 'După ce spăl vasele, le clătesc.'],
    ['Верни мне книгу, когда прочитаешь.', 'Dă-mi înapoi cartea după ce ai citit-o.'],
    ['Хотя Том очень старался, он провалился.', 'Deși Tom a studiat din greu, el nu a trecut clasa.'],
    ['Том весь день много работал, хотя болен.', 'Tom a muncit din greu toată ziua deși este bolnav.'],
    ['На улице жарко, давай поговорим внутри.', 'E cald afară, așa că hai să vorbim înăuntru.'],
    ['Это закон, так что он касается всех.', 'Aceasta este o lege, așa că se aplică tuturor.'],
    ['Она посоветовала ему пойти пешком, а не ехать на автобусе.', 'Ea l-a sfătuit să meargă pe jos în loc să ia un autobuz.'],
    ['Был дождь, и поэтому я взял такси.', 'Ploua, așa că am luat un taxi.'],
    ['Хотя он богат, он не счастлив.', 'Deși este bogat, nu este fericit.'],
  ],
});
