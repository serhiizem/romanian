/* Урок 12 · по учебникам: ov1 U11 «Profesii și meserii» (будущее литературное и разговорное), md1 8.4 (voi gusta, vei comanda). */
COURSE.lesson({
  id: 'L12',
  num: 12,
  title: 'Будущее время',
  intro: 'У румынского два будущих времени. <b>Литературное</b>: <i>voi lucra</i> — вспомогательный <i>voi, vei, va…</i> + инфинитив (как английское <i>will</i>). <b>Разговорное</b>: <i>o să lucrez</i> — неизменяемое <i>o</i> + конъюнктив. Значат одно и то же; в речи чаще второе, в текстах — первое. Тема — профессии, качества, планы.',

  grammar: `
<h3 class="sub">1. Литературное будущее: voi + инфинитив</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>вспомогательный</th><th>a lucra</th><th>a se gândi</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td><b>voi</b></td><td>voi lucra</td><td>mă voi gândi</td></tr>
    <tr><th>tu</th><td><b>vei</b></td><td>vei lucra</td><td>te vei gândi</td></tr>
    <tr><th>el / ea</th><td><b>va</b></td><td>va lucra</td><td>se va gândi</td></tr>
    <tr><th>noi</th><td><b>vom</b></td><td>vom lucra</td><td>ne vom gândi</td></tr>
    <tr><th>voi</th><td><b>veți</b></td><td>veți lucra</td><td>vă veți gândi</td></tr>
    <tr><th>ei / ele</th><td><b>vor</b></td><td>vor lucra</td><td>se vor gândi</td></tr>
  </tbody>
</table>
<p>Инфинитив — без частицы <i>a</i>: <i>Voi pleca. Va fi frig. Vom vedea.</i> Отрицание: <i>Nu voi pleca. Nu va lua mult.</i></p>
<p class="cmp">Не путай: <i>voi</i> — и «вы», и «я буду»: <i>Voi veți veni?</i> — Вы придёте? <i>Eu voi veni.</i> — Я приду. И <i>vor</i> — «они будут», а <i>vreau, vrei, vrea</i> — «хотеть» (урок 6).</p>

<h3 class="sub">2. Разговорное будущее: o să + конъюнктив</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>eu</th><td>o să merg</td></tr>
    <tr><th>tu</th><td>o să mergi</td></tr>
    <tr><th>el / ea</th><td>o să meargă</td></tr>
    <tr><th>noi</th><td>o să mergem</td></tr>
    <tr><th>voi</th><td>o să mergeți</td></tr>
    <tr><th>ei / ele</th><td>o să meargă</td></tr>
  </tbody>
</table>
<p><i>o</i> не меняется; после <i>să</i> — форма конъюнктива (урок 9), значит в 3-м лице <i>o să meargă, o să plouă, o să vină</i>. Отрицание: <i>nu o să / n-o să merg</i>.</p>

<h3 class="sub">3. Когда — тогда</h3>
<p>После <i>când</i> и <i>dacă</i> о будущем можно говорить и в будущем, и в настоящем: <i>Vei ajunge acolo unde vei dori, dacă vei învăța.</i> = <i>Ce vei face după ce termini facultatea?</i></p>
`,

  words: [
    { group: 'Профессии', items: [
      ['un polițist – doi polițiști', 'полицейский', 'Este un polițist afară.', 'На улице полицейский.', 'T9860172'],
      ['un vânzător – doi vânzători', 'продавец (ж. vânzătoare)', 'Tom nu este vânzător.', 'Том не продавец.', 'T8979781'],
      ['un contabil – doi contabili', 'бухгалтер', 'Contabilul și casierul sunt frați.', 'Бухгалтер и кассир — братья.', 'T12038410'],
      ['un traducător – doi traducători', 'переводчик', 'Sunt traducător.', 'Я переводчик.', 'T1111129'],
      ['un ziarist – doi ziariști', 'журналист'],
      ['un director – doi directori', 'директор', 'Vreau să vorbesc cu directorul.', 'Я хочу поговорить с директором.', 'T5197053'],
      ['un actor – doi actori', 'актёр (ж. actriță)'],
      ['un pictor – doi pictori', 'художник'],
      ['un farmacist – doi farmaciști', 'фармацевт'],
      ['un reporter – doi reporteri', 'репортёр'],
      ['o profesie – două profesii', 'профессия'],
      ['o meserie – două meserii', 'ремесло, профессия'],
      ['o carieră – două cariere', 'карьера'],
      ['un viitor', 'будущее; viitor, viitoare — будущий, следующий', 'Viitorul este incert.', 'Будущее неопределённо.', 'T4148230'],
    ]},
    { group: 'Качества', items: [
      ['răbdător, răbdătoare', 'терпеливый', 'Trebuie să fiu mai răbdător.', 'Мне нужно быть терпеливее.', 'T8914857'],
      ['leneș, leneșă', 'ленивый', 'Nu fi leneș.', 'Не ленись.', 'T13972517'],
      ['sincer, sinceră', 'искренний, честный', 'Ești sincer.', 'Ты откровенен.', 'T11515818'],
      ['politicos, politicoasă', 'вежливый', 'Te rugăm să fii politicos.', 'Пожалуйста, будь вежлив.', 'T476863'],
      ['curajos, curajoasă', 'смелый', 'Ești foarte curajos.', 'Ты очень смелый.', 'T6542506'],
      ['generos, generoasă', 'щедрый', 'El este generos cu banii lui.', 'Он щедр со своими деньгами.', 'T5196980'],
      ['zgârcit, zgârcită', 'скупой', 'Nu fi zgârcit.', 'Не жадничай.', 'T4984239'],
      ['vorbăreț, vorbăreață', 'разговорчивый', 'Prietenul meu este un om vorbăreț.', 'Мой друг говорлив.', 'T9860147'],
      ['organizat, organizată', 'организованный'],
      ['o calitate – două calități', 'качество, достоинство'],
      ['un defect – două defecte', 'недостаток'],
    ]},
    { group: 'Глаголы и время', items: [
      ['a deveni (devin)', 'становиться', 'Ce vom deveni?', 'Кем мы станем?', 'T10893168'],
      ['a reuși (reușesc)', 'удаваться, преуспевать', 'Vei reuși.', 'У тебя получится.', 'T6673378'],
      ['a renunța (renunț)', 'отказываться, сдаваться', 'Nu renunța.', 'Не сдавайся.', 'T8931255'],
      ['a călători (călătoresc)', 'путешествовать', 'Călătoresc mult.', 'Я много путешествую.', 'T4121523'],
      ['a se angaja (mă angajez)', 'устраиваться на работу'],
      ['a schimba (schimb)', 'менять', 'Ai schimbat perna?', 'Ты поменял подушку?', 'T12062962'],
      ['a pierde (pierd)', 'терять; проигрывать', 'Nu voi pierde.', 'Я не проиграю.', 'T4948815'],
      ['a trăi (trăiesc)', 'жить (существовать)', 'Voi trăi.', 'Я буду жить.', 'T10102935'],
      ['a ploua (plouă)', 'идти (о дожде)', 'Va ploua?', 'Будет дождь?', 'T8774039'],
      ['a ninge (ninge)', 'идти (о снеге)', 'Iarna în Romania ninge mult.', 'Зимой в Румынии выпадает много снега.', 'T6695173'],
      ['curând', 'скоро; pe curând — до скорого', 'Va ploua curând.', 'Скоро пойдёт дождь.', 'T9961620'],
      ['săptămâna viitoare', 'на следующей неделе'],
      ['anul viitor', 'в следующем году'],
      ['un vis – două visuri', 'мечта; сон'],
      ['a susține (susțin)', 'сдавать (экзамен); поддерживать'],
      ['o pasiune – două pasiuni', 'страсть, увлечение'],
    ]},
  ],

  texts: [
    { title: 'Interviuri studențești (Интервью со студентами)', src: ['ov1', 'U11, упр. 2'],
      task: 'Найди формы будущего времени. Какими качествами должен обладать врач?',
      paras: [
        ['Astăzi, vorbim despre viitor. Un reporter de la Revista „Ovidianum“ vine să realizeze niște interviuri cu studenții din Universitatea „Ovidius“.',
          'Сегодня говорим о будущем. Репортёр журнала «Овидианум» приходит взять интервью у студентов университета «Овидиус».'],
        ['Reporterul: — Bună ziua! Cum te numești? Studenta: — Mă numesc Irina Ionescu. Reporterul: — La ce facultate ești studentă? Irina: — Sunt studentă în anul al II-lea, la Facultatea de Medicină. Reporterul: — De ce ai ales această facultate? Irina: — Din pasiune! Visul meu este să fiu medic. Îmi plac oamenii și provocările.',
          'Репортёр: — Добрый день! Как тебя зовут? Студентка: — Меня зовут Ирина Ионеску. Репортёр: — На каком факультете ты учишься? Ирина: — Я на втором курсе медицинского факультета. Репортёр: — Почему ты выбрала этот факультет? Ирина: — По призванию! Моя мечта — стать врачом. Мне нравятся люди и трудные задачи.'],
        ['Reporterul: — Ce calități crezi că trebuie să aibă un student pentru a deveni un doctor bun? Irina: — Pe lângă o memorie bună, consider că trebuie să fie atent și înțelegător, să aibă multă răbdare și putere... rezistență în general, pentru că această meserie cere multe ore de muncă și un stres constant când este vorba de viață și de moarte.',
          'Репортёр: — Какими качествами, по-твоему, должен обладать студент, чтобы стать хорошим врачом? Ирина: — Кроме хорошей памяти, считаю, он должен быть внимательным и понимающим, иметь много терпения и сил… вообще выносливость, потому что эта профессия требует многих часов работы и постоянного стресса, когда речь идёт о жизни и смерти.'],
        ['Reporterul: — Ce recomanzi unui viitor student la Medicină? Irina: — Să învețe mult, ca să fie bine pregătit pentru examenul de admitere. Acesta este primul pas în viitoarea carieră și trebuie să nu renunțe niciodată! Vei ajunge acolo unde vei dori, dacă vei învăța și dacă nu vei abandona acel vis!',
          'Репортёр: — Что ты посоветуешь будущему студенту-медику? Ирина: — Много учиться, чтобы хорошо подготовиться к вступительному экзамену. Это первый шаг в будущей карьере, и нельзя никогда сдаваться! Ты дойдёшь туда, куда захочешь, если будешь учиться и не бросишь эту мечту!'],
      ],
      notes: [
        ['în anul al II-lea', 'на втором курсе'],
        ['înțelegător, înțelegătoare', 'понимающий'],
        ['examenul de admitere', 'вступительный экзамен'],
      ],
    },
  ],

  dialogues: [
    { title: 'Interviul II', src: ['ov1', 'U11, упр. 4'], lines: [
      ['Reporterul', 'Bună ziua! Sunt reporter la revista studențească „Ovidianum“și doresc să vorbesc cu studenți pasionați de istorie.', 'Добрый день! Я репортёр студенческого журнала «Овидианум» и хотел бы поговорить со студентами, увлечёнными историей.'],
      ['Studentul', 'Dacă ne aflăm aici înseamnă că toți suntem interesați de acest domeniu.', 'Раз мы здесь, значит, все интересуемся этой областью.'],
      ['Reporterul', 'Am auzit că harta va rămâne în universitate pentru două luni. Știe cineva ce reprezintă?', 'Я слышал, что карта останется в университете на два месяца. Кто-нибудь знает, что она изображает?'],
      ['Studentul', 'Da, harta aceasta reprezintă Imperiul Roman, din perioada de glorie.', 'Да, эта карта изображает Римскую империю в период расцвета.'],
      ['Reporterul', 'Cred că vei deveni un istoric valoros.', 'Думаю, ты станешь ценным историком.'],
      ['Studentul', 'Așa sper.', 'Надеюсь.'],
      ['Reporterul', 'Vei termina curând studiile și te vei angaja. Ce vei alege: o carieră didactică sau de cercetare?', 'Скоро ты закончишь учёбу и пойдёшь работать. Что выберешь: преподавание или науку?'],
      ['Studentul', 'Voi alege învățământul, pentru că vreau să vorbesc cu tinerii despre evenimentele din trecut care au schimbat lumea. Împreună vom înțelege cât de frumos este să cunoști istoria.', 'Я выберу преподавание, потому что хочу говорить с молодыми о событиях прошлого, изменивших мир. Вместе мы поймём, как прекрасно знать историю.'],
      ['Reporterul', 'Mult succes!', 'Удачи!'],
    ]},
    { title: 'Ce vei comanda?', src: ['md1', 'урок 8.4, упр. 8'], lines: [
      ['A', 'Ce vei comanda la felul principal?', 'Что ты закажешь на второе?'],
      ['B', 'Voi comanda tocăniță de porc și mămăliga cu brănză. Dar tu?', 'Я закажу свиное рагу и мамалыгу с брынзой. А ты?'],
      ['A', 'Eu voi comanda sarmale.', 'А я закажу сармале.'],
      ['A', 'Ce desert vei comanda?', 'Какой десерт закажешь?'],
    ]},
  ],

  sets: [
    { id: 'aux', type: 'choice', opts: ['voi', 'vei', 'va', 'vom', 'veți', 'vor'], title: 'voi, vei, va…',
      help: 'Из учебников (ov1, U11, упр. 5 и 10; md1, урок 8.4, упр. 6).',
      items: [
        { q: 'Alina ___ lucra într-o școală privată.', a: 'va' },
        { q: 'Tu ___ pleca în vacanță la schi, cu toți colegii de grupă.', a: 'vei' },
        { q: 'Noi ___ studia limbaje de specialitate în semestrul al II-lea.', a: 'vom' },
        { q: 'La vară, ei ___ munci într-un restaurant cu specific românesc.', a: 'vor' },
        { q: 'Toți ___ veni diseară la club.', a: 'vor' },
        { q: 'Voi ___ hotărî când susțineți examenul la limba română.', a: 'veți' },
        { q: 'Noi ___ lua prânzul acasă.', a: 'vom' },
        { q: 'Tu ce mâncare ___ găti astăzi?', a: 'vei' },
        { q: 'Eu nu ___ gusta ciorba.', a: 'voi' },
        { q: 'Cine ___ rezerva masa?', a: 'va' },
      ] },
    { id: 'osa', type: 'choice', title: 'o să + конъюнктив',
      help: 'Из учебника (ov1, U11, упр. 11).',
      items: [
        { q: 'Mihai ___ la un service-auto cu mașina.', opts: ['o să meargă', 'o să merge', 'o să merg'], a: 'o să meargă' },
        { q: 'Când Ana ___ la București, o să viziteze Muzeul Antipa.', opts: ['o să ajungă', 'o să ajungi', 'o să ajung'], a: 'o să ajungă' },
        { q: 'Când Ana o să ajungă la București, ___ Muzeul Antipa.', opts: ['o să viziteze', 'o să vizitez', 'o să vizitează'], a: 'o să viziteze' },
        { q: 'După curs noi ___ la cinematograf.', opts: ['o să mergem', 'o să mergeți', 'o să meargă'], a: 'o să mergem' },
        { q: 'Voi ce ___ duminica viitoare?', opts: ['o să faceți', 'o să facă', 'o să facem'], a: 'o să faceți' },
        { q: 'Ele ___ o salată grecească.', opts: ['o să mănânce', 'o să mănâncă', 'o să mănânci'], a: 'o să mănânce' },
      ] },
    { id: 'conv', type: 'choice', title: 'voi plăti = o să plătesc',
      help: 'Переведи литературное будущее в разговорное.',
      items: [
        { q: 'Voi pleca. = ___', opts: ['O să plec.', 'O să pleacă.', 'O să plece.'], a: 'O să plec.' },
        { q: 'Va ploua? = ___', opts: ['O să plouă?', 'O să ploua?', 'O să plouă-va?'], a: 'O să plouă?' },
        { q: 'Va fi greu. = ___', opts: ['O să fie greu.', 'O să este greu.', 'O să fi greu.'], a: 'O să fie greu.' },
        { q: 'Voi fi gata curând. = ___', opts: ['O să fiu gata curând.', 'O să fie gata curând.', 'O să sunt gata curând.'], a: 'O să fiu gata curând.' },
        { q: 'Nu voi renunța. = ___', opts: ['N-o să renunț.', 'N-o să renunță.', 'N-o să renunța.'], a: 'N-o să renunț.' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (Interviul II)',
      help: 'Утверждения из учебника (ov1, U11, упр. 4).',
      items: [
        { q: 'Studenții sunt în sala de curs. — ___', a: 'fals' },
        { q: 'Exponatul va rămâne în universitate pentru două luni. — ___', a: 'adevărat' },
        { q: 'El va alege o carieră didactică. — ___', a: 'adevărat' },
      ] },
    { id: 'opp', type: 'choice', title: 'Противоположное качество',
      help: 'Пары из учебника (ov1, U11, упр. 3).',
      items: [
        { q: 'răbdător # ___', opts: ['nerăbdător', 'atent', 'harnic'], a: 'nerăbdător' },
        { q: 'harnic # ___', opts: ['leneș', 'zgârcit', 'tăcut'], a: 'leneș' },
        { q: 'sincer # ___', opts: ['mincinos', 'curajos', 'politicos'], a: 'mincinos' },
        { q: 'curajos # ___', opts: ['fricos', 'generos', 'leneș'], a: 'fricos' },
        { q: 'generos # ___', opts: ['zgârcit', 'vorbăreț', 'atent'], a: 'zgârcit' },
        { q: 'vorbăreț # ___', opts: ['tăcut', 'sincer', 'organizat'], a: 'tăcut' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Из учебника (ov1, U11, упр. 12) и Tatoeba.',
      items: [
        { words: ['Nimeni', 'nu', 'va', 'veni', 'la petrecere', 'fără cadouri.'], a: 'Nimeni nu va veni la petrecere fără cadouri.' },
        { words: ['Vom', 'pregăti', 'paste', 'cu creveți', 'pentru cină.'], a: 'Vom pregăti paste cu creveți pentru cină.' },
        { words: ['Poate', 'o să', 'ningă.'], a: 'Poate o să ningă.' },
        { words: ['O să', 'vin', 'în', 'iulie.'], a: 'O să vin în iulie.' },
        { words: ['Sper', 'că', 'veți', 'reuși.'], a: 'Sper că veți reuși.' },
      ] },
  ],

  sentences: [
    ['Будет дождь?', 'Va ploua?'],
    ['Скоро пойдёт дождь.', 'Va ploua curând.'],
    ['Будет холодно.', 'Va fi frig.'],
    ['Будет трудно.', 'Va fi greu.'],
    ['Я уйду.', 'Voi pleca.'],
    ['Я заплачу.', 'Voi plăti.'],
    ['Я буду учиться.', 'Voi învăța.'],
    ['Я приду.', 'Eu voi veni.'],
    ['Том придёт.', 'Tom va veni.'],
    ['Я не уйду.', 'Nu voi pleca.'],
    ['Я не сдамся.', 'Nu voi renunța.'],
    ['У тебя получится.', 'Vei reuși.'],
    ['Скоро узнаешь.', 'Vei afla în curând.'],
    ['Кем мы станем?', 'Ce vom deveni?'],
    ['Сегодня будет дождь?', 'O să plouă astăzi?'],
    ['Может, пойдёт снег.', 'Poate o să ningă.'],
    ['Я приеду в июле.', 'O să vin în iulie.'],
    ['Это не случится.', 'Nu o să se întâmple.'],
    ['Я не успею.', 'Nu o să reușesc.'],
    ['Я врач.', 'Sunt medic.'],
    ['До скорого.', 'Pe curând.'],
  ],
});
