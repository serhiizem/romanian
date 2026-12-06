/* Урок 0 · по учебникам: ov1 U1 «Alfabetul», md1 1.1 «Salut!». */
COURSE.lesson({
  id: 'L00',
  num: 0,
  title: 'Алфавит и чтение',
  intro: 'Румынский читается почти так, как пишется — но правила нужно знать с первого дня: ă, â/î, ș, ț, сочетания ce/ci, che/chi, ge/gi, ghe/ghi, дифтонги ea и oa, почти немое конечное -i. Плюс приветствия и формулы вежливости, цвета и первые чередования в словах.',

  grammar: `
<h3 class="sub">1. Буквы, которых нет в латинице</h3>
<table class="rule small">
  <thead><tr><th>буква</th><th>звук</th><th>примеры</th></tr></thead>
  <tbody>
    <tr><th>ă</th><td>безударный «ы/э» — как первый звук в слове «молоко́»</td><td>casă, mână, băiat</td></tr>
    <tr><th>â, î</th><td>один и тот же звук — твёрдое «ы»</td><td>român, câine, înghețată, a coborî</td></tr>
    <tr><th>ș</th><td>ш</td><td>școală, șah, coș</td></tr>
    <tr><th>ț</th><td>ц</td><td>țară, cuțit, țânțar</td></tr>
  </tbody>
</table>
<div class="tip">
  <p><b>â или î?</b> Звук один, пишется по месту: <b>î</b> — в начале и в конце слова (<i>înghețată, a coborî</i>), <b>â</b> — внутри (<i>câine, mâine, România</i>).
    В сложных словах <i>î</i> остаётся: <i>neîntâlnit</i>.</p>
</div>

<h3 class="sub">2. c и g перед e, i</h3>
<table class="rule small">
  <thead><tr><th></th><th>перед a, o, u, ă, â, согласной</th><th>ce, ci / ge, gi</th><th>che, chi / ghe, ghi</th></tr></thead>
  <tbody>
    <tr><th>c</th><td>к: <i>casă, copac</i></td><td>ч: <i>ceapă, cireșe, zece</i></td><td>к: <i>chelner, ochi, ureche</i></td></tr>
    <tr><th>g</th><td>г: <i>gară, gard</i></td><td>дж: <i>geantă, girafă</i></td><td>г: <i>ghete, unghie, Gheorghe</i></td></tr>
  </tbody>
</table>
<p class="cmp">Как в итальянском: <b>h</b> после c/g сохраняет твёрдый звук. <i>ce</i> = «че», <i>che</i> = «ке».</p>

<h3 class="sub">3. Гласные и дифтонги</h3>
<ul>
  <li><b>e</b> в начале местоимений и форм <i>a fi</i> читается с «й»: <i>el</i> [йел], <i>ea</i> [йа], <i>este</i> [йесте], <i>e</i> [йе].</li>
  <li><b>ea</b> — один слог, «я» после согласной: <i>seara, ceas, cafea</i>. <b>oa</b> — один слог, «уа»: <i>floare, școală, soare</i>.</li>
  <li><b>ie, ia</b> — «е», «я»: <i>iepure, piatră</i>. <b>ui, ai, ei, eu</b> — с кратким «й/у»: <i>pui, leu, trei</i>.</li>
  <li>Конечное <b>-i</b> после согласной почти не слышно, только смягчает её: <i>pomi</i> [помь], <i>studenți</i> [студенць], <i>băieți</i>.
    Двойное <i>-ii</i> — уже слышно: <i>copii</i>.</li>
</ul>

<h3 class="sub">4. Чередования — их видно уже в словах этого урока</h3>
<p>При образовании множественного числа и форм глагола гласные и согласные основы меняются по повторяющимся схемам:</p>
<table class="rule small">
  <tbody>
    <tr><th>oa → o</th><td>floare → flori, telefon → telefoane (наоборот)</td></tr>
    <tr><th>ea → e</th><td>cafea → cafele, seară → seri</td></tr>
    <tr><th>a → ă / e</th><td>fată → fete, băiat → băieți, măr → mere</td></tr>
    <tr><th>â → i</th><td>cuvânt → cuvinte, mână → mâini</td></tr>
    <tr><th>t → ț, d → z, s → ș, st → șt</th><td>student → studenți, oglindă → oglinzi, pas → pași</td></tr>
  </tbody>
</table>

<h3 class="sub">5. Ударение и заглавные буквы</h3>
<p>Ударение не обозначается; чаще всего на предпоследний слог (<i>fáta, románă</i>), у слов на согласную — часто на последний (<i>student, telefón</i>). Слушай 🔊 у каждого слова.
  С заглавной пишутся имена, страны и города (<i>România, Constanța</i>), но <b>не</b> национальности и языки: <i>român, limba română</i>.</p>
`,

  words: [
    { group: 'Приветствия и прощания', items: [
      ['Bună dimineața!', 'Доброе утро!'],
      ['Bună ziua!', 'Добрый день!', 'Bună ziua!', 'Добрый день!', 'T3802076'],
      ['Bună seara!', 'Добрый вечер!', 'Bună seara, ce mai faceți?', 'Добрый вечер, как ваши дела?', 'T399623'],
      ['Noapte bună!', 'Спокойной ночи!', 'Noapte bună și vise plăcute.', 'Спокойной ночи и сладких снов.', 'T2534186'],
      ['Salut! / Bună!', 'Привет!'],
      ['Pa!', 'Пока!'],
      ['La revedere!', 'До свидания!', 'Bine, la revedere.', 'Ну, до свидания.', 'T12333233'],
      ['Pe curând!', 'До скорого!'],
      ['Pe mâine!', 'До завтра!'],
      ['O zi bună!', 'Хорошего дня!'],
      ['Somn ușor!', 'Спи(те) спокойно!', 'Noapte bună și somn ușor!', 'Спокойной ночи, спи сладко!', 'T4598061'],
      ['Sărut mâna!', '«Целую руку» — почтительное приветствие женщине или старшему'],
    ]},
    { group: 'Вежливость', items: [
      ['Ce (mai) faci? / Ce (mai) faceți?', 'Как дела? (тебе / вам)', 'Și tu, ce mai faci?', 'А ты, как у тебя дела?', 'T5076278'],
      ['Foarte bine!', 'Очень хорошо!'],
      ['Așa și așa.', 'Так себе.'],
      ['Mulțumesc!', 'Спасибо!', 'Mulțumesc foarte mult!', 'Большое спасибо!', 'T399619'],
      ['Mersi!', 'Спасибо! (разг.)'],
      ['Cu plăcere!', 'Пожалуйста! (в ответ на спасибо)'],
      ['Te rog! / Vă rog!', 'Пожалуйста! (прошу тебя / вас)'],
      ['Poftim!', 'Вот, возьмите! / Прошу! · Poftim? — Простите, что?'],
      ['Scuze! / Pardon!', 'Извините!'],
      ['Mă scuzați, vă rog!', 'Извините, пожалуйста!'],
      ['Nu face nimic!', 'Ничего страшного!'],
      ['Bine ai venit! / Bine ați venit!', 'Добро пожаловать!'],
      ['Bine te-am găsit! / Bine v-am găsit!', 'Рад(а) встрече! (ответ на «Добро пожаловать»)'],
      ['Îmi pare rău!', 'Мне жаль! / Извините!', 'Îmi pare rău, nu pot.', 'Извини, я не могу.', 'T13619629'],
      ['Noroc!', 'Будем здоровы! (тост) / Привет! (разг.)'],
    ]},
    { group: 'Первые слова: чередования', items: [
      ['o fată – două fete', 'девочка, девушка', 'Eu nu sunt fată.', 'Я не девочка.', 'T5638366'],
      ['un băiat – doi băieți', 'мальчик, парень', 'Băiatul merge la școală.', 'Мальчик ходит в школу.', 'T2650826'],
      ['o floare – două flori', 'цветок', 'Am adus flori.', 'Я принёс цветы.', 'T11508983'],
      ['o cafea – două cafele', 'кофе (чашка кофе)', 'Nu beau cafea.', 'Я не пью кофе.', 'T1195216'],
      ['un telefon – două telefoane', 'телефон', 'Este un telefon.', 'Это телефон.', 'T13248049'],
      ['o mână – două mâini', 'рука (кисть)', 'El are mâinile fine.', 'У него мягкие руки.', 'T10698617'],
      ['un măr – două mere', 'яблоко', 'Nu-ți plac merele?', 'Ты не любишь яблоки?', 'T6542200'],
      ['un cuvânt – două cuvinte', 'слово', 'Nu am cuvinte.', 'У меня нет слов.', 'T8760557'],
      ['o carte – două cărți', 'книга', 'Am două cărți.', 'У меня есть две книги.', 'T698972'],
      ['un câine – doi câini', 'собака', 'Vreau un câine.', 'Я хочу собаку.', 'T10989208'],
      ['o casă – două case', 'дом', 'Ce casă mare ai!', 'Какой у тебя большой дом!', 'T2705215'],
      ['un ceas – două ceasuri', 'часы', 'Cât e ceasul?', 'Который час?', 'T1142891'],
    ]},
    { group: 'Цвета', items: [
      ['alb, albă', 'белый, белая', 'Zăpada este albă.', 'Снег белый.', 'T7726495'],
      ['negru, neagră', 'чёрный', 'Vreau pantofi maro, nu negri.', 'Я хочу коричневые туфли, не чёрные.', 'T2704990'],
      ['roșu, roșie', 'красный', 'Masa e roșie.', 'Стол красный.', 'T13506645'],
      ['verde (м. и ж.)', 'зелёный', 'Am băut niște ceai verde.', 'Я выпила немного зелёного чая.', 'T9636212'],
      ['galben, galbenă', 'жёлтый', 'Mașina este galbenă.', 'Машина жёлтая.', 'T4229285'],
      ['albastru, albastră', 'синий, голубой', 'Cât de albastru este cerul!', 'Какое небо голубое!', 'T2705092'],
      ['portocaliu, portocalie', 'оранжевый', 'Cartea este portocalie.', 'Книга оранжевая.', 'T10552724'],
      ['maro (не изм.)', 'коричневый', 'Eu am un cal maro.', 'У меня коричневая лошадь.', 'T12013853'],
      ['gri (не изм.)', 'серый', 'Nu îmi place cerul gri.', 'Мне не нравится серое небо.', 'T13626353'],
      ['roz (не изм.)', 'розовый', 'Porcul este roz.', 'Свинья розовая.', 'T8762596'],
      ['mov (не изм.)', 'фиолетовый, сиреневый'],
    ]},
  ],

  dialogues: [
    { title: 'Утром, днём, вечером', src: ['md1', 'урок 1.1, упр. 3'], lines: [
      ['Pavel', 'Bună dimineața, Victoria!', 'Доброе утро, Виктория!'],
      ['Victoria', 'Bună dimineața, Pavel!', 'Доброе утро, Павел!'],
      ['Ana', 'Bună ziua, Valentina! Ce mai faci?', 'Добрый день, Валентина! Как дела?'],
      ['Valentina', 'Foarte bine, mulțumesc! Dar tu?', 'Очень хорошо, спасибо! А ты?'],
      ['Ana', 'Și eu sunt bine. Mulțumesc.', 'У меня тоже хорошо. Спасибо.'],
      ['Valentina', 'La revedere.', 'До свидания.'],
      ['Ana', 'O zi bună.', 'Хорошего дня.'],
    ]},
    { title: 'Вечером', src: ['md1', 'урок 1.1, упр. 3'], lines: [
      ['Elena', 'Bună seara, Olesea! Ce mai faci?', 'Добрый вечер, Олеся! Как дела?'],
      ['Olesea', 'Bine. Mulțumesc. Și tu?', 'Хорошо. Спасибо. А ты?'],
      ['Elena', 'Nu prea bine.', 'Не очень.'],
      ['Olesea', 'Îmi pare rău!', 'Мне жаль!'],
    ]},
    { title: 'Друзья', src: ['md1', 'урок 1.1, упр. 3'], lines: [
      ['Victor', 'Bună, Emil! Ce mai faci?', 'Привет, Эмиль! Как дела?'],
      ['Emil', 'Bine. Mulțumesc. Dar tu?', 'Хорошо. Спасибо. А ты?'],
      ['Victor', 'Eu – așa și așa. O zi bună!', 'Я — так себе. Хорошего дня!'],
      ['Emil', 'O zi bună!', 'Хорошего дня!'],
    ]},
  ],

  sets: [
    { id: 'read', type: 'choice', title: 'Как читается выделенное?',
      help: 'ce/ci — «че/чи», che/chi — «ке/ки», ge/gi — «дже/джи», ghe/ghi — «ге/ги».',
      items: [
        { q: 'ceapă — ce = ___', opts: ['че', 'ке', 'се'], a: 'че', say: 'ceapă' },
        { q: 'chelner — che = ___', opts: ['че', 'ке', 'ше'], a: 'ке', say: 'chelner' },
        { q: 'cireșe — ci = ___', opts: ['ки', 'чи', 'ци'], a: 'чи', say: 'cireșe' },
        { q: 'ochi — chi = ___', opts: ['чи', 'ки', 'хи'], a: 'ки', say: 'ochi' },
        { q: 'geantă — ge = ___', opts: ['ге', 'дже', 'же'], a: 'дже', say: 'geantă' },
        { q: 'ghete — ghe = ___', opts: ['ге', 'дже', 'хе'], a: 'ге', say: 'ghete' },
        { q: 'girafă — gi = ___', opts: ['ги', 'джи', 'жи'], a: 'джи', say: 'girafă' },
        { q: 'unghie — ghi = ___', opts: ['ги', 'джи', 'хи'], a: 'ги', say: 'unghie' },
        { q: 'țară — ț = ___', opts: ['т', 'ц', 'ч'], a: 'ц', say: 'țară' },
        { q: 'școală — ș = ___', opts: ['с', 'ш', 'щ'], a: 'ш', say: 'școală' },
        { q: 'seara — ea = ___', opts: ['еа (два слога)', 'я (один слог)', 'е'], a: 'я (один слог)', say: 'seara' },
        { q: 'floare — oa = ___', opts: ['оа (два слога)', 'уа (один слог)', 'о'], a: 'уа (один слог)', say: 'floare' },
      ] },
    { id: 'spell', type: 'choice', title: 'Выбери правильное написание',
      help: 'Из учебника (ov1, U1, упр. 6). Помни: h сохраняет твёрдое к/г перед e, i.',
      items: [
        { q: 'лук: ___', opts: ['ciapă', 'ceapă', 'ceoapă'], a: 'ceapă' },
        { q: 'жираф: ___', opts: ['girafă', 'gerafă', 'gherafă'], a: 'girafă' },
        { q: 'мяч: ___', opts: ['mingie', 'minge', 'minghe'], a: 'minge' },
        { q: 'платье: ___', opts: ['rochie', 'roche', 'rochiea'], a: 'rochie' },
        { q: 'мороженое: ___', opts: ['îngețată', 'înghiețată', 'înghețată'], a: 'înghețată' },
        { q: 'ноготь: ___', opts: ['unghe', 'unghie', 'ungie'], a: 'unghie' },
        { q: 'ухо: ___', opts: ['urechie', 'ureche', 'urece'], a: 'ureche' },
      ] },
    { id: 'ai', type: 'choice', opts: ['â', 'î'], title: 'â или î?',
      help: 'î — в начале и в конце слова, â — внутри.',
      items: [
        { q: 'c___ine (собака)', a: 'â', say: 'câine' },
        { q: '___nghețată (мороженое)', a: 'î', say: 'înghețată' },
        { q: 'rom___n (румын)', a: 'â', say: 'român' },
        { q: 'a cobor___ (спускаться)', a: 'î', say: 'a coborî' },
        { q: 'm___ine (завтра)', a: 'â', say: 'mâine' },
        { q: '___mpreună (вместе)', a: 'î', say: 'împreună' },
        { q: 'p___ine (хлеб)', a: 'â', say: 'pâine' },
        { q: 'cuv___nt (слово)', a: 'â', say: 'cuvânt' },
      ] },
    { id: 'pl', type: 'choice', title: 'Множественное число с чередованием',
      help: 'Выбери форму множественного числа (чередования из грамматики, п. 4).',
      items: [
        { q: 'o floare → мн. ___', opts: ['floare', 'flori', 'floari'], a: 'flori', say: 'o floare, flori' },
        { q: 'o fată → мн. ___', opts: ['fete', 'fati', 'fate'], a: 'fete', say: 'o fată, fete' },
        { q: 'un băiat → мн. ___', opts: ['băiați', 'băieți', 'băiate'], a: 'băieți', say: 'un băiat, băieți' },
        { q: 'o cafea → мн. ___', opts: ['cafele', 'cafei', 'cafeli'], a: 'cafele', say: 'o cafea, cafele' },
        { q: 'un măr → мн. ___', opts: ['mări', 'mere', 'măruri'], a: 'mere', say: 'un măr, mere' },
        { q: 'un cuvânt → мн. ___', opts: ['cuvânte', 'cuvinte', 'cuvânturi'], a: 'cuvinte', say: 'un cuvânt, cuvinte' },
        { q: 'o mână → мн. ___', opts: ['mâni', 'mâini', 'mâne'], a: 'mâini', say: 'o mână, mâini' },
        { q: 'un telefon → мн. ___', opts: ['telefone', 'telefoane', 'telefoni'], a: 'telefoane', say: 'un telefon, telefoane' },
        { q: 'o carte → мн. ___', opts: ['carte', 'cărți', 'carți'], a: 'cărți', say: 'o carte, cărți' },
      ] },
    { id: 'time', type: 'choice', opts: ['Bună dimineața!', 'Bună ziua!', 'Bună seara!', 'Noapte bună!'], title: 'Какое приветствие?',
      help: 'По часам из учебника (md1, урок 1.1).',
      items: [
        { q: '8:30 — ___', a: 'Bună dimineața!' },
        { q: '12:15 — ___', a: 'Bună ziua!' },
        { q: '17:30 — ___', a: 'Bună seara!' },
        { q: '22:15 — ___', a: 'Noapte bună!' },
      ] },
    { id: 'reply', type: 'choice', title: 'Что ответить?',
      help: 'Пары реплик из учебника (ov1, U1, упр. 13; md1, урок 1.1, упр. 5).',
      items: [
        { q: '— Mulțumesc! — ___', opts: ['Cu plăcere!', 'Bine te-am găsit!', 'Pe curând!'], a: 'Cu plăcere!' },
        { q: '— Ce faci? — ___', opts: ['Foarte bine. Mulțumesc!', 'Cu plăcere!', 'Nu face nimic!'], a: 'Foarte bine. Mulțumesc!' },
        { q: '— Scuze pentru deranj! — ___', opts: ['Nu face nimic!', 'Bine v-am găsit!', 'Noroc!'], a: 'Nu face nimic!' },
        { q: '— Bine ai venit! — ___', opts: ['Bine te-am găsit!', 'Cu plăcere!', 'Îmi pare rău!'], a: 'Bine te-am găsit!' },
        { q: '— O zi bună în continuare! — ___', opts: ['Mulțumesc, la fel!', 'Bine te-am găsit!', 'Poftim?'], a: 'Mulțumesc, la fel!' },
        { q: '— Îmi pare bine! — ___', opts: ['Și mie!', 'Nu face nimic!', 'Pe mâine!'], a: 'Și mie!' },
        { q: '— Bine ați venit, domnule Sârbu! — ___', opts: ['Bine v-am găsit!', 'La revedere!', 'Poftim!'], a: 'Bine v-am găsit!' },
      ] },
    { id: 'pairs', type: 'say', title: 'Прочитай пары вслух',
      help: 'Пары из учебника (ov1, U1, упр. 2). Прочитай, открой ответ — прозвучит правильное произношение.',
      items: [
        { q: 'sare / zare', a: 'sare / zare' },
        { q: 'când / gând', a: 'când / gând' },
        { q: 'lângă / lungă', a: 'lângă / lungă' },
        { q: 'rău / râu', a: 'rău / râu' },
        { q: 'rece / rege', a: 'rece / rege' },
        { q: 'chem / ghem', a: 'chem / ghem' },
        { q: 'cina / China', a: 'cina / China' },
        { q: 'toamnă / doamnă', a: 'toamnă / doamnă' },
      ] },
  ],

  sentences: [
    ['Добрый день!', 'Bună ziua!'],
    ['Добрый вечер, как ваши дела?', 'Bună seara, ce mai faceți?'],
    ['Спокойной ночи, мама.', 'Noapte bună, mamă.'],
    ['До свидания!', 'La revedere!'],
    ['Большое спасибо!', 'Mulțumesc foarte mult!'],
    ['А ты, как у тебя дела?', 'Și tu, ce mai faci?'],
    ['Рад познакомиться с тобой!', 'Îmi pare bine să te cunosc!'],
    ['Рад познакомиться с вами!', 'Îmi pare bine să vă cunosc!'],
    ['Извини, я не могу.', 'Îmi pare rău, nu pot.'],
    ['Спасибо и спокойной ночи!', 'Mulțumesc și noapte bună!'],
    ['Снег белый.', 'Zăpada este albă.'],
    ['Какое небо голубое!', 'Cât de albastru este cerul!'],
  ],
});
