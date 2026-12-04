/* Урок 22 · по учебнику ov2 U6 «Școala în România» (условное наклонение настоящего и прошедшего времени). */
COURSE.lesson({
  id: 'L22',
  num: 22,
  title: 'Условное наклонение',
  intro: '«Я бы хотел», «если бы у меня были деньги» — <i>aș vrea, dacă aș avea bani</i>. Строится просто: короткий вспомогательный <i>aș, ai, ar…</i> + инфинитив. Это и вежливая форма: <i>Aș vrea niște cafea. Ați putea repeta?</i> Прошедшее «сделал бы» — <i>aș fi făcut</i>. Тема — школа и образование в Румынии.',

  grammar: `
<h3 class="sub">1. Condițional prezent: aș + инфинитив</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>вспом.</th><th>a vrea</th><th>a merge</th><th>a se trezi</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td><b>aș</b></td><td>aș vrea</td><td>aș merge</td><td>m-aș trezi</td></tr>
    <tr><th>tu</th><td><b>ai</b></td><td>ai vrea</td><td>ai merge</td><td>te-ai trezi</td></tr>
    <tr><th>el / ea</th><td><b>ar</b></td><td>ar vrea</td><td>ar merge</td><td>s-ar trezi</td></tr>
    <tr><th>noi</th><td><b>am</b></td><td>am vrea</td><td>am merge</td><td>ne-am trezi</td></tr>
    <tr><th>voi</th><td><b>ați</b></td><td>ați vrea</td><td>ați merge</td><td>v-ați trezi</td></tr>
    <tr><th>ei / ele</th><td><b>ar</b></td><td>ar vrea</td><td>ar merge</td><td>s-ar trezi</td></tr>
  </tbody>
</table>
<p>Инфинитив без <i>a</i>, вспомогательный неизменен для всех глаголов. Отрицание: <i>nu aș / n-aș</i>. Местоимения сливаются: <i>L-aș aștepta. Mi-ar plăcea.</i></p>
<p class="cmp">Не путай: <i>am mers</i> (мы/я пошли — perfect compus) и <i>am merge</i> (мы пошли бы). После <i>am, ai, ați</i> — причастие = прошедшее, инфинитив = условное.</p>

<h3 class="sub">2. Зачем</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>желание</th><td>Aș dori un măr. Noi am vrea o ciocolată caldă.</td></tr>
    <tr><th>вежливость</th><td>Ați putea repeta? Mi-ar plăcea niște cafea.</td></tr>
    <tr><th>условие</th><td><b>Dacă aș avea</b> bani, <b>aș călători</b> de-a lungul Europei.</td></tr>
    <tr><th>слух</th><td>Am auzit că s-ar schimba profesorul. (говорят, якобы)</td></tr>
  </tbody>
</table>
<p>В отличие от русского, <b>обе</b> части условия — в условном: «если бы у меня <i>были</i> деньги, я <i>путешествовал бы</i>» = <i>dacă aș avea…, aș călători</i>.</p>

<h3 class="sub">3. Condițional perfect: aș fi + причастие</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>eu</th><td>aș <b>fi</b> plecat</td></tr>
    <tr><th>tu</th><td>ai fi plecat</td></tr>
    <tr><th>el / ea</th><td>ar fi plecat</td></tr>
    <tr><th>noi</th><td>am fi plecat</td></tr>
    <tr><th>voi</th><td>ați fi plecat</td></tr>
    <tr><th>ei / ele</th><td>ar fi plecat</td></tr>
  </tbody>
</table>
<p>Нереальное в прошлом: <i>Dacă aș fi știut, nu aș fi venit.</i> — Если бы я знал, я бы не пришёл. <i>Aș fi vrut o bere rece.</i></p>
`,

  words: [
    { group: 'Школа', items: [
      ['o școală – două școli', 'школа', 'Aceea e școala mea.', 'Это моя школа.', 'T1143263'],
      ['o grădiniță – două grădinițe', 'детский сад', 'Grădinița este plină de copii.', 'Детский сад полон детей.', 'T11851374'],
      ['un liceu – două licee', 'лицей (старшая школа)', 'Erai gras când erai în liceu?', 'Ты был толстым, когда учился в лицее?', 'T6607455'],
      ['un gimnaziu – două gimnazii', 'средняя школа (5–8 кл.)'],
      ['un elev – doi elevi', 'ученик, школьник', 'Elevii au izbucnit în râs.', 'Ученики расхохотались.', 'T10535233'],
      ['un învățător – doi învățători', 'учитель начальных классов', 'Cine este învățătorul tău?', 'Кто твой учитель?', 'T6545994'],
      ['un examen – două examene', 'экзамен', 'Baftă la examen!', 'Удачи на экзамене!', 'T2711161'],
      ['o notă – două note', 'оценка; счёт (в ресторане)', 'Ce notă ai luat?', 'Какую оценку ты получил?', 'T8411968'],
      ['o diplomă – două diplome', 'диплом', 'Acest post nu necesită o diplomă.', 'Эта должность не требует диплома.', 'T13928931'],
      ['o bursă – două burse', 'стипендия', 'Sper că voi primi bursa.', 'Надеюсь, я получу стипендию.', 'T13787265'],
      ['o temă – două teme', 'тема; temele — домашнее задание', 'Fă-ți temele acum!', 'Сделай уроки сейчас!', 'T1136525'],
      ['o clasă – două clase', 'класс', 'Am intrat în clasă.', 'Я вошёл в класс.', 'T5908787'],
      ['un bacalaureat', 'выпускной экзамен (бакалавреат)'],
      ['un absolvent – doi absolvenți', 'выпускник'],
      ['obligatoriu, obligatorie', 'обязательный', 'Nu este obligatoriu să porți cravată.', 'Галстук носить не обязательно.', 'T8961026'],
      ['gratuit, gratuită', 'бесплатный', 'Este gratuit?', 'Это бесплатно?', 'T8732136'],
      ['public, publică', 'государственный, общественный'],
      ['privat, privată', 'частный'],
      ['a trece un examen', 'сдать экзамен'],
    ]},
    { group: 'Условное', items: [
      ['aș vrea', 'я хотел бы', 'Aș vrea niște cafea.', 'Я бы выпил кофе.', 'T9020100'],
      ['aș dori', 'я бы хотел', 'Aș dori un măr.', 'Я бы хотел яблоко.', 'T10989212'],
      ['aș putea', 'я мог бы', 'Aș putea să te ajut.', 'Я мог бы тебе помочь.', 'T9947980'],
      ['ați putea', 'не могли бы вы', 'Ați putea repeta?', 'Не могли бы вы повторить?', 'T10745675'],
      ['mi-ar plăcea', 'мне бы хотелось', 'Mi-ar plăcea să merg cu tine.', 'Я бы с удовольствием пошёл с тобой.', 'T6581976'],
      ['ar fi', 'было бы', 'Ar fi minunat!', 'Было бы замечательно!', 'T7864511'],
      ['aș fi făcut', 'я бы сделал (в прошлом)', 'Aș fi făcut-o altfel.', 'Я бы сделал это иначе.', 'T10745186'],
      ['dacă', 'если', 'Dacă aș avea bani, aș călători de-a lungul Europei.', 'Если бы у меня были деньги, я бы путешествовал по Европе.', 'T13957234'],
      ['a câștiga (câștig)', 'выигрывать; зарабатывать', 'Dacă ai câștiga un milion de yeni, ce ai face?', 'Если бы ты выиграл миллион иен, что бы ты сделал?', 'T8269420'],
      ['a ghici (ghicesc)', 'угадывать', 'N-aș fi ghicit asta niciodată.', 'Я бы никогда не догадался.', 'T2536452'],
      ['a regreta (regret)', 'сожалеть'],
      ['a rezerva (rezerv)', 'бронировать'],
      ['un milion – două milioane', 'миллион'],
      ['sigur, sigură', 'уверенный; надёжный', 'N-aș fi atât de sigur de asta.', 'Я бы не был так уверен.', 'T1163908'],
      ['singur, singură', 'один, сам', 'N-aș fi putut să o fac singur.', 'Я бы не смог сделать это один.', 'T6576167'],
    ]},
    { group: 'Ещё', items: [
      ['un sistem – două sisteme', 'система'],
      ['a reglementa (reglementez)', 'регулировать'],
      ['a preda (predau)', 'преподавать'],
      ['a nota (notez)', 'ставить оценку; записывать'],
      ['a dura (durează)', 'длиться'],
      ['o etapă – două etape', 'этап'],
    ]},
  ],

  texts: [
    { title: 'Școala românească (Румынская школа)', src: ['ov2', 'U6, упр. 2'],
      task: 'Перечисли ступени образования. Какие классы обязательны? Чем заканчивается лицей?',
      paras: [
        ['Ministerul Educației este cel care reglementează sistemul educațional românesc. Fiecare nivel are propria formă de organizare.',
          'Министерство образования регулирует румынскую систему образования. У каждого уровня своя форма организации.'],
        ['Grădinița. În România există grădinițe publice și private, cu program diferit, adaptat nevoilor părinților: cu program prelungit (aici copiii mănâncă și dorm la prânz) sau cu program scurt. Grădinița nu este obligatorie, iar copiii pot merge la grădiniță începând cu vârsta de 3 ani.',
          'Детский сад. В Румынии есть государственные и частные сады с разным режимом, подстроенным под нужды родителей: продлённый день (здесь дети обедают и спят днём) или короткий. Детский сад не обязателен; дети могут ходить туда с 3 лет.'],
        ['Școala. Prima clasă obligatorie este cea pregătitoare, numită „clasa 0”, în care copiii sunt înscriși, în general, de la vârsta de 6 ani. Până la clasa a patra, se consideră nivel de învățământ primar. În această etapă, fiecare clasă are un învățător sau o învățătoare care predă disciplinele de bază din programa școlară.',
          'Школа. Первый обязательный класс — подготовительный, «нулевой», куда детей обычно записывают с 6 лет. До четвёртого класса — начальная ступень. На этом этапе у каждого класса есть учитель или учительница, которые преподают основные предметы школьной программы.'],
        ['Gimnaziul începe în clasa a V-a și se termină în clasa a VIII-a, cu un examen de evaluare națională. Învățământul liceal durează 4-5 ani și se încheie cu un examen de bacalaureat, cu probe orale și scrise.',
          'Гимназия начинается в пятом классе и заканчивается в восьмом национальным экзаменом. Лицей длится 4–5 лет и завершается экзаменом бакалавреата с устными и письменными испытаниями.'],
        ['De la clasa pregătitoare până la clasa a X-a de liceu, învățământul românesc este gratuit și obligatoriu.',
          'С подготовительного класса по десятый класс лицея румынское образование бесплатное и обязательное.'],
      ],
      notes: [
        ['program prelungit', 'продлённый день'],
        ['clasa pregătitoare', 'подготовительный класс'],
        ['evaluare națională', 'национальный экзамен (после 8-го класса)'],
        ['probe orale și scrise', 'устные и письменные испытания'],
      ],
    },
  ],

  dialogues: [
    { title: 'Ce ai face?', src: ['Tatoeba', 'T8269420, T11593614, T1980013, T13957234'], lines: [
      ['A', 'Dacă ai câștiga un milion de yeni, ce ai face?', 'Если бы ты выиграл миллион иен, что бы ты сделал?'],
      ['B', 'Dacă aș avea bani, aș călători de-a lungul Europei.', 'Если бы у меня были деньги, я бы путешествовал по Европе.'],
      ['A', 'Dacă ai vedea o celebritate, ce i-ai întreba?', 'Если бы ты увидел знаменитость, что бы ты у неё спросил?'],
      ['B', 'Și tu cine ai fi?', 'А ты кем бы был?'],
    ]},
  ],

  sets: [
    { id: 'aux', type: 'choice', opts: ['aș', 'ai', 'ar', 'am', 'ați'], title: 'aș, ai, ar…',
      help: 'Из учебника (ov2, U6, упр. 8) и Tatoeba.',
      items: [
        { q: 'Tu ___ învăța o altă limbă străină.', a: 'ai' },
        { q: 'Eu ___ dormi după-masă, în fiecare zi, dar nu am timp.', a: 'aș' },
        { q: 'El ___ alerga în fiecare dimineață.', a: 'ar' },
        { q: 'Noi ___ participa la fiecare concurs, dar suntem foarte ocupați.', a: 'am' },
        { q: 'Voi ___ povesti până dimineața, dar trebuie să ne culcăm.', a: 'ați' },
        { q: 'Ele ___ călători în toate colțurile lumii.', a: 'ar' },
        { q: 'Ce ___ face dacă ai avea un milion de euro?', a: 'ai' },
      ] },
    { id: 'if', type: 'choice', title: 'Dacă aș avea…',
      help: 'Из учебника (ov2, U6, упр. 8): обе части — в условном.',
      items: [
        { q: 'Eu aș cumpăra o mașină, dacă ___ bani.', opts: ['aș avea', 'am', 'aveam'], a: 'aș avea' },
        { q: 'Tu ai merge în excursie, dacă ___ proiectul.', opts: ['ai termina', 'termini', 'ai terminat'], a: 'ai termina' },
        { q: 'Noi am veni la petrecere, dacă ___ o invitație.', opts: ['am primi', 'am primit', 'primim'], a: 'am primi' },
        { q: 'Voi ați primi bursă, dacă ___ mai bine.', opts: ['ați învăța', 'ați învățat', 'învățați'], a: 'ați învăța' },
        { q: 'Ele ___ examenele, dacă ar citi mai mult, zilnic.', opts: ['ar trece', 'au trecut', 'trec'], a: 'ar trece' },
        { q: 'Dacă ai fi mai studios, ___ acest curs.', opts: ['ai trece', 'ai trecut', 'treci'], a: 'ai trece' },
        { q: 'Dacă ___ în locul tău, i-aș da o mână de ajutor.', opts: ['aș fi', 'aș fost', 'eram'], a: 'aș fi' },
      ] },
    { id: 'pc', type: 'choice', title: 'am mers или am merge?',
      help: 'Прошедшее (причастие) или условное (инфинитив)? Предложения — Tatoeba.',
      items: [
        { q: 'Ați putea ___? (повторить бы)', opts: ['repeta', 'repetat'], a: 'repeta' },
        { q: 'Tom a ___ la universitate. (пошёл)', opts: ['mers', 'merge'], a: 'mers' },
        { q: 'Asta ar fi ___. (было бы неправильно)', opts: ['greșit', 'greși'], a: 'greșit' },
        { q: 'Aș ___ să te ajut. (мог бы)', opts: ['putea', 'putut'], a: 'putea' },
        { q: 'Aș fi ___ muri. (мог бы умереть)', opts: ['putut', 'putea'], a: 'putut' },
      ] },
    { id: 'perf', type: 'choice', title: 'Если бы тогда… (aș fi + причастие)',
      help: 'Из учебника (ov2, U6, упр. 9) и Tatoeba.',
      items: [
        { q: 'Tu ___ la timp, dacă nu ai fi pierdut trenul.', opts: ['ai fi ajuns', 'ai ajunge', 'ai ajuns'], a: 'ai fi ajuns' },
        { q: 'Dacă aș fi știut, nu ___.', opts: ['aș fi venit', 'aș veni', 'am venit'], a: 'aș fi venit' },
        { q: 'N-___ reușit asta fără tine.', opts: ['aș fi', 'aș', 'am fi'], a: 'aș fi' },
        { q: 'Tom ar fi ___ asta.', opts: ['iubit', 'iubi', 'iubea'], a: 'iubit' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (школа)',
      help: 'По тексту урока (ov2, U6, упр. 2).',
      items: [
        { q: 'Grădinița este obligatorie în România. — ___', a: 'fals' },
        { q: 'Prima clasă obligatorie este „clasa 0”. — ___', a: 'adevărat' },
        { q: 'Gimnaziul se termină cu un examen de bacalaureat. — ___', a: 'fals' },
        { q: 'Învățământul liceal durează 4-5 ani. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Aș vrea', 'să', 'cumpăr', 'ceva.'], a: 'Aș vrea să cumpăr ceva.' },
        { words: ['Mi-ar plăcea', 'să', 'joc', 'tenis.'], a: 'Mi-ar plăcea să joc tenis.' },
        { words: ['Nu aș vrea', 'să fiu', 'judecător.'], a: 'Nu aș vrea să fiu judecător.' },
        { words: ['Dacă', 'aș fi știut,', 'nu aș fi', 'venit.'], a: 'Dacă aș fi știut, nu aș fi venit.' },
      ] },
  ],

  sentences: [
    ['Я бы хотел яблоко.', 'Aș dori un măr.'],
    ['Я бы выпил кофе.', 'Aș vrea niște cafea.'],
    ['Я бы хотел что-нибудь купить.', 'Aș vrea să cumpăr ceva.'],
    ['Я мог бы тебе помочь.', 'Aș putea să te ajut.'],
    ['Хочешь хлеба?', 'Ai vrea pâine?'],
    ['Хочешь прийти?', 'Ai vrea să vii?'],
    ['Не могли бы вы повторить?', 'Ați putea repeta?'],
    ['Ты не мог бы это записать?', 'Ai putea scrie asta?'],
    ['Это было бы приемлемо?', 'Ar fi acceptabil?'],
    ['Было бы замечательно!', 'Ar fi minunat!'],
    ['Мне бы хотелось чего-нибудь выпить.', 'Mi-ar plăcea ceva de băut.'],
    ['Я бы с удовольствием пошёл с тобой.', 'Mi-ar plăcea să merg cu tine.'],
    ['Я бы не хотел её беспокоить.', 'Nu aș vrea să o deranjez.'],
    ['Я бы не был так уверен.', 'N-aș fi atât de sigur de asta.'],
    ['Я бы ушёл.', 'Aș fi plecat.'],
    ['Я бы сделал это иначе.', 'Aș fi făcut-o altfel.'],
    ['Если бы я знал, я бы не пришёл.', 'Dacă aș fi știut, nu aș fi venit.'],
    ['Если бы у меня были деньги, я бы путешествовал по Европе.', 'Dacă aș avea bani, aș călători de-a lungul Europei.'],
    ['Это моя школа.', 'Aceea e școala mea.'],
    ['Какую оценку ты получил?', 'Ce notă ai luat?'],
    ['Удачи на экзамене!', 'Baftă la examen!'],
  ],
});
