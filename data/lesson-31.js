/* Урок 31 · по учебнику ov2 U7 (mai mult ca perfectul) + ov2 Test 1 (текст «Ana Aslan»). */
COURSE.lesson({
  id: 'L31',
  num: 31,
  title: 'Плюсквамперфект',
  intro: '«Когда я позвонил, он <b>уже ушёл</b>» — <i>Când am sunat, el deja <b>plecase</b></i>. Mai mult ca perfectul — «прошедшее до прошедшего»: действие закончилось раньше другого прошлого события. Русский обходится словом «уже», румынский — отдельной формой. Это первый урок уровня B2. Тема — биография: Ана Аслан, изобретательница Gerovital.',

  grammar: `
<h3 class="sub">1. Образование: причастие + -se- + окончание</h3>
<p>Берём причастие, у причастий на <b>-t</b> отбрасываем <i>t</i>; к причастиям на <b>-s</b> добавляем <i>-se-</i> целиком:</p>
<table class="rule small conj1">
  <thead><tr><th></th><th>a cânta (cântat)</th><th>a putea (putut)</th><th>a merge (mers)</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>cânta<b>sem</b></td><td>putu<b>sem</b></td><td>merse<b>sem</b></td></tr>
    <tr><th>tu</th><td>cânta<b>seși</b></td><td>putu<b>seși</b></td><td>merse<b>seși</b></td></tr>
    <tr><th>el / ea</th><td>cânta<b>se</b></td><td>putu<b>se</b></td><td>merse<b>se</b></td></tr>
    <tr><th>noi</th><td>cânta<b>serăm</b></td><td>putu<b>serăm</b></td><td>merse<b>serăm</b></td></tr>
    <tr><th>voi</th><td>cânta<b>serăți</b></td><td>putu<b>serăți</b></td><td>merse<b>serăți</b></td></tr>
    <tr><th>ei / ele</th><td>cânta<b>seră</b></td><td>putu<b>seră</b></td><td>merse<b>seră</b></td></tr>
  </tbody>
</table>
<p>a fi → <b>fusesem</b>, a avea → <b>avusesem</b>, a face → <b>făcusem</b>, a vedea → <b>văzusem</b>, a pune → <b>pusesem</b>, a citi → <b>citisem</b>, a coborî → <b>coborâsem</b>.</p>
<p class="cmp">Не путай <i>-se</i> (он: <i>plecase</i>) с прилагательными на <i>-oase</i> (<i>frumoase</i>) и с <i>șase</i>. Местоимения стоят перед глаголом: <i>Se terminase. Îl văzuse.</i></p>

<h3 class="sub">2. Когда употребляется</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>раньше другого прошлого</th><td>Când am sosit noi, concertul <b>se terminase</b>.</td></tr>
    <tr><th>с înainte de a</th><td>Eu <b>locuisem</b> în Constanța, înainte de a mă muta la București.</td></tr>
    <tr><th>в косвенной речи</th><td>Ea a realizat că îl <b>văzuse</b> înainte.</td></tr>
    <tr><th>с deja / încă nu</th><td>El deja <b>plecase</b>. Nu <b>vizitase</b> niciodată România.</td></tr>
  </tbody>
</table>
<p>В разговорной речи часто заменяют на perfect compus, но в рассказах и текстах плюсквамперфект обязателен для ясности последовательности.</p>
`,

  words: [
    { group: 'Биография, наука', items: [
      ['o femeie – două femei', 'женщина'],
      ['un fondator – doi fondatori', 'основатель'],
      ['un institut – două institute', 'институт'],
      ['un absolvent – doi absolvenți', 'выпускник'],
      ['o absolvire', 'окончание (учебного заведения)'],
      ['o cremă – două creme', 'крем'],
      ['o formulă – două formule', 'формула'],
      ['bătrânețe', 'старость'],
      ['o îmbătrânire', 'старение'],
      ['o substanță – două substanțe', 'вещество', 'Conținea substanțe chimice periculoase.', 'В нём были опасные химические вещества.', 'T1136862'],
      ['o convingere – două convingeri', 'убеждение'],
      ['un sediu – două sedii', 'штаб-квартира, местонахождение'],
      ['a înființa (înființez)', 'основывать'],
      ['a păcăli (păcălesc)', 'обманывать, перехитрить'],
      ['a încetini (încetinesc)', 'замедлять'],
      ['a afirma (afirm)', 'утверждать'],
      ['a constata (constat)', 'констатировать, обнаруживать'],
      ['a se îmbunătăți (se îmbunătățește)', 'улучшаться'],
      ['a renunța (renunț)', 'отказываться'],
      ['renumit, renumită', 'знаменитый'],
      ['uluit, uluită', 'поражённый'],
      ['neîncetat', 'непрестанно'],
      ['un premiu – două premii', 'премия, приз'],
      ['o descoperire – două descoperiri', 'открытие'],
      ['un cercetător – doi cercetători', 'исследователь'],
    ]},
    { group: 'Плюсквамперфект', items: [
      ['plecase', 'он (уже) ушёл', 'Când am sunat, el deja plecase.', 'Когда я позвонил, он уже ушёл.', 'T864492'],
      ['sosise', 'наступила, прибыл', 'Iarna sosise.', 'Наступила зима.', 'T7634678'],
      ['fusese', 'был (раньше)', 'Iarna fusese ușoară.', 'Зима была мягкой.', 'T7634672'],
      ['fusesem', 'я был (раньше)', 'Știam că fusesem acolo.', 'Я знал, что уже бывал там.', 'T10666373'],
      ['se terminase', 'закончился', 'Când am sosit noi, concertul se terminase.', 'Когда мы пришли, концерт уже закончился.', 'T2804815'],
      ['începuse', 'началась (уже)'],
      ['văzuse', 'видел (раньше)', 'El a explicat în detaliu ceea ce văzuse.', 'Он подробно объяснил, что видел.', 'T5138794'],
      ['rămăsese', 'осталось', 'Nu mai rămăsese nimic în frigider.', 'В холодильнике ничего не осталось.', 'T2634522'],
      ['plănuise', 'планировал', 'Tom a cheltuit mai mult decât plănuise.', 'Том потратил больше, чем планировал.', 'T10800596'],
      ['greșise', 'ошибся', 'Mary a spus că credea că Tom greșise.', 'Мэри сказала, что, по её мнению, Том ошибся.', 'T6595504'],
      ['rezolvaseși', 'ты решил (раньше)', 'Credeam că rezolvaseși totul.', 'Я думал, ты уже всё решил.', 'T12083828'],
      ['începusem', 'я начал (уже)', 'Începusem să îmi pierd cumpătul.', 'Я начинал терять самообладание.', 'T1137759'],
      ['a cheltui (cheltuiesc)', 'тратить'],
      ['a leșina (leșin)', 'терять сознание', 'Tom și-a dat seama că Mary leșinase.', 'Том понял, что Мэри потеряла сознание.', 'T10788644'],
      ['deja', 'уже', 'El deja plecase.', 'Он уже ушёл.', 'T5159084'],
    ]},
  ],

  texts: [
    { title: 'Ana Aslan (Ана Аслан)', src: ['ov2', 'Test 1, I'],
      task: 'Перескажи биографию, используя плюсквамперфект: «До того как основать институт, она уже… (absolvise, căutase)». Что значит слово Gerovital?',
      paras: [
        ['Ana Aslan este una dintre faimoasele femei din România, dar și din întreaga lume. Aceasta s-a născut pe data de 1 ianuarie 1897, iar până la vârsta de 91 de ani a trăit cu convingerea că poate păcăli bătrânețea. Este fondatoarea primului Institut de Geriatrie din lume pe care l-a înființat în 1952.',
          'Ана Аслан — одна из знаменитых женщин Румынии и всего мира. Она родилась 1 января 1897 года и до 91 года жила с убеждением, что может перехитрить старость. Она основала первый в мире Институт гериатрии в 1952 году.'],
        ['A fost absolventă a Facultății de Medicină din cadrul Universității din București. După absolvirea facultății, ea a căutat neîncetat formula neîmbătrânirii, pe care să o sintetizeze într-o cremă destinată femeilor. În anul 1952, Ana Aslan a inventat Gerovital H3, o cremă destinată femeilor de peste 40 de ani, având o acțiune în prevenirea și tratarea fenomenului de îmbătrânire.',
          'Она окончила медицинский факультет Бухарестского университета. После окончания она непрестанно искала формулу молодости, чтобы воплотить её в креме для женщин. В 1952 году Ана Аслан изобрела Gerovital H3 — крем для женщин старше 40 лет, предотвращающий и замедляющий старение.'],
        ['Numele produsului care a făcut-o celebră, cunoscută astăzi în întreaga lume, este un cuvânt format din gero care provine din limba greacă și înseamnă bătrân sau puternic și vital care vine din latinescul vita și înseamnă viață.',
          'Название продукта, который её прославил и сегодня известен во всём мире, состоит из «геро» — от греческого «старый» или «сильный» — и «витал» — от латинского vita, «жизнь».'],
        ['Fiind o mare pasionată de cardiologie, Ana Aslan a folosit procaina, un anestezic local care are și proprietăți secundare precum vasodilatația, în afecțiunile arteriale periferice. Starea pacienților s-a îmbunătățit atât de mult după folosirea substanței, încât medicii au fost uluiți.',
          'Страстно увлечённая кардиологией, Ана Аслан применила прокаин — местный анестетик, у которого есть и побочное сосудорасширяющее действие, — при болезнях периферических артерий. Состояние пациентов настолько улучшилось, что врачи были поражены.'],
      ],
      notes: [
        ['din cadrul', 'в составе, при'],
        ['pe care să o sintetizeze', 'чтобы воплотить её'],
        ['a face pe cineva celebru', 'прославить кого-либо'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'form', type: 'choice', title: 'Образуй плюсквамперфект',
      help: 'Из учебника (ov2, U7, упр. 4): действие, которое произошло раньше.',
      items: [
        { q: 'Noi ___ la teatru, când voi ați trecut pe la cămin. (a pleca)', opts: ['plecaserăm', 'plecasem', 'am plecat'], a: 'plecaserăm' },
        { q: 'Tu ___ un taxi, când ai văzut că este târziu. (a chema)', opts: ['chemaseși', 'chemase', 'chemasem'], a: 'chemaseși' },
        { q: 'Ea ___ la medic, când a simțit că face febră. (a fi)', opts: ['fusese', 'fusesem', 'a fost'], a: 'fusese' },
        { q: 'Voi ___ deja biletele de avion, când noi ne-am hotărât să venim cu voi. (a rezerva)', opts: ['rezervaserăți', 'rezervaserăm', 'rezervaseră'], a: 'rezervaserăți' },
        { q: 'Eu ___ în Constanța, înainte de a mă muta la București. (a locui)', opts: ['locuisem', 'locuise', 'locuiam'], a: 'locuisem' },
        { q: 'Noi ___ pe la bibliotecă, înainte de a merge la cursuri. (a trece)', opts: ['trecuserăm', 'trecusem', 'trecuseră'], a: 'trecuserăm' },
        { q: 'Ei ___ banii, înainte de a cumpăra apartamentul. (a împrumuta)', opts: ['împrumutaseră', 'împrumutase', 'împrumutaserăm'], a: 'împrumutaseră' },
        { q: 'Tu ___ planurile de vacanță, înainte de a discuta cu părinții. (a face)', opts: ['făcuseși', 'făcusem', 'făcuse'], a: 'făcuseși' },
        { q: 'El ___ rezultatele analizelor, înainte de a intra în operație. (a afla)', opts: ['aflase', 'aflasem', 'aflaseră'], a: 'aflase' },
      ] },
    { id: 'tbl', type: 'choice', title: 'Найди лицо',
      help: 'Формы из таблицы учебника (ov2, U7, упр. 5).',
      items: [
        { q: 'Eu ___ (a sublinia)', opts: ['subliniasem', 'subliniase', 'subliniaseră'], a: 'subliniasem' },
        { q: 'Tu ___ (a vedea)', opts: ['văzuseși', 'văzuse', 'văzusem'], a: 'văzuseși' },
        { q: 'El / ea ___ (a umple)', opts: ['umpluse', 'umplusem', 'umpluseră'], a: 'umpluse' },
        { q: 'Noi ___ (a vorbi)', opts: ['vorbiserăm', 'vorbiserăți', 'vorbiseră'], a: 'vorbiserăm' },
        { q: 'Ei / ele ___ (a scrie)', opts: ['scriseseră', 'scrisese', 'scriseserăm'], a: 'scriseseră' },
      ] },
    { id: 'tat', type: 'choice', title: 'Что случилось раньше?',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Când am sunat, el deja ___.', opts: ['plecase', 'pleca', 'pleacă'], a: 'plecase' },
        { q: 'Când am sosit noi, concertul ___.', opts: ['se terminase', 'se termină', 'se va termina'], a: 'se terminase' },
        { q: 'Ea a realizat că îl ___ înainte.', opts: ['văzuse', 'vede', 'va vedea'], a: 'văzuse' },
        { q: 'Tom a cheltuit mai mult decât ___.', opts: ['plănuise', 'plănuiește', 'va plănui'], a: 'plănuise' },
        { q: 'Nu mai ___ nimic în frigider.', opts: ['rămăsese', 'rămâne', 'va rămâne'], a: 'rămăsese' },
        { q: 'Când am intrat în clasă, profesoara ___ pe tablă cuvintele noi din lecție.', opts: ['scria', 'se scrie', 's-a scris'], a: 'scria' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Când am sunat,', 'el', 'deja', 'plecase.'], a: 'Când am sunat, el deja plecase.' },
        { words: ['El a explicat', 'în detaliu', 'ceea ce', 'văzuse.'], a: 'El a explicat în detaliu ceea ce văzuse.' },
        { words: ['Credeam', 'că', 'rezolvaseși', 'totul.'], a: 'Credeam că rezolvaseși totul.' },
        { words: ['Zombii', 'înconjuraseră', 'complet', 'casa.'], a: 'Zombii înconjuraseră complet casa.' },
      ] },
  ],

  sentences: [
    ['Наступила зима.', 'Iarna sosise.'],
    ['Осень уже вступила в свои права.', 'Toamna înaintase.'],
    ['Зима была мягкой.', 'Iarna fusese ușoară.'],
    ['Он уже ушёл.', 'El deja plecase.'],
    ['Когда я позвонил, он уже ушёл.', 'Când am sunat, el deja plecase.'],
    ['Когда мы пришли, концерт уже закончился.', 'Când am sosit noi, concertul se terminase.'],
    ['Когда я познакомился с ней в Бухаресте, Анка была студенткой.', 'Când o întâlnisem în București, Anca era studentă.'],
    ['Я знал, что уже бывал там.', 'Știam că fusesem acolo.'],
    ['Тому надоела его работа.', 'Tom se săturase de jobul lui.'],
    ['Я думал, ты уже всё решил.', 'Credeam că rezolvaseși totul.'],
    ['Я начинал терять самообладание.', 'Începusem să îmi pierd cumpătul.'],
    ['Мужчина напился как свинья.', 'Bărbatul se îmbătase ca un porc.'],
    ['В холодильнике ничего не осталось.', 'Nu mai rămăsese nimic în frigider.'],
    ['Зомби полностью окружили дом.', 'Zombii înconjuraseră complet casa.'],
    ['Она поняла, что уже видела его раньше.', 'Ea a realizat că îl văzuse înainte.'],
    ['Том понял, что Мэри потеряла сознание.', 'Tom și-a dat seama că Mary leșinase.'],
    ['Том хотел, чтобы все думали, что он умер.', 'Tom voia ca toți să creadă că murise.'],
    ['Том потратил больше, чем планировал.', 'Tom a cheltuit mai mult decât plănuise.'],
    ['Он подробно объяснил, что видел.', 'El a explicat în detaliu ceea ce văzuse.'],
    ['Мэри сказала, что, по её мнению, Том ошибся.', 'Mary a spus că credea că Tom greșise.'],
  ],
});
