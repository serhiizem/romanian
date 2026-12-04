/* Урок 15 · по учебнику ov1 U12 «Familia» (генитив нарицательных: -ului/-ei/-lor, unui/unei/unor, al/a/ai/ale; датив). */
COURSE.lesson({
  id: 'L15',
  num: 15,
  title: 'Генитив и датив существительных',
  intro: 'В уроке 8 было «мама Анны» — <i>mama Anei</i>, <i>fratele lui Sergiu</i>. Теперь то же с любыми существительными: <i>casa <b>bunicii</b></i>, <i>mașina <b>prietenului</b></i>, <i>jucăriile <b>copiilor</b></i>. У генитива и датива <b>одинаковые</b> формы: <i>rochia miresei</i> — платье невесты; <i>îi dau mamei</i> — даю маме. Тема — семья, праздники, свадьба.',

  grammar: `
<h3 class="sub">1. Окончания с определённым артиклем</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>кто</th><th>чей / кому</th></tr></thead>
  <tbody>
    <tr><th>м. / ср. ед.</th><td>copilul, pixul, tatăl</td><td>copil<b>ului</b>, pix<b>ului</b>, tatăl<b>ui</b></td></tr>
    <tr><th>м. на -e</th><td>fratele</td><td>frate<b>lui</b></td></tr>
    <tr><th>ж. ед.</th><td>casa, studenta, mama</td><td>cas<b>ei</b>, student<b>ei</b>, mam<b>ei</b></td></tr>
    <tr><th>ж. на -ie / -ică…</th><td>familia, bunica</td><td>famili<b>ei</b>, bunic<b>ii</b></td></tr>
    <tr><th>мн. все роды</th><td>copiii, studentele, pixurile</td><td>copii<b>lor</b>, studente<b>lor</b>, pixuri<b>lor</b></td></tr>
  </tbody>
</table>
<p>Женский род ед. ч.: форма генитива = <b>форма множественного числа + -i/-ei</b>: <i>casă → case → casei; bunică → bunici → bunicii; soră → surori → surorii</i>.</p>

<h3 class="sub">2. С неопределённым артиклем</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>un copil</th><td>jucăria <b>unui</b> copil</td></tr>
    <tr><th>o studentă</th><td>cartea <b>unei</b> studente</td></tr>
    <tr><th>niște copii</th><td>jucăriile <b>unor</b> copii</td></tr>
  </tbody>
</table>
<p>После <i>unei</i> — та же форма, что во мн. ч. без артикля: <i>o studentă → unei studente, o criză → unei crize</i>.</p>

<h3 class="sub">3. al, a, ai, ale — «принадлежащий»</h3>
<p>Если между предметом и владельцем что-то стоит, или предмет не имеет артикля, нужен связующий артикль, согласованный с <b>предметом</b>:</p>
<table class="rule small conj1">
  <tbody>
    <tr><th>м./ср. ед.</th><td><b>al</b> — un prieten al fratelui meu</td></tr>
    <tr><th>ж. ед.</th><td><b>a</b> — o colegă a Mariei</td></tr>
    <tr><th>м. мн.</th><td><b>ai</b> — Acești pantofi sunt ai lui Tom.</td></tr>
    <tr><th>ж./ср. мн.</th><td><b>ale</b> — Aceste mănuși sunt ale lui Tom.</td></tr>
  </tbody>
</table>
<p>То же с местоимениями: <i>Câinele este <b>al meu</b>. Asta este <b>a mea</b>. Asta e <b>a lor</b>.</i></p>

<h3 class="sub">4. Датив: кому</h3>
<p>Существительное в дативе обычно идёт вместе с местоимением <i>îi / le</i> (урок 14):</p>
<ul>
  <li><i><b>Mamei</b> nu <b>îi</b> place această cafea.</i> — Маме не нравится этот кофе.</li>
  <li><i><b>Copiilor le</b> este foame.</i> — Дети голодны (детям голодно).</li>
  <li><i>I-ai spus <b>fratelui</b> tău?</i> — Ты сказал брату?</li>
</ul>
<p>Предлоги места с генитивом: <i>în fața casei, în spatele mamei, în centrul orașului, în mijlocul lecției</i>.</p>
`,

  words: [
    { group: 'Семья и родственники', items: [
      ['o rudă – două rude', 'родственник', 'Nu-mi pot contacta rudele.', 'Я не могу связаться с родственниками.', 'T10738592'],
      ['un soț – doi soți', 'муж', 'Mary nu are soț.', 'У Мэри нет мужа.', 'T4829017'],
      ['o soție – două soții', 'жена', 'Vreau un cadou pentru soția mea.', 'Я хочу подарок для своей жены.', 'T3125217'],
      ['un fiu – doi fii', 'сын'],
      ['o fiică – două fiice', 'дочь'],
      ['un socru – doi socri', 'тесть, свёкор'],
      ['o soacră – două soacre', 'тёща, свекровь'],
      ['un cumnat – doi cumnați', 'зять, шурин, деверь'],
      ['o cumnată – două cumnate', 'невестка, золовка'],
      ['un ginere – doi gineri', 'зять (муж дочери)'],
      ['o noră – două nurori', 'невестка (жена сына)'],
      ['un vecin – doi vecini', 'сосед', 'Tom este vecinul nostru.', 'Том — наш сосед.', 'T9611724'],
      ['un coleg – doi colegi', 'коллега, однокурсник', 'Ei sunt colegii mei.', 'Это мои однокурсники.', 'T584410'],
      ['căsătorit, căsătorită', 'женатый, замужняя', 'Sunt căsătorit.', 'Я женат.', 'T3119818'],
      ['a se căsători (mă căsătoresc)', 'жениться, выходить замуж'],
      ['un pensionar – doi pensionari', 'пенсионер'],
    ]},
    { group: 'Праздник', items: [
      ['o nuntă – două nunți', 'свадьба', 'Nunta lor va fi mâine.', 'Их свадьба будет завтра.', 'T5142881'],
      ['un mire – doi miri', 'жених; mirii — жених и невеста'],
      ['o mireasă – două mirese', 'невеста', 'Rochia miresei este albă și lungă.', 'Платье невесты белое и длинное.'],
      ['un naș – doi nași', 'посажёный отец, крёстный'],
      ['o petrecere – două petreceri', 'вечеринка', 'Vii la petrecere, da?', 'Ты придёшь на вечеринку, да?', 'T1153804'],
      ['un invitat – doi invitați', 'гость (приглашённый)'],
      ['un oaspete – doi oaspeți', 'гость', 'Rareori avem oaspeți.', 'У нас редко бывают гости.', 'T9400434'],
      ['un cadou – două cadouri', 'подарок', 'Îți dau un cadou.', 'Я дарю тебе подарок.', 'T8640292'],
      ['o aniversare – două aniversări', 'годовщина, день рождения', 'Azi e aniversarea surorii mele.', 'Сегодня день рождения моей сестры.', 'T1151769'],
      ['o sărbătoare – două sărbători', 'праздник', 'Mâine e sărbătoare.', 'Завтра праздник.', 'T5212679'],
      ['o zi de naștere', 'день рождения'],
      ['La mulți ani!', 'С днём рождения! (досл. «на много лет»)', 'La mulți ani de Ziua Mamei!', 'С Днём матери!', 'T4948798'],
      ['un buchet – două buchete', 'букет', 'A surprins-o cu un buchet mare.', 'Он удивил её большим букетом.', 'T14100483'],
      ['o invitație – două invitații', 'приглашение'],
      ['a invita (invit)', 'приглашать', 'De ce nu ne-ai invitat?', 'Почему ты нас не пригласил?', 'T12333338'],
      ['a primi (primesc)', 'получать; принимать', 'Am primit scrisoarea ta alaltăieri.', 'Я получил твоё письмо позавчера.', 'T4213347'],
      ['a împlini (împlinesc)', 'исполнять(ся); împlinesc 18 ani — мне исполняется 18', 'Mâine voi împlini 28 de ani.', 'Завтра мне исполнится 28.', 'T2507740'],
      ['a organiza (organizez)', 'организовывать', 'Tom a organizat evenimentul.', 'Том организовал мероприятие.', 'T4882029'],
      ['a aparține (aparțin)', 'принадлежать', 'Mașina aia aparține vecinului meu.', 'Та машина принадлежит моему соседу.', 'T11018526'],
    ]},
    { group: 'Связки и место', items: [
      ['al, a, ai, ale', 'связующий артикль: «принадлежащий»', 'Câinele este al meu.', 'Собака моя.', 'T9819791'],
      ['în fața (+ род.)', 'перед', 'E un lac în fața casei mele.', 'Перед моим домом озеро.', 'T1143144'],
      ['în spatele (+ род.)', 'позади, за', 'El stă în spatele mamei sale.', 'Он стоит позади своей мамы.', 'T12378367'],
      ['în mijlocul (+ род.)', 'посреди', 'Nu vorbi în mijlocul lecției.', 'Не разговаривай посреди урока.', 'T4915947'],
      ['în centrul (+ род.)', 'в центре', 'În centrul orașului este un parc mare.', 'В центре города большой парк.'],
    ]},
  ],

  texts: [
    { title: 'Nunta (Свадьба)', src: ['ov1', 'U12, упр. 16'],
      task: 'Выпиши все формы генитива (familia mirilor, rochia miresei…). Кто такие nașii?',
      paras: [
        ['Nunta este un eveniment important în viața tinerilor. După ce termină facultatea tinerii români se gândesc să se căsătorească. La eveniment participă, de regulă toată familia mirilor. Familia fetei se pregătește să primească oaspeții care vin să ia mireasa de acasă. Mireasa așteaptă familia mirelui în fața casei și servește invitații cu prăjituri și băuturi.',
          'Свадьба — важное событие в жизни молодых. Окончив университет, молодые румыны задумываются о женитьбе. На торжестве, как правило, присутствует вся семья жениха и невесты. Семья девушки готовится встречать гостей, которые приходят забрать невесту из дома. Невеста ждёт семью жениха перед домом и угощает гостей пирожными и напитками.'],
        ['Cu toții merg apoi la biserică pentru cununia religioasă. După părinți, cele mai importante persoane din nuntă sunt nașii. Ei se aleg în general dintre prietenii tinerilor și devin astfel părinții lor spirituali. După cununia civilă de la Primărie și cununia religioasă de la biserică, alaiul de nuntă se îndreaptă spre salonul de nunți, special pregătit pentru astfel de evenimente. Scaunele și mesele sunt frumos aranjate și decorate în culorile stabilite de miri. În mijlocul sălii se află ringul de dans.',
          'Затем все идут в церковь на венчание. После родителей самые важные люди на свадьбе — посажёные родители (нашь). Их обычно выбирают среди друзей молодых, и они становятся их духовными родителями. После регистрации в мэрии и венчания в церкви свадебная процессия направляется в банкетный зал, специально подготовленный для таких событий. Стулья и столы красиво расставлены и украшены в цветах, выбранных женихом и невестой. Посреди зала — танцпол.'],
        ['Invitații și mirii poartă haine de ocazie, rochii lungi sau scurte și costume cumpărate sau făcute pe comandă. Rochia miresei este albă și lungă, iar costumul mirelui este, de cele mai multe ori, negru. La nunțile moderne de azi s-a păstrat un obicei vechi: furatul miresei la miezul nopții. Mirele trebuie să o răscumpere simbolic cu o sticlă de șampanie sau cu bani.',
          'Гости и молодые надевают праздничную одежду: длинные или короткие платья и костюмы, купленные или сшитые на заказ. Платье невесты белое и длинное, а костюм жениха чаще всего чёрный. На современных свадьбах сохранился старый обычай: похищение невесты в полночь. Жених должен символически выкупить её бутылкой шампанского или деньгами.'],
      ],
      notes: [
        ['cununia religioasă / civilă', 'венчание / регистрация брака'],
        ['alaiul de nuntă', 'свадебный кортеж'],
        ['furatul miresei', 'похищение невесты'],
        ['a răscumpăra', 'выкупить'],
      ],
    },
  ],

  dialogues: [
    { title: 'O aniversare', src: ['ov1', 'U12, упр. 13'], lines: [
      ['', 'Mâine, sâmbătă, este ziua de naștere a Iulianei. Fata împlinește 18 ani. Iuliana vrea să organizeze o petrecere cu câțiva dintre prietenii și colegii săi apropiați, într-un club din oraș. Printre invitații Iulianei este și Andrei, vecinul fetei.', 'Завтра, в субботу, день рождения Юлианы. Девушке исполняется 18. Юлиана хочет устроить вечеринку с близкими друзьями и однокурсниками в одном городском клубе. Среди гостей Юлианы — Андрей, её сосед.'],
      ['Andrei', 'Bună, Mircea, ce faci? Știi că sâmbătă este ziua Iulianei?', 'Привет, Мирча, как дела? Знаешь, что в субботу день рождения Юлианы?'],
      ['Mircea', 'Da, știu, am primit și eu invitație, dar nu cred că pot merge. În plus, nici nu știu cine mai vine.', 'Да, знаю, я тоже получил приглашение, но вряд ли смогу пойти. К тому же я даже не знаю, кто ещё придёт.'],
      ['Andrei', 'De ce să nu vii? Invitații sunt colegii noștri de clasă: George, Maria și Anca. O să vină și colega ta de bancă, Mihaela. Din păcate, fratele Mihaelei nu poate ajunge, este plecat la țară, dar vine Luca, vărul lui Doru, colegul din clasa vecină.', 'Почему бы не прийти? Гости — наши одноклассники: Джордж, Мария и Анка. Придёт и твоя соседка по парте, Михаэла. К сожалению, брат Михаэлы не сможет, он уехал в деревню, но придёт Лука, двоюродный брат Дору, нашего товарища из соседнего класса.'],
      ['Mircea', 'Înțeleg că Iuliana are mulți invitați. Participă și Andreea, vecina ei de apartament?', 'Понимаю, у Юлианы много гостей. А Андреа, её соседка по квартире, будет?'],
      ['Andrei', 'Bineînțeles, ea nu lipsește niciodată de la niciun eveniment!', 'Конечно, она не пропускает ни одного события!'],
      ['Mircea', 'Și ce cadou putem cumpăra? Eu nu știu ce hobby-uri are.', 'А какой подарок можно купить? Я не знаю, какие у неё увлечения.'],
      ['Andrei', 'Stai liniștit, un buchet de flori, câteva CD-uri cu muzică rock și o sticlă de șampanie sunt cadoul perfect.', 'Не волнуйся: букет цветов, пара дисков с рок-музыкой и бутылка шампанского — идеальный подарок.'],
      ['Mircea', 'Atunci m-am hotărât, vin și eu la aniversarea Iulianei.', 'Тогда решено, я тоже приду на день рождения Юлианы.'],
      ['Andrei', 'Mă bucur foarte mult. Abia aștept să cântăm cu toții: Mulți ani trăiască!', 'Очень рад. Жду не дождусь, когда мы все споём «Многая лета!»'],
      ['Mircea', 'Andrei, mai am o întrebare. Știi cumva adresa clubului?', 'Андрей, ещё вопрос. Ты случайно не знаешь адрес клуба?'],
      ['Andrei', 'Desigur, o să dau un share location după ce încheiem conversația.', 'Конечно, скину геолокацию, когда закончим разговор.'],
    ]},
  ],

  sets: [
    { id: 'gen', type: 'choice', title: 'Чей? — -ului, -ei, -lor',
      help: 'Из учебника (ov1, U12, упр. 20 и 25) и Tatoeba.',
      items: [
        { q: 'Bluza ___ este colorată. (mama)', opts: ['mamei', 'mamii', 'mamelor'], a: 'mamei' },
        { q: 'Ochelarii ___ sunt de vedere. (bunic)', opts: ['bunicului', 'bunicii', 'bunicilor'], a: 'bunicului' },
        { q: 'Pălăria ___ este la modă. (o mătușă)', opts: ['unei mătuși', 'unui mătușă', 'unei mătușa'], a: 'unei mătuși' },
        { q: 'Tricoul ___ este murdar. (un copil)', opts: ['unui copil', 'unei copil', 'unor copil'], a: 'unui copil' },
        { q: 'Jucăriile ___ sunt în dulap. (niște copii)', opts: ['unor copii', 'unui copii', 'unei copii'], a: 'unor copii' },
        { q: 'Înghețata ___ este delicioasă. (sora)', opts: ['surorii', 'sorei', 'sorii'], a: 'surorii' },
        { q: 'Rochia ___ este roșie. (doamna)', opts: ['doamnei', 'doamnii', 'doamnelor'], a: 'doamnei' },
        { q: 'Numele ___ mele este Ina. (mama)', opts: ['mamei', 'mama', 'mamelor'], a: 'mamei' },
        { q: 'Acum suntem în fața ___. (muzeul)', opts: ['muzeului', 'muzeul', 'muzeelor'], a: 'muzeului' },
        { q: 'Urechile ___ iepure sunt lungi.', opts: ['unui', 'unei', 'unor'], a: 'unui' },
      ] },
    { id: 'al', type: 'choice', opts: ['al', 'a', 'ai', 'ale'], title: 'al, a, ai, ale',
      help: 'Согласуй с тем, что принадлежит. Предложения — Tatoeba и учебник.',
      items: [
        { q: 'Câinele este ___ meu.', a: 'al' },
        { q: 'Asta este ___ mea.', a: 'a' },
        { q: 'Mâine, sâmbătă, este ziua de naștere ___ Iulianei.', a: 'a' },
        { q: 'Este Tom o rudă de ___ ta?', a: 'a' },
        { q: 'Eu scriu cu ___ tău. (pixul)', a: 'al' },
        { q: 'Care este ___ meu?', a: 'al' },
        { q: 'Acești pantofi sunt ___ lui Tom.', a: 'ai' },
        { q: 'Aceste mănuși sunt ___ lui Tom.', a: 'ale' },
        { q: 'Trandafirii sunt ___ noștri.', a: 'ai' },
        { q: 'Acele cărți sunt ___ lor.', a: 'ale' },
      ] },
    { id: 'dat', type: 'choice', title: 'Кому?',
      help: 'Датив существительного + îi/le. Предложения — Tatoeba.',
      items: [
        { q: '___ nu îi place această cafea.', opts: ['Mamei', 'Mama', 'Mamele'], a: 'Mamei' },
        { q: 'Copiilor ___ este foame.', opts: ['le', 'îi', 'îl'], a: 'le' },
        { q: 'I-ai spus ___ tău?', opts: ['fratelui', 'fratele', 'fraților'], a: 'fratelui' },
        { q: 'Ce îi place ___ tale?', opts: ['surorii', 'sora', 'surorile'], a: 'surorii' },
        { q: 'Nu le vorbi așa ___ tăi.', opts: ['părinților', 'părinții', 'părintelui'], a: 'părinților' },
        { q: 'Mașina aia aparține ___ meu.', opts: ['vecinului', 'vecinul', 'vecinilor'], a: 'vecinului' },
      ] },
    { id: 'rel', type: 'choice', title: 'Кто это?',
      help: 'Из учебника (ov1, U12, упр. 6).',
      items: [
        { q: 'Sora mamei este ___ mea.', opts: ['mătușa', 'bunica', 'verișoara'], a: 'mătușa' },
        { q: 'Mama mamei este ___ mea.', opts: ['bunica', 'soacra', 'mătușa'], a: 'bunica' },
        { q: 'Tatăl tatălui este ___ meu.', opts: ['bunicul', 'socrul', 'unchiul'], a: 'bunicul' },
        { q: 'Părinții soțului meu sunt ___ mei.', opts: ['socrii', 'bunicii', 'verii'], a: 'socrii' },
        { q: 'Băiatul fratelui meu este ___ meu.', opts: ['nepotul', 'fiul', 'cumnatul'], a: 'nepotul' },
        { q: 'Mama mea este ___ unchiului meu.', opts: ['sora', 'soția', 'fiica'], a: 'sora' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (O aniversare)',
      help: 'Утверждения из учебника (ov1, U12, упр. 13).',
      items: [
        { q: 'Iuliana aniversează majoratul. — ___', a: 'adevărat' },
        { q: 'Petrecerea aniversară o să fie acasă. — ___', a: 'fals' },
        { q: 'Vecina Iulianei este prezentă la toate evenimentele. — ___', a: 'adevărat' },
        { q: 'Până la urmă, Mircea nu vine la petrecere. — ___', a: 'fals' },
        { q: 'Mircea află adresa clubului de la Iuliana. — ___', a: 'fals' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['E', 'un lac', 'în fața', 'casei', 'mele.'], a: 'E un lac în fața casei mele.' },
        { words: ['Voi', 'vizita', 'casa', 'bunicii', 'mele.'], a: 'Voi vizita casa bunicii mele.' },
        { words: ['Azi', 'e', 'aniversarea', 'surorii', 'mele.'], a: 'Azi e aniversarea surorii mele.' },
        { words: ['E', 'mașina', 'prietenului', 'tău?'], a: 'E mașina prietenului tău?' },
        { words: ['Vreau', 'un cadou', 'pentru', 'soția', 'mea.'], a: 'Vreau un cadou pentru soția mea.' },
      ] },
  ],

  sentences: [
    ['Маму мою зовут Ина.', 'Numele mamei mele este Ina.'],
    ['Сегодня день рождения моей сестры.', 'Azi e aniversarea surorii mele.'],
    ['Я навещу дом моей бабушки.', 'Voi vizita casa bunicii mele.'],
    ['Это машина твоего друга?', 'E mașina prietenului tău?'],
    ['Перед моим домом озеро.', 'E un lac în fața casei mele.'],
    ['Он стоит позади своей мамы.', 'El stă în spatele mamei sale.'],
    ['Мы сейчас перед музеем.', 'Acum suntem în fața muzeului.'],
    ['Уши у кролика длинные.', 'Urechile unui iepure sunt lungi.'],
    ['Маме не нравится этот кофе.', 'Mamei nu îi place această cafea.'],
    ['Дети голодны.', 'Copiilor le este foame.'],
    ['Ты сказал брату?', 'I-ai spus fratelui tău?'],
    ['Что нравится твоей сестре?', 'Ce îi place surorii tale?'],
    ['Та машина принадлежит моему соседу.', 'Mașina aia aparține vecinului meu.'],
    ['Собака моя.', 'Câinele este al meu.'],
    ['Это моя.', 'Asta este a mea.'],
    ['Это их.', 'Asta e a lor.'],
    ['Я женат.', 'Sunt căsătorit.'],
    ['Их свадьба будет завтра.', 'Nunta lor va fi mâine.'],
    ['Ты придёшь на вечеринку, да?', 'Vii la petrecere, da?'],
    ['Я дарю тебе подарок.', 'Îți dau un cadou.'],
    ['С днём рождения!', 'La mulți ani!'],
  ],
});
