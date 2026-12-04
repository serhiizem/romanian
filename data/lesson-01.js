/* Урок 1 · по учебникам: md1 1.2–1.3 «Cine ești?», «Bine ați venit!»; ov1 U2 «O țară nouă, prieteni noi». */
COURSE.lesson({
  id: 'L01',
  num: 1,
  title: 'Знакомство. Глагол a fi',
  intro: 'Личные местоимения, глагол <b>a fi</b> «быть» в настоящем времени, вопрос и отрицание, вежливое <b>dumneavoastră</b>. Как представиться, сказать, откуда ты и на каких языках говоришь. Национальности: мужская и женская форма.',

  grammar: `
<h3 class="sub">1. Личные местоимения и a fi</h3>
<p>В отличие от русского, связка «есть» <b>не опускается</b>: <i>Eu <b>sunt</b> student</i> — я студент. Местоимение, наоборот, часто опускают — форма глагола и так показывает лицо: <i>Sunt inginer.</i></p>
<table class="rule small conj1">
  <tbody>
    <tr><th>eu</th><td><b>sunt</b></td><td>я есть</td></tr>
    <tr><th>tu</th><td><b>ești</b></td><td>ты есть</td></tr>
    <tr><th>el / ea</th><td><b>este</b> (e)</td><td>он / она есть</td></tr>
    <tr><th>noi</th><td><b>suntem</b></td><td>мы есть</td></tr>
    <tr><th>voi</th><td><b>sunteți</b></td><td>вы есть</td></tr>
    <tr><th>ei / ele</th><td><b>sunt</b></td><td>они есть</td></tr>
  </tbody>
</table>
<ul>
  <li><i>eu sunt</i> и <i>ei sunt</i> совпадают — различает местоимение или контекст.</li>
  <li><b>el</b> [йел] — он, <b>ea</b> [йа] — она; <b>ei</b> [йей] — они (м. или смешанная группа), <b>ele</b> [йеле] — они (только женщины).</li>
  <li><i>este</i> в речи часто сокращается до <b>e</b>: <i>Ea e studentă.</i></li>
</ul>

<h3 class="sub">2. Отрицание и вопрос</h3>
<p>Отрицание — <b>nu</b> перед глаголом: <i>Nu sunt medic. Ea nu este din Italia.</i> В разговоре: <i>nu e, nu-i, nu-s</i>.</p>
<p>Вопрос — интонацией, порядок слов тот же: <i>Ești student?</i> — Ты студент? Вопросительные слова:</p>
<table class="rule small">
  <tbody>
    <tr><th>cine?</th><td>кто?</td><td><i>Cine este el? — El este Marian.</i></td></tr>
    <tr><th>ce?</th><td>что? кто по профессии / национальности?</td><td><i>Ce ești tu? — Eu sunt profesoară.</i></td></tr>
    <tr><th>unde?</th><td>где?</td><td><i>Unde sunteți voi? — Noi suntem în clasă.</i></td></tr>
    <tr><th>de unde?</th><td>откуда?</td><td><i>De unde este Cristina? — Din România.</i></td></tr>
  </tbody>
</table>
<p class="cmp"><b>în</b> — в (где?): <i>Sunt în Constanța.</i> &nbsp; <b>din</b> — из (откуда?): <i>Sunt din Rusia.</i></p>

<h3 class="sub">3. Вежливое обращение</h3>
<p><b>Dumneavoastră</b> (сокр. <i>dvs.</i>) — «Вы» одному человеку. Глагол — во 2-м лице мн. ч., как с <i>voi</i>: <i>Dumneavoastră <b>sunteți</b> doamna Costaș?</i>
  Но существительное остаётся в ед. ч.: <i>Sunteți inginer?</i> — Вы инженер? (одному) / <i>Sunteți ingineri?</i> — Вы инженеры? (нескольким).</p>
<table class="rule small">
  <thead><tr><th>на «ты»</th><th>на «вы»</th></tr></thead>
  <tbody>
    <tr><td>Cum te numești? — Mă numesc Ana.</td><td>Cum vă numiți? — Mă numesc Ana.</td></tr>
    <tr><td>Cum te cheamă? — Mă cheamă Ana.</td><td>Cum vă cheamă? — Mă cheamă Ana.</td></tr>
    <tr><td>Bine ai venit! — Bine te-am găsit!</td><td>Bine ați venit! — Bine v-am găsit!</td></tr>
  </tbody>
</table>
<p>Обращение к человеку: <i>domnule Burlacu, doamnă Burlacu</i> (о нём/о ней: <i>domnul Burlacu, doamna Burlacu</i>).</p>

<h3 class="sub">4. Профессии и национальности: мужской и женский род</h3>
<p>Женская форма чаще всего образуется суффиксами <b>-ă, -că, -oaică</b>:</p>
<table class="rule small">
  <tbody>
    <tr><th>-ă</th><td>student → student<b>ă</b>, profesor → profesoar<b>ă</b>, polonez → polonez<b>ă</b></td></tr>
    <tr><th>-că</th><td>român → român<b>că</b>, moldovean → moldovean<b>că</b>, italian → italian<b>că</b></td></tr>
    <tr><th>-oaică</th><td>rus → rus<b>oaică</b>, englez → englez<b>oaică</b>, neamț → nemț<b>oaică</b>, francez → franțuz<b>oaică</b></td></tr>
  </tbody>
</table>
<div class="tip warn"><p>Язык — отдельное слово женского рода: <i>limba <b>română</b>, limba <b>rusă</b>, limba <b>franceză</b></i>. Ср.: <i>Ea este <b>româncă</b></i> (национальность), <i>Ea vorbește limba <b>română</b></i> (язык). С маленькой буквы!</p></div>
<p>Профессия после <i>a fi</i> — без артикля: <i>Sunt inginer. Ea este medic.</i> (Многие профессии не меняются: <i>Ea este medic / inginer.</i>)</p>
`,

  words: [
    { group: 'Местоимения и a fi', items: [
      ['a fi (sunt)', 'быть (я есть…)', 'Eu sunt profesor.', 'Я учитель.', 'T8774062'],
      ['eu', 'я', 'Eu nu sunt avocat.', 'Я не адвокат.', 'T11950928'],
      ['tu', 'ты', 'Tu ești un șofer bun.', 'Ты хороший водитель.', 'T13603891'],
      ['el', 'он', 'El este american.', 'Он американец.', 'T5003076'],
      ['ea', 'она', 'Ea este acasă.', 'Она дома.', 'T8829123'],
      ['noi', 'мы', 'Noi suntem fizicieni.', 'Мы физики.', 'T9817388'],
      ['voi', 'вы (несколько человек)', 'Voi sunteți copii.', 'Вы дети.', 'T1278789'],
      ['ei / ele', 'они (м. / ж.)', 'Ele nu sunt brazilience.', 'Они (ж.) не бразильянки.', 'T12088368'],
      ['dumneavoastră (dvs.)', 'Вы (вежливо)', 'Bine. Și dumneavoastră?', 'Хорошо. А Вы?', 'T3521503'],
    ]},
    { group: 'Вопросы и связки', items: [
      ['cine?', 'кто?', 'Cine este acasă?', 'Кто дома?', 'T5908758'],
      ['ce?', 'что? кто (по профессии)?', 'Ce limbă vorbiți acasă?', 'На каком языке вы говорите дома?', 'T12169576'],
      ['unde?', 'где?', 'Unde ești?', 'Где ты?', 'T3582442'],
      ['de unde?', 'откуда?', 'De unde ești?', 'Откуда ты?', 'T4948874'],
      ['în', 'в (где?)', 'Sunt în Constanța.', 'Я в Констанце.'],
      ['din', 'из (откуда?)', 'Sunt din Rusia.', 'Я из России.', 'T8914812'],
      ['da / nu', 'да / нет, не', 'Nu sunt medic.', 'Я не врач.', 'T2634581'],
      ['și', 'и; тоже', 'Aici și acum.', 'Здесь и сейчас.', 'T5949626'],
      ['dar', 'но; а', 'E sărac, dar cinstit.', 'Он беден, но честен.', 'T1185063'],
      ['sau', 'или', 'Cafea sau ceai?', 'Кофе или чай?', 'T1201333'],
      ['acum', 'сейчас, теперь', 'Știu acum.', 'Теперь знаю.', 'T6586039'],
      ['aici', 'здесь', 'E bine aici.', 'Здесь хорошо.', 'T6061191'],
      ['acolo', 'там', 'El nu mai locuiește acolo.', 'Он там больше не живёт.', 'T2708225'],
      ['puțin', 'немного, чуть-чуть', 'Sunt puțin obosit.', 'Я немного устал.', 'T12047710'],
    ]},
    { group: 'Знакомство', items: [
      ['a se numi (mă numesc)', 'называться: меня зовут', 'Cum vă numiți?', 'Как Вас зовут?', 'T406815'],
      ['Cum te cheamă? — Mă cheamă…', 'Как тебя зовут? — Меня зовут…'],
      ['Îmi pare bine de cunoștință!', 'Приятно познакомиться!', 'Îmi pare bine de cunoștință!', 'Очень приятно.', 'T4948760'],
      ['Și mie!', 'Мне тоже!', 'Și mie îmi pare bine de cunoștință.', 'Мне тоже приятно познакомиться.', 'T8862606'],
      ['a vorbi (vorbesc)', 'говорить', 'Vorbești engleză?', 'Ты говоришь по-английски?', 'T399605'],
      ['a învăța (învăț)', 'учить, учиться', 'Învăț spaniola.', 'Я учу испанский.', 'T4422294'],
      ['un nume – două nume', 'имя; фамилия', 'Care e numele tău complet?', 'Как твоё полное имя?', 'T5024510'],
      ['un prenume – două prenume', 'имя (личное)', 'Prenumele meu este Maria.', 'Моё имя — Мария.'],
      ['o limbă – două limbi', 'язык', 'Ce limbi studiați?', 'Какие языки вы изучаете?', 'T8921729'],
      ['o țară – două țări', 'страна', 'România este o țară frumoasă.', 'Румыния — прекрасная страна.', 'T1144727'],
      ['un oraș – două orașe', 'город', 'Ce oraș frumos!', 'Какой прекрасный город!', 'T6582847'],
      ['un sat – două sate', 'село, деревня', 'Este un sat.', 'Это деревня.', 'T6066284'],
      ['un prieten – doi prieteni', 'друг', 'Suntem prieteni buni.', 'Мы добрые друзья.', 'T2348500'],
      ['un coleg – doi colegi', 'коллега, однокурсник', 'Ei sunt colegii mei.', 'Они мои однокурсники.', 'T584410'],
      ['o colegă – două colege', 'коллега (ж.)'],
      ['un domn – doi domni', 'господин', 'Bună ziua, domnule Burlacu!', 'Добрый день, господин Бурлаку!'],
      ['o doamnă – două doamne', 'госпожа, дама', 'Bună ziua, doamnă Burlacu!', 'Добрый день, госпожа Бурлаку!'],
    ]},
    { group: 'Профессии', items: [
      ['un student – doi studenți', 'студент', 'Ești student?', 'Ты студент?', 'T3609915'],
      ['o studentă – două studente', 'студентка', 'Sunt studentă la biologie.', 'Я студентка-биолог.', 'T8878622'],
      ['un profesor – doi profesori', 'учитель, преподаватель', 'Nu sunt profesor.', 'Я не учитель.', 'T2639126'],
      ['o profesoară – două profesoare', 'учительница', 'Nu sunt profesoară.', 'Я не учительница.', 'T2639127'],
      ['un inginer – doi ingineri', 'инженер', 'Sunteți inginer?', 'Вы инженер?', 'T8423765'],
      ['un medic – doi medici', 'врач', 'E el medic?', 'Он врач?', 'T5003072'],
      ['un șofer – doi șoferi', 'водитель', 'Este șofer de autobuz.', 'Он водитель автобуса.', 'T8809634'],
      ['un avocat – doi avocați', 'адвокат, юрист', 'Eu nu sunt avocat.', 'Я не адвокат.', 'T11950928'],
    ]},
    { group: 'Национальности и языки', items: [
      ['român / româncă', 'румын / румынка', 'Ești româncă?', 'Ты румынка?', 'T9014821'],
      ['rus / rusoaică', 'русский / русская', 'Ești rus, nu-i așa?', 'Ты русский, да?', 'T8732160'],
      ['moldovean / moldoveancă', 'молдаванин / молдаванка'],
      ['ucrainean / ucraineancă', 'украинец / украинка'],
      ['francez / franțuzoaică', 'француз / француженка'],
      ['neamț / nemțoaică', 'немец / немка'],
      ['englez / englezoaică', 'англичанин / англичанка'],
      ['italian / italiancă', 'итальянец / итальянка'],
      ['limba română / rusă / engleză', 'румынский / русский / английский язык', 'Vorbesc limba rusă.', 'Я говорю по-русски.', 'T8834365'],
    ]},
  ],

  texts: [
    { title: 'Să facem cunoștință! (Давайте познакомимся!)', src: ['md1', 'урок 1.3, упр. 10'],
      task: 'Прочитай и ответь на вопросы в упражнении «Вопросы к тексту».',
      paras: [
        ['Bună ziua, prieteni! Eu sunt Olga Burlacu, sunt din Republica Moldova, din orașul Orhei. Eu sunt manager. Eu vorbesc limbile română, rusă și engleză. Ei sunt colegii mei. Să facem cunoștință!',
          'Добрый день, друзья! Я Ольга Бурлаку, я из Республики Молдова, из города Орхей. Я менеджер. Я говорю на румынском, русском и английском языках. Это мои коллеги. Давайте познакомимся!'],
        ['El este Victor. Victor este din orașul Comrat, din satul Gaidar. Victor vorbește limbile găgăuză, rusă, engleză și puțin limba română.',
          'Это Виктор. Виктор из города Комрат, из села Гайдар. Виктор говорит на гагаузском, русском, английском и немного на румынском.'],
        ['Ea este Elena. Elena este din raionul Taraclia, din satul Valea Perjei. Elena vorbește limbile bulgară, rusă, acum învață limba română.',
          'Это Елена. Елена из Тараклийского района, из села Валя Пержей. Елена говорит на болгарском, русском, сейчас учит румынский.'],
        ['Ea este Laura Tomassoni. Ea este din Italia, din orașul Milano. Acum ea este în Moldova. Laura nu vorbește limba română, dar vorbește limbile italiană și engleză. Ea învață limba română.',
          'Это Лаура Томассони. Она из Италии, из Милана. Сейчас она в Молдове. Лаура не говорит по-румынски, но говорит по-итальянски и по-английски. Она учит румынский.'],
      ],
      notes: [
        ['Să facem cunoștință!', 'Давайте познакомимся!'],
        ['limbile română, rusă și engleză', 'языки румынский, русский и английский (limbile — мн. ч. от limba)'],
        ['raionul', 'район (в Молдове)'],
        ['vorbește, învață', 'он/она говорит, учит — формы глаголов a vorbi, a învăța (урок 5, 7)'],
      ],
    },
  ],

  dialogues: [
    { title: 'Bine ați venit!', src: ['md1', 'урок 1.3, упр. 1'], lines: [
      ['Victoria Lungu', 'Bună ziua! Dumneavoastră sunteți doamna Ana Costaș?', 'Добрый день! Вы — госпожа Ана Косташ?'],
      ['Ana Costaș', 'Bună ziua! Da, sunt Ana Costaș.', 'Добрый день! Да, я Ана Косташ.'],
      ['Victoria Lungu', 'Bine ați venit!', 'Добро пожаловать!'],
      ['Ana Costaș', 'Bine v-am găsit!', 'Рада встрече!'],
      ['Victoria Lungu', 'De unde sunteți dumneavoastră?', 'Откуда вы?'],
      ['Ana Costaș', 'Sunt din raionul Basarabeasca, din satul Bogdanovca, dar dumneavoastră?', 'Я из Бессарабского района, из села Богдановка, а вы?'],
      ['Victoria Lungu', 'Eu sunt din orașul Bălți.', 'Я из города Бельцы.'],
      ['Ana Costaș', 'Dumneavoastră sunteți designer?', 'Вы дизайнер?'],
      ['Victoria Lungu', 'Nu sunt designer, sunt arhitectă.', 'Я не дизайнер, я архитектор.'],
      ['Victoria Lungu', 'Îmi pare bine de cunoștință!', 'Приятно познакомиться!'],
      ['Ana Costaș', 'Și mie!', 'Мне тоже!'],
    ]},
    { title: 'В университете', src: ['ov1', 'U2, упр. 3 A'], lines: [
      ['Profesoara', 'Bună ziua!', 'Добрый день!'],
      ['Ahmed', 'Bună ziua, doamnă!', 'Добрый день!'],
      ['Profesoara', 'Eu sunt Laura Marinescu. Sunt profesoară de limba română. Tu cine ești?', 'Я Лаура Маринеску. Я преподаватель румынского языка. А ты кто?'],
      ['Ahmed', 'Eu sunt Ahmed. Sunt student.', 'Я Ахмед. Я студент.'],
      ['Profesoara', 'Unde?', 'Где?'],
      ['Ahmed', 'La Universitatea „Ovidius“ din Constanța.', 'В университете «Овидиус» в Констанце.'],
      ['Profesoara', 'De unde ești?', 'Откуда ты?'],
      ['Ahmed', 'Sunt din Turcia. Eu sunt turc.', 'Я из Турции. Я турок.'],
      ['Profesoara', 'Bine ai venit în România!', 'Добро пожаловать в Румынию!'],
      ['Ahmed', 'Bine v-am găsit!', 'Рад быть здесь!'],
    ]},
    { title: 'Студенты Erasmus', src: ['ov1', 'U2, упр. 3 B'], lines: [
      ['Maria', 'Bună! Eu sunt Maria.', 'Привет! Я Мария.'],
      ['Sara', 'Bună, Maria!', 'Привет, Мария!'],
      ['Maria', 'Cine sunteți voi?', 'А вы кто?'],
      ['Sara', 'Noi suntem Sara și Viktor.', 'Мы Сара и Виктор.'],
      ['Maria', 'Sunteți studenți străini?', 'Вы иностранные студенты?'],
      ['Viktor', 'Da. Eu sunt student Erasmus, la Facultatea de Stomatologie și Sara este masterandă la Facultatea de Farmacie.', 'Да. Я студент по программе Erasmus на стоматологическом факультете, а Сара — магистрантка фармацевтического факультета.'],
      ['Maria', 'Îmi pare bine de cunoștință! De unde sunteți?', 'Приятно познакомиться! Откуда вы?'],
      ['Sara', 'Eu sunt din Maroc, iar Viktor este din Albania.', 'Я из Марокко, а Виктор из Албании.'],
    ]},
    { title: 'Ce limbi vorbiți?', src: ['md1', 'урок 1.3, упр. 9'], lines: [
      ['Elena', 'Bună ziua. Bine ați venit! Mă numesc Elena Costru. Dumneavoastră cum Vă numiți?', 'Добрый день. Добро пожаловать! Меня зовут Елена Костру. А как Вас зовут?'],
      ['David', 'Bine V-am găsit. Eu sunt David Du Mont.', 'Рад встрече. Я Давид Дю Мон.'],
      ['Elena', 'De unde sunteți?', 'Откуда Вы?'],
      ['David', 'Sunt din Franța, din orașul Liège. Sunt francez.', 'Я из Франции, из города Льеж. Я француз.'],
      ['Elena', 'Ce limbi vorbiți?', 'На каких языках Вы говорите?'],
      ['David', 'Vorbesc limbile franceză, engleză, spaniolă.', 'Я говорю по-французски, по-английски, по-испански.'],
      ['Elena', 'Vorbiți limba română?', 'Вы говорите по-румынски?'],
      ['David', 'Da, vorbesc puțin limba română. Acum învăț limba română la cursuri.', 'Да, немного говорю. Сейчас учу румынский на курсах.'],
      ['Elena', 'Succes!', 'Успехов!'],
    ]},
  ],

  sets: [
    { id: 'fi', type: 'choice', opts: ['sunt', 'ești', 'este', 'suntem', 'sunteți'], title: 'a fi: выбери форму',
      help: 'Предложения из учебника (md1, урок 1.2, упр. 6; ov1, U2, упр. 5).',
      items: [
        { q: 'Noi ___ colegi.', a: 'suntem' },
        { q: 'El ___ inginer.', a: 'este' },
        { q: 'Tu ___ secretară?', a: 'ești' },
        { q: 'Eu nu ___ director.', a: 'sunt' },
        { q: 'Ei ___ jurnaliști.', a: 'sunt' },
        { q: 'Voi ___ cursanți.', a: 'sunteți' },
        { q: 'Tu ___ șofer?', a: 'ești' },
        { q: 'Ea ___ economist.', a: 'este' },
        { q: 'Voi ___ turci.', a: 'sunteți' },
        { q: 'Ele nu ___ englezoaice.', a: 'sunt' },
        { q: 'Tu cine ___?', a: 'ești' },
        { q: 'Dumneavoastră ___ profesor de matematică?', a: 'sunteți', note: 'Dumneavoastră + глагол мн. ч., но profesor — ед. ч.: обращение к одному человеку.' },
        { q: 'Noi ___ farmaciști.', a: 'suntem' },
        { q: 'Ei ___ africani din Camerun.', a: 'sunt' },
      ] },
    { id: 'pron', type: 'choice', title: 'Кто? Выбери местоимение',
      help: 'Смотри на форму глагола и на род/число существительного (ov1, U2, упр. 5).',
      items: [
        { q: '___ ești studentă la Facultatea de Istorie.', opts: ['Tu', 'Eu', 'Ea'], a: 'Tu' },
        { q: '___ nu sunt român.', opts: ['Eu', 'Ei', 'Tu'], a: 'Eu', note: 'român — ед. ч., значит eu, а не ei.' },
        { q: '___ suntem în facultate.', opts: ['Voi', 'Noi', 'Ei'], a: 'Noi' },
        { q: '___ sunteți doctor.', opts: ['Voi', 'Dumneavoastră', 'Ei'], a: 'Dumneavoastră', note: 'sunteți + doctor в ед. ч. — вежливое обращение к одному.' },
        { q: '___ sunt secretară la Universitatea „Ovidius“.', opts: ['Eu', 'Ele', 'Ea'], a: 'Eu' },
        { q: '___ sunteți mecanici.', opts: ['Voi', 'Noi', 'Ei'], a: 'Voi' },
        { q: '___ nu sunt franțuzoaice.', opts: ['Ele', 'Ea', 'Noi'], a: 'Ele' },
        { q: '___ sunt marinari.', opts: ['Ei', 'El', 'Voi'], a: 'Ei' },
      ] },
    { id: 'nat', type: 'choice', title: 'Национальность и язык',
      help: 'По модели учебника (ov1, U2, упр. 2): Johan este din Germania. Johan este neamț, vorbește limba germană.',
      items: [
        { q: 'Mireille este din Franța. Mireille este ___.', opts: ['franțuzoaică', 'francez', 'franceză'], a: 'franțuzoaică' },
        { q: 'Mireille vorbește limba ___.', opts: ['franceză', 'francez', 'franțuzoaică'], a: 'franceză' },
        { q: 'Alexandru este din România. Alexandru este ___.', opts: ['român', 'română', 'româncă'], a: 'român' },
        { q: 'Laura este din Italia. Laura este ___.', opts: ['italiancă', 'italiană', 'italian'], a: 'italiancă' },
        { q: 'Johan este din Germania. Johan este ___.', opts: ['neamț', 'german', 'nemțoaică'], a: 'neamț' },
        { q: 'Olga este din Rusia. Olga este ___.', opts: ['rusoaică', 'rusă', 'rus'], a: 'rusoaică' },
        { q: 'Olga vorbește limba ___.', opts: ['rusă', 'rusoaică', 'rus'], a: 'rusă' },
        { q: 'John și Elisabeth sunt din Anglia. Ei vorbesc limba ___.', opts: ['engleză', 'englezoaică', 'englez'], a: 'engleză' },
      ] },
    { id: 'text', type: 'choice', title: 'Вопросы к тексту «Să facem cunoștință!»',
      help: 'Вопросы из учебника (md1, урок 1.3, упр. 10).',
      items: [
        { q: 'De unde este Olga Burlacu? — Din orașul ___.', opts: ['Orhei', 'Comrat', 'Milano'], a: 'Orhei' },
        { q: 'Ce este Olga Burlacu? — Ea este ___.', opts: ['manager', 'profesoară', 'studentă'], a: 'manager' },
        { q: 'De unde este Victor? — Din orașul ___.', opts: ['Comrat', 'Orhei', 'Taraclia'], a: 'Comrat' },
        { q: 'Victor vorbește în limba română? — Da, ___.', opts: ['puțin', 'foarte bine', 'nu'], a: 'puțin' },
        { q: 'Ce limbi vorbește Elena? — Limbile bulgară și ___.', opts: ['rusă', 'italiană', 'găgăuză'], a: 'rusă' },
        { q: 'Unde este acum Laura? — Acum ea este în ___.', opts: ['Moldova', 'Italia', 'Milano'], a: 'Moldova' },
        { q: 'Laura vorbește în limba română? — ___, nu vorbește.', opts: ['Nu', 'Da', 'Puțin'], a: 'Nu' },
      ] },
    { id: 'match', type: 'choice', title: 'Найди ответ',
      help: 'Соответствия из учебника (md1, урок 1.3, упр. 4).',
      items: [
        { q: '— Bine ați venit! — ___', opts: ['Bine v-am găsit!', 'Și mie!', 'Mă numesc Elena Florea.'], a: 'Bine v-am găsit!' },
        { q: '— Dumneavoastră cum Vă numiți? — ___', opts: ['Mă numesc Elena Florea.', 'Eu sunt în Anenii Noi.', 'Și mie!'], a: 'Mă numesc Elena Florea.' },
        { q: '— Unde sunteți Dumneavoastră? — ___', opts: ['Eu sunt în Anenii Noi.', 'Eu sunt din orașul Drochia.', 'Bine v-am găsit!'], a: 'Eu sunt în Anenii Noi.' },
        { q: '— Îmi pare bine! — ___', opts: ['Și mie!', 'Bine v-am găsit!', 'Da, sunt din orașul Cimișlia.'], a: 'Și mie!' },
        { q: '— De unde sunteți Dumneavoastră? — ___', opts: ['Eu sunt din orașul Drochia.', 'Eu sunt în Anenii Noi.', 'Mă numesc Elena Florea.'], a: 'Eu sunt din orașul Drochia.' },
      ] },
    { id: 'order', type: 'order', title: 'Собери вопрос',
      items: [
        { words: ['De unde', 'sunteți', 'dumneavoastră?'], a: 'De unde sunteți dumneavoastră?' },
        { words: ['Cum', 'te', 'numești?'], a: 'Cum te numești?' },
        { words: ['Care', 'este', 'numele', 'tău', 'de familie?'], a: 'Care este numele tău de familie?' },
        { words: ['Ce', 'limbi', 'vorbiți?'], a: 'Ce limbi vorbiți?' },
        { words: ['Vorbiți', 'limba', 'română?'], a: 'Vorbiți limba română?' },
        { words: ['Tu', 'cine', 'ești?'], a: 'Tu cine ești?' },
      ] },
  ],

  sentences: [
    ['Ты студент?', 'Ești student?'],
    ['Вы студенты?', 'Sunteți studenți?'],
    ['Я инженер.', 'Sunt inginer.'],
    ['Вы инженер?', 'Sunteți inginer?'],
    ['Я не врач.', 'Nu sunt medic.'],
    ['Я не учительница.', 'Nu sunt profesoară.'],
    ['Как тебя зовут?', 'Cum te numești?'],
    ['Как Вас зовут?', 'Cum vă numiți?'],
    ['Откуда ты?', 'De unde ești?'],
    ['Откуда вы, друзья?', 'De unde sunteți, prieteni?'],
    ['Я из России.', 'Sunt din Rusia.'],
    ['Я из Франции, а ты?', 'Eu sunt din Franța, tu?'],
    ['Ты румынка?', 'Ești româncă?'],
    ['Ты русский, да?', 'Ești rus, nu-i așa?'],
    ['Он американец.', 'El este american.'],
    ['Кто мы?', 'Cine suntem noi?'],
    ['Я говорю по-русски.', 'Vorbesc limba rusă.'],
    ['Ты говоришь по-английски?', 'Vorbești limba engleză?'],
    ['Мы не друзья.', 'Nu suntem prieteni.'],
    ['Приятно познакомиться!', 'Îmi pare bine de cunoștință!'],
  ],
});
