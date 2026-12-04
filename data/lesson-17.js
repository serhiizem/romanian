/* Урок 17 · по учебнику md2 1.1–1.3 «Comunicăm în limba română» (повелительное, вежливые местоимения, предлоги времени). */
COURSE.lesson({
  id: 'L17',
  num: 17,
  title: 'Повелительное наклонение. Предлоги времени',
  intro: '«Читай! Не забывай! Скажи мне!» — повелительное для <i>tu</i> строится из уже знакомых форм настоящего времени. Плюс вежливое <i>dumneavoastră</i> и слова, которые привязывают действие ко времени: <i>înainte de, după, în timpul, peste o oră, acum doi ani, de la… până la</i>. Тема — как учить румынский.',

  grammar: `
<h3 class="sub">1. Повелительное для tu</h3>
<table class="rule small conj1">
  <thead><tr><th>глагол</th><th>как образуется</th><th>tu!</th><th>voi!</th></tr></thead>
  <tbody>
    <tr><th>a asculta</th><td>= el (ascultă)</td><td><b>Ascultă!</b></td><td>Ascultați!</td></tr>
    <tr><th>a repeta</th><td>= el (repetă)</td><td><b>Repetă!</b></td><td>Repetați!</td></tr>
    <tr><th>a citi</th><td>= el (citește)</td><td><b>Citește!</b></td><td>Citiți!</td></tr>
    <tr><th>a scrie</th><td>= el (scrie)</td><td><b>Scrie!</b></td><td>Scrieți!</td></tr>
    <tr><th>a merge</th><td>= tu (mergi)</td><td><b>Mergi!</b></td><td>Mergeți!</td></tr>
    <tr><th>a tăcea</th><td>= tu (taci)</td><td><b>Taci!</b></td><td>Tăceți!</td></tr>
  </tbody>
</table>
<p>Большинство глаголов на <i>-a</i> и <i>-i</i>: как 3-е лицо (<i>ascultă, citește</i>). Многие на <i>-e</i>, <i>-ea</i>: как 2-е лицо (<i>mergi, taci</i>). Форма <i>voi</i> = обычное настоящее время (урок 9).</p>

<h3 class="sub">2. Неправильные</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>a fi</th><td><b>Fii</b> atent! — Fiți!</td></tr>
    <tr><th>a veni</th><td><b>Vino</b> aici! — Veniți!</td></tr>
    <tr><th>a face</th><td><b>Fă</b> cafea! — Faceți!</td></tr>
    <tr><th>a zice</th><td><b>Zi</b>-mi! — Ziceți!</td></tr>
    <tr><th>a duce</th><td><b>Du</b>-te! — Duceți-vă!</td></tr>
    <tr><th>a aduce</th><td><b>Adu</b> o umbrelă! — Aduceți!</td></tr>
    <tr><th>a lua</th><td><b>Ia</b> loc! — Luați!</td></tr>
    <tr><th>a da</th><td><b>Dă</b>-mi! — Dați!</td></tr>
  </tbody>
</table>

<h3 class="sub">3. Отрицание и местоимения</h3>
<ul>
  <li>«Не делай!» для tu — <b>nu + инфинитив</b> без <i>a</i>: <i>Nu pleca! Nu plânge! Nu uita! Nu fi leneș!</i> Для voi — <i>nu</i> + обычная форма: <i>Nu plecați!</i></li>
  <li>В утвердительной форме местоимения — <b>после</b> глагола через дефис: <i>Ajută-mă! Spune-mi! Fă-o! Las-o!</i></li>
  <li>В отрицательной — <b>перед</b>: <i>Nu mă ajuta. Nu o lăsa. Nu te uita!</i></li>
</ul>

<h3 class="sub">4. Когда? — предлоги времени</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>înainte de</th><td>до, перед: <i>înainte de șase, înainte de masă</i></td></tr>
    <tr><th>după</th><td>после: <i>după cină, după școală</i></td></tr>
    <tr><th>în timpul (+ род.)</th><td>во время: <i>în timpul zilei</i></td></tr>
    <tr><th>peste</th><td>через: <i>peste o oră, peste două săptămâni</i></td></tr>
    <tr><th>acum / în urmă cu</th><td>… назад: <i>acum doi ani, cu 1.155 de ani în urmă</i></td></tr>
    <tr><th>de la … până la</th><td>с … до: <i>de la zece până la nouă</i></td></tr>
    <tr><th>din</th><td>с (какого года): <i>din 2011</i></td></tr>
    <tr><th>din cauza (+ род.)</th><td>из-за: <i>din cauza zăpezii</i></td></tr>
  </tbody>
</table>

<h3 class="sub">5. Вежливо: dumneavoastră</h3>
<p><i>Dumneavoastră</i> (сокр. <i>dvs.</i>) — «Вы», глагол во 2-м лице мн. ч.: <i>Dumneavoastră știți cum. Care e valiza dumneavoastră?</i> О третьем лице вежливо: <i>dumnealui</i> (он), <i>dumneaei</i> (она), <i>dumnealor</i> (они).</p>
`,

  words: [
    { group: 'Команды', items: [
      ['Ascultă! Repetă! Scrie!', 'Слушай! Повтори! Пиши!', 'Repetă!', 'Повтори!', 'T7837957'],
      ['Vino!', 'Иди сюда! (a veni)', 'Vino aici.', 'Иди сюда.', 'T2711156'],
      ['Fii!', 'Будь! (a fi)', 'Fii atent!', 'Будь внимателен!', 'T1136986'],
      ['Fă!', 'Сделай! (a face)', 'Fă cafea.', 'Сделай кофе.', 'T8433526'],
      ['Du-te!', 'Иди! Уходи! (a se duce)', 'Du-te!', 'Иди!', 'T3610767'],
      ['Ia loc!', 'Садись! (a lua)', 'Ia loc.', 'Садись.', 'T7837961'],
      ['Taci!', 'Молчи! (a tăcea)', 'Taci și ascultă, copilule.', 'Замолчи и слушай, малыш.', 'T8746371'],
      ['a aduce (aduc)', 'приносить; Adu! — Принеси!', 'Adu o umbrelă.', 'Возьми зонтик.', 'T10550688'],
      ['a ajuta (ajut)', 'помогать', 'Ajută-mă, te rog.', 'Помоги мне, пожалуйста.', 'T12047722'],
      ['a lăsa (las)', 'оставлять; позволять', 'Las-o!', 'Оставь её!', 'T12837812'],
      ['a uita (uit)', 'забывать', 'Nu uita că ești om.', 'Не забывай, что ты человек.', 'T12169696'],
      ['a plânge (plâng)', 'плакать', 'Nu plânge!', 'Не плачь!', 'T5676787'],
      ['a tăcea (tac)', 'молчать'],
    ]},
    { group: 'Учим язык', items: [
      ['a exersa (exersez)', 'упражняться', 'Continuă să exersezi.', 'Продолжай упражняться.', 'T8421618'],
      ['a repeta (repet)', 'повторять', 'Puteți repeta?', 'Можете повторить?', 'T10745678'],
      ['a pronunța (pronunț)', 'произносить', 'Nu pot pronunța acest cuvânt.', 'Я не могу произнести это слово.', 'T10817885'],
      ['a comunica (comunic)', 'общаться', 'Nu pot comunica cu ei.', 'Я не могу с ними общаться.', 'T9020099'],
      ['a consulta (consult)', 'обращаться к (словарю, врачу)'],
      ['o greșeală – două greșeli', 'ошибка', 'Îmi recunosc greșeala.', 'Признаю свою ошибку.', 'T2434400'],
      ['un cuvânt – două cuvinte', 'слово', 'Câte silabe are acest cuvânt?', 'Сколько слогов в этом слове?', 'T12216817'],
      ['un vocabular', 'словарный запас', 'Vocabularul tău este prea limitat.', 'Твой словарный запас слишком мал.', 'T13626368'],
      ['o limbă – două limbi', 'язык', 'Este o limbă dificilă.', 'Это трудный язык.', 'T4827944'],
      ['matern, maternă', 'родной (о языке)', 'Care este limba ta maternă?', 'Какой у тебя родной язык?', 'T9020133'],
      ['străin, străină', 'иностранный; иностранец', 'Învățarea unei limbi străine nu este ușoară.', 'Изучать иностранный язык нелегко.', 'T12474943'],
      ['oficial, oficială', 'официальный', 'Africa de Sud are unsprezece limbi oficiale.', 'В ЮАР одиннадцать официальных языков.', 'T13687999'],
      ['o dorință – două dorințe', 'желание', 'Pune-ți o dorință.', 'Загадай желание.', 'T8433812'],
      ['liber, liberă', 'свободный; vorbesc liber — говорю свободно'],
      ['zilnic', 'ежедневно'],
      ['dumneavoastră (dvs.)', 'Вы (вежл.)', 'Câinele dumneavoastră mușcă?', 'Ваша собака кусается?', 'T2704955'],
    ]},
    { group: 'Время', items: [
      ['înainte de', 'до, перед', 'Vino acasă înainte de șase.', 'Приходи домой до шести.', 'T4984208'],
      ['după', 'после', 'Vom pleca imediat după cină.', 'Мы уйдём сразу после ужина.', 'T12153192'],
      ['în timpul (+ род.)', 'во время', 'Voi sta la mătușa mea în timpul verii.', 'Летом я поживу у тёти.', 'T1292582'],
      ['peste', 'через (о времени)', 'Nunta este peste două săptămâni.', 'Свадьба через две недели.', 'T10333506'],
      ['acum … ani', '… лет назад', 'Am sosit acum două săptămâni.', 'Я приехал две недели назад.', 'T12150162'],
      ['de la … până la', 'с … до, от … до', 'Ce distanță este de la aeroport până la hotel?', 'Какое расстояние от аэропорта до гостиницы?', 'T2429044'],
      ['din cauza (+ род.)', 'из-за', 'A întârziat din cauza zăpezii.', 'Он опоздал из-за снега.', 'T2077508'],
      ['imediat', 'сразу, немедленно'],
      ['a sărbători (sărbătoresc)', 'праздновать', 'Nu sărbători prea devreme!', 'Не празднуй раньше времени!', 'T10000058'],
      ['a se bucura (mă bucur)', 'радоваться'],
      ['treptat', 'постепенно'],
      ['repede', 'быстро'],
    ]},
  ],

  texts: [
    { title: 'Cum să înveți limba română mai repede? (Как быстрее выучить румынский?)', src: ['md2', 'урок 1.3, упр. 11'],
      task: 'Найди формы повелительного (-ți!). Какие советы тебе подходят?',
      paras: [
        ['Învățarea limbii române poate fi o provocare pentru mulți oameni, în special pentru cei a căror limbă maternă este diferită de română. Dar există multe modalități care vă pot ajuta să învățați limba română mai repede și să deveniți mai încrezători în utilizarea ei în viața reală.',
          'Изучение румынского может быть трудной задачей для многих, особенно для тех, чей родной язык отличается от румынского. Но есть много способов, которые помогут вам выучить румынский быстрее и увереннее пользоваться им в реальной жизни.'],
        ['Comunicați în limba română. Comunicarea în română este o modalitate excelentă de a vă îmbunătăți abilitățile de vorbire și de ascultare. Conversația în română vă va ajuta să vă îmbunătățiți pronunția, să vă extindeți vocabularul și să învățați cum să folosiți expresii și construcții gramaticale.',
          'Общайтесь на румынском. Общение на румынском — отличный способ улучшить навыки говорения и аудирования. Разговор на румынском поможет улучшить произношение, расширить словарный запас и научиться использовать выражения и грамматические конструкции.'],
        ['Citiți în limba română. Citirea cărților, publicațiilor în română este o modalitate excelentă de a-ți îmbunătăți vocabularul, precum și a înțelege gramatica și structura propozițiilor. Alegeți cărți care se potrivesc cu nivelul dvs. de cunoștințe și cu interesele dvs. Începeți cu cărți ușoare, apoi treceți treptat la cele mai dificile.',
          'Читайте на румынском. Чтение книг и изданий на румынском — отличный способ пополнить словарный запас, а также понять грамматику и строение предложений. Выбирайте книги, подходящие вашему уровню и интересам. Начинайте с лёгких книг, потом постепенно переходите к более трудным.'],
        ['Repetați și repetați. Repetiția este cheia succesului în învățarea unei limbi. Nu vă fie teamă să revedeți ceea ce ați învățat din nou și din nou. Aceasta vă va întări memoria și vă va îmbunătăți abilitățile.',
          'Повторяйте и повторяйте. Повторение — ключ к успеху в изучении языка. Не бойтесь пересматривать выученное снова и снова. Это укрепит память и улучшит навыки.'],
      ],
      notes: [
        ['a îmbunătăți', 'улучшать'],
        ['treptat', 'постепенно'],
        ['Nu vă fie teamă', 'Не бойтесь (конъюнктив без să)'],
      ],
    },
    { title: 'Ziua Limbii Române (День румынского языка)', src: ['md2', 'урок 1.3, упр. 1'],
      task: 'Найди все выражения времени (la 31 august, din 1990, în 2007, cu … ani în urmă).',
      paras: [
        ['La 31 august, în Republica Moldova este sărbătorită Ziua Limbii Române. Din 2011 limba română este sărbătorită și în România. Scopul sărbătorii este de a onora limba de stat a țării.',
          '31 августа в Республике Молдова празднуется День румынского языка. С 2011 года румынский язык празднуют и в Румынии. Цель праздника — почтить государственный язык страны.'],
        ['Limba română este limbă oficială în Republica Moldova și în România, unde aproximativ 75% din populație o consideră limbă maternă. În 2007 limba română a devenit limbă oficială și în Uniunea Europeană.',
          'Румынский — официальный язык в Республике Молдова и в Румынии, где примерно 75% населения считают его родным. В 2007 году румынский стал официальным языком и в Европейском союзе.'],
        ['Cele mai vechi atestări ale unor cuvinte românești apar în unele texte slavone cu 1.155 de ani în urmă.',
          'Самые ранние свидетельства румынских слов появляются в некоторых славянских текстах 1155 лет назад.'],
        ['Trei cuvinte din limba română fac parte din patrimoniul cultural imaterial UNESCO și anume: DOR, DOINĂ și COLIND. De remarcat că cuvintele Dor și Doină nu pot fi traduse cu exactitate în altă limbă.',
          'Три румынских слова входят в нематериальное культурное наследие ЮНЕСКО: DOR, DOINĂ и COLIND. Примечательно, что слова dor (тоска) и doină (дойна, народная песня) нельзя точно перевести на другой язык.'],
      ],
      notes: [
        ['o atestare', 'засвидетельствование, упоминание'],
        ['colind', 'колядка'],
      ],
    },
  ],

  dialogues: [
    { title: 'Dialog cu András Brett din Ungaria', src: ['md2', 'урок 1.2, упр. 12'], lines: [
      ['Jurnalista', 'Ce v-a motivat să învățați limba română?', 'Что побудило вас выучить румынский?'],
      ['András Brett', 'Am sosit în Republica Moldova pe un termen de 4 ani. Foarte repede mi-am dat seama că voi fi nevoit să învăț limba română ca să pot lucra eficient, dar și să-mi trăiesc viața de zi cu zi pe deplin.', 'Я приехал в Молдову на 4 года. Очень быстро я понял, что мне придётся выучить румынский, чтобы эффективно работать и полноценно жить каждый день.'],
      ['Jurnalista', 'Cât de mult comunicați în limba română?', 'Насколько много вы общаетесь на румынском?'],
      ['András Brett', 'Cel mai mult folosesc limba română în activitatea profesională, comunicând cu colegii mei din Republica Moldova, apoi la cumpărături și în restaurant. Dar aș vrea s-o aplic și mai mult, pentru că fără a o vorbi se uită foarte ușor.', 'Больше всего я пользуюсь румынским на работе, общаясь с молдавскими коллегами, потом в магазинах и ресторане. Но хотел бы применять его ещё больше, потому что без практики он очень легко забывается.'],
      ['Jurnalista', 'Cât de mult vă ajută cunoașterea limbii române în dialogurile pe care le purtați cu oficialii din Republica Moldova?', 'Насколько знание румынского помогает вам в разговорах с официальными лицами Молдовы?'],
      ['András Brett', 'Majoritatea oficialilor vorbesc limbi străine, dar, desigur, se bucură atunci când află că pot vorbi cu mine și în limba română. Mă întreabă: „Cum e posibil așa ceva?”', 'Большинство чиновников говорят на иностранных языках, но, конечно, радуются, когда узнают, что могут говорить со мной и по-румынски. Спрашивают: «Как такое возможно?»'],
    ]},
  ],

  sets: [
    { id: 'imp', type: 'choice', title: 'Повелительное для tu',
      help: 'Предложения — Tatoeba и учебник (md2, урок 1.2, упр. 7).',
      items: [
        { q: '___ aici. (a veni)', opts: ['Vino', 'Vii', 'Veni'], a: 'Vino' },
        { q: '___ atent! (a fi)', opts: ['Fii', 'Ești', 'Fi'], a: 'Fii' },
        { q: '___ cafea. (a face)', opts: ['Fă', 'Faci', 'Face'], a: 'Fă' },
        { q: '___ o umbrelă. (a aduce)', opts: ['Adu', 'Aduci', 'Aduce'], a: 'Adu' },
        { q: '___ loc. (a lua)', opts: ['Ia', 'Iei', 'Lua'], a: 'Ia' },
        { q: '___ când vorbesc eu. (a tăcea)', opts: ['Taci', 'Tace', 'Tăcea'], a: 'Taci' },
        { q: '___! (a citi)', opts: ['Citește', 'Citești', 'Citi'], a: 'Citește' },
        { q: '___! (a repeta)', opts: ['Repetă', 'Repeți', 'Repeta'], a: 'Repetă' },
      ] },
    { id: 'neg', type: 'choice', title: 'Не делай!',
      help: 'nu + инфинитив. Предложения — Tatoeba.',
      items: [
        { q: 'Nu ___! (a pleca)', opts: ['pleca', 'pleacă', 'pleci'], a: 'pleca' },
        { q: 'Nu ___! (a plânge)', opts: ['plânge', 'plângi', 'plângă'], a: 'plânge' },
        { q: 'Nu ___ că ești om. (a uita)', opts: ['uita', 'uită', 'uiți'], a: 'uita' },
        { q: 'Nu ___ în grabă. (a mânca)', opts: ['mânca', 'mănâncă', 'mănânci'], a: 'mânca' },
        { q: 'Nu ___ leneș. (a fi)', opts: ['fi', 'fii', 'ești'], a: 'fi' },
        { q: 'Nu ___ despre Tom. (a vorbi)', opts: ['vorbi', 'vorbește', 'vorbești'], a: 'vorbi' },
      ] },
    { id: 'pron', type: 'choice', title: 'Ajută-mă / Nu mă…',
      help: 'Местоимение после глагола или перед ним. Предложения — Tatoeba.',
      items: [
        { q: '___, te rog. (помоги мне)', opts: ['Ajută-mă', 'Mă ajută', 'Ajută mă'], a: 'Ajută-mă' },
        { q: '___ o glumă! (расскажи мне)', opts: ['Spune-mi', 'Îmi spune', 'Spune-îmi'], a: 'Spune-mi' },
        { q: '___! (сделай это)', opts: ['Fă-o', 'O fă', 'Fă o'], a: 'Fă-o' },
        { q: '___ lăsa. (не отпускай её)', opts: ['Nu o', 'Nu las-o', 'Las-o nu'], a: 'Nu o' },
        { q: '___ uita! (не смотри)', opts: ['Nu te', 'Nu uită-te', 'Te nu'], a: 'Nu te' },
      ] },
    { id: 'time', type: 'choice', opts: ['înainte de', 'după', 'în timpul', 'peste', 'acum', 'din cauza'], title: 'Когда?',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Vino acasă ___ șase.', a: 'înainte de' },
        { q: 'Vom pleca imediat ___ cină.', a: 'după' },
        { q: 'Gândacii se ascund ___ zilei.', a: 'în timpul' },
        { q: 'Nunta este ___ două săptămâni.', a: 'peste' },
        { q: 'Tom a ajuns ___ trei zile.', a: 'acum' },
        { q: 'A întârziat ___ zăpezii.', a: 'din cauza' },
        { q: 'Ne vom întâlni din nou ___ trei ore.', a: 'peste' },
        { q: 'Bate ___ a intra.', a: 'înainte de' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь?',
      help: 'Утверждения из учебника (md2, урок 1.2, упр. 2) и по тексту «Ziua Limbii Române».',
      items: [
        { q: 'Prima limbă pe care o învață o persoană este limba maternă. — ___', a: 'adevărat' },
        { q: 'Statul este interesat ca cetățenii să cunoască limba țării. — ___', a: 'adevărat' },
        { q: 'Limba română este o limbă romanică. — ___', a: 'adevărat' },
        { q: 'În 2007 limba română a devenit limbă oficială și în Uniunea Europeană. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Taci', 'și', 'ascultă,', 'copilule.'], a: 'Taci și ascultă, copilule.' },
        { words: ['Nu', 'mânca', 'între', 'mese.'], a: 'Nu mânca între mese.' },
        { words: ['Peste', 'o săptămână,', 'voi fi', 'în Anglia.'], a: 'Peste o săptămână, voi fi în Anglia.' },
        { words: ['Am vizitat', 'Fukuoka', 'acum', 'zece ani.'], a: 'Am vizitat Fukuoka acum zece ani.' },
        { words: ['Îmi spăl', 'dinții', 'după', 'masă.'], a: 'Îmi spăl dinții după masă.' },
      ] },
  ],

  sentences: [
    ['Иди сюда.', 'Vino aici.'],
    ['Иди домой.', 'Vino acasă.'],
    ['Будь внимателен!', 'Fii atent!'],
    ['Садись.', 'Ia loc.'],
    ['Повтори!', 'Repetă!'],
    ['Слушай!', 'Ascultă!'],
    ['Скажи мне.', 'Spune-mi.'],
    ['Помоги мне, пожалуйста.', 'Ajută-mă, te rog.'],
    ['Не уходи!', 'Nu pleca!'],
    ['Не плачь!', 'Nu plânge!'],
    ['Не смотри!', 'Nu te uita!'],
    ['Идите с нами.', 'Veniți cu noi.'],
    ['Будьте позитивны.', 'Fiți pozitivi.'],
    ['Можете повторить?', 'Puteți repeta?'],
    ['Я не могу произнести это слово.', 'Nu pot pronunța acest cuvânt.'],
    ['Какой у тебя родной язык?', 'Care este limba ta maternă?'],
    ['Приходи домой до шести.', 'Vino acasă înainte de șase.'],
    ['Свадьба через две недели.', 'Nunta este peste două săptămâni.'],
    ['Я приехал две недели назад.', 'Am sosit acum două săptămâni.'],
    ['Он опоздал из-за снега.', 'A întârziat din cauza zăpezii.'],
    ['А вы?', 'Și dumneavoastră?'],
  ],
});
