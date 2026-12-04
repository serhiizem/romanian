/* Урок 33 · по сказке П. Испиреску «Tinerețe fără bătrânețe și viață fără de moarte» (1882) + descr B2 (perfect simplu — узнавание). */
COURSE.lesson({
  id: 'L33',
  num: 33,
  title: 'Простое прошедшее (perfect simplu)',
  intro: 'В разговорной речи «он сказал» — <i>a zis</i>. Но в сказках, романах и газетах вы встретите <i><b>zise</b>, <b>plecă</b>, <b>fu</b></i> — perfect simplu, «книжное» прошедшее. В Олтении его используют и в разговоре. Говорить им не обязательно, но <b>узнавать</b> на B2 нужно. Читаем самую известную румынскую сказку — «Молодость без старости и жизнь без смерти».',

  grammar: `
<h3 class="sub">1. Окончания</h3>
<p>Основа — от причастия без <i>-t</i> (как у плюсквамперфекта):</p>
<table class="rule small conj1">
  <thead><tr><th></th><th>a cânta</th><th>a tăcea</th><th>a zice</th><th>a privi</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>cânta<b>i</b></td><td>tăcu<b>i</b></td><td>zise<b>i</b></td><td>privi<b>i</b></td></tr>
    <tr><th>tu</th><td>cânta<b>și</b></td><td>tăcu<b>și</b></td><td>zise<b>și</b></td><td>privi<b>și</b></td></tr>
    <tr><th>el / ea</th><td>cânt<b>ă</b></td><td>tăc<b>u</b></td><td>zis<b>e</b></td><td>priv<b>i</b></td></tr>
    <tr><th>noi</th><td>cânta<b>răm</b></td><td>tăcu<b>răm</b></td><td>zise<b>răm</b></td><td>privi<b>răm</b></td></tr>
    <tr><th>voi</th><td>cânta<b>răți</b></td><td>tăcu<b>răți</b></td><td>zise<b>răți</b></td><td>privi<b>răți</b></td></tr>
    <tr><th>ei / ele</th><td>cânta<b>ră</b></td><td>tăcu<b>ră</b></td><td>zise<b>ră</b></td><td>privi<b>ră</b></td></tr>
  </tbody>
</table>
<p>Чаще всего встречается 3-е лицо: <b>-ă</b> (plecă, intră), <b>-u</b> (tăcu, putu), <b>-se</b> (zise, spuse, merse, puse), <b>-i</b> (privi, ieși), <b>-î</b> (coborî).</p>

<h3 class="sub">2. Неправильные</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>a fi</th><td><b>fu</b> (он был), fură (они были)</td></tr>
    <tr><th>a avea</th><td><b>avu</b></td></tr>
    <tr><th>a da</th><td><b>dădu</b> / dete, dădură / deteră</td></tr>
    <tr><th>a sta</th><td><b>stătu</b> / stete</td></tr>
    <tr><th>a face</th><td><b>făcu</b></td></tr>
    <tr><th>a vedea</th><td><b>văzu</b></td></tr>
    <tr><th>a lua</th><td><b>luă</b></td></tr>
  </tbody>
</table>
<p class="cmp">Ловушки: <i>intră</i> — это и «вошёл» (perfect simplu), и «входит» (настоящее); <i>privi</i> — и «посмотрел», и инфинитив. Решает контекст: в рассказе о прошлом — perfect simplu. <i>Plecă</i> (ушёл) ≠ <i>pleacă</i> (уходит).</p>
<p>Смысл как у <i>perfect compus</i>: <i>zise = a zis, plecă = a plecat, fu = a fost</i>.</p>
`,

  words: [
    { group: 'Сказка', items: [
      ['un împărat – doi împărați', 'император, царь'],
      ['o împărăteasă – două împărătese', 'императрица, царица'],
      ['o împărăție – două împărății', 'царство'],
      ['Făt-Frumos', 'Фэт-Фрумос (сказочный герой, «Прекрасный юноша»)'],
      ['un unchiaș – doi unchiași', 'старик (сказочный)'],
      ['un vraci – doi vraci', 'знахарь'],
      ['un leac – două leacuri', 'снадобье, лекарство'],
      ['un boier – doi boieri', 'боярин'],
      ['un slujitor – doi slujitori', 'слуга'],
      ['un palat – două palate', 'дворец'],
      ['o naștere – două nașteri', 'рождение'],
      ['un plâns', 'плач'],
      ['un armăsar – doi armăsari', 'жеребец'],
      ['un grajd – două grajduri', 'конюшня'],
      ['un stăpân – doi stăpâni', 'хозяин'],
      ['o sabie – două săbii', 'меч'],
      ['un dragon – doi dragoni', 'дракон'],
      ['o vrăjitoare – două vrăjitoare', 'ведьма'],
      ['o prințesă – două prințese', 'принцесса'],
      ['a făgădui (făgăduiesc)', 'обещать'],
      ['a se naște (mă nasc)', 'рождаться'],
      ['a cutreiera (cutreier)', 'странствовать, обходить'],
      ['a părăsi (părăsesc)', 'покидать'],
      ['a tăcea (tac)', 'молчать'],
      ['isteț, isteață', 'смышлёный'],
      ['îndrăzneț, îndrăzneață', 'смелый'],
      ['înțelept, înțeleaptă', 'мудрый'],
    ]},
    { group: 'Perfect simplu', items: [
      ['zise', 'сказал (= a zis)'],
      ['spuse', 'сказал (= a spus)', 'Tom spuse că ușa era deja deschisă.', 'Том сказал, что дверь уже была открыта.', 'T13608623'],
      ['fu', 'был (= a fost)', 'Sparta fu un important oraș antic în Grecia.', 'Спарта была важным древним городом в Греции.', 'T14074829'],
      ['luă', 'взял (= a luat)', 'El luă cheia și deschise ușa cu ea.', 'Он взял ключ и открыл им дверь.', 'T14136364'],
      ['merse', 'пошёл (= a mers)', 'Tom puse geanta ei jos și merse la bucătărie.', 'Том поставил её сумку и пошёл на кухню.', 'T13615379'],
      ['începu', 'начал (= a început)', 'Prințesa începu subit să plângă.', 'Принцесса вдруг заплакала.', 'T13813279'],
      ['dădu', 'дал (= a dat)', 'Vrăjitoarea dădu prințesei un măr otrăvit.', 'Ведьма дала принцессе отравленное яблоко.', 'T14103632'],
      ['căzu', 'упал (= a căzut)'],
      ['putu', 'смог (= a putut)', 'Nimeni nu putu să scoată sabia mitică.', 'Никто не смог вытащить легендарный меч.', 'T13932086'],
      ['văzu', 'увидел (= a văzut)', 'Sami văzu mașina Laylei pe alee.', 'Сами увидел машину Лейлы на подъездной дорожке.', 'T13599161'],
      ['avu', 'имел (= a avut)', 'Ea avu un coșmar oribil după aceea.', 'После этого ей приснился ужасный кошмар.', 'T14137547'],
      ['zâmbi', 'улыбнулся (= a zâmbit)', 'Tom zâmbi cu amabilitate.', 'Том любезно улыбнулся.', 'T13603996'],
      ['întrebă', 'спросил (= a întrebat)', 'Tom o întrebă pe Mary ce voia.', 'Том спросил Мэри, чего она хочет.', 'T13615390'],
    ]},
  ],

  texts: [
    { title: 'Tinerețe fără bătrânețe și viață fără de moarte (Молодость без старости и жизнь без смерти)', src: ['ispirescu', 'начало сказки'],
      task: 'Подчеркни все формы perfect simplu (puse, zise, tăcu, deteră, sculă…) и замени их на perfect compus. Что пообещал царь? Какого коня выбрал Фэт-Фрумос?',
      paras: [
        ['Mai-nainte de a veni ceasul nașterii, copilul se puse pe un plâns, de n-a putut nici un vraci să-l împace. Atunci împăratul a început să-i făgăduiască toate bunurile din lume, dar nici așa n-a fost cu putință să-l facă să tacă.',
          'Ещё до того, как настал час рождения, ребёнок принялся плакать, и ни один знахарь не мог его успокоить. Тогда царь начал обещать ему все блага мира, но и так невозможно было заставить его замолчать.'],
        ['– Taci, dragul tatei, zice împăratul, că ți-oi da împărăția cutare sau cutare; taci, fiule, că ți-oi da soție pe cutare sau cutare fată de împărat, și alte multe d-alde astea; în sfârșit, dacă văzu și văzu că nu tace, îi mai zise: taci, fătul meu, că ți-oi da Tinerețe fără bătrânețe și viață fără de moarte.',
          '— Молчи, сыночек, — говорит царь, — я тебе дам такое-то или такое-то царство; молчи, сынок, я тебе дам в жёны такую-то или такую-то царевну, — и много чего ещё; наконец, видя, что он не умолкает, сказал ему: молчи, дитя моё, я дам тебе Молодость без старости и жизнь без смерти.'],
        ['Atunci, copilul tăcu și se născu; iar slujitorii deteră în timpine și în surle și în toată împărăția se ținu veselie mare o săptămână întreagă.',
          'Тогда ребёнок замолчал и родился; слуги ударили в бубны и затрубили в трубы, и во всём царстве целую неделю шло большое веселье.'],
        ['De ce creștea copilul, d-aceea se făcea mai isteț și mai îndrăzneț. Îl deteră pe la școli și filosofi, și toate învățăturile pe care alți copii le învăța într-un an, el le învăța într-o lună, astfel încât împăratul murea și învia de bucurie.',
          'Чем больше рос мальчик, тем смышлёнее и смелее становился. Его отдали в школы и к философам, и всё, что другие дети учили за год, он учил за месяц, так что царь умирал и воскресал от радости.'],
        ['– Tată, a venit vremea să-mi dai ceea ce mi-ai făgăduit la naștere.',
          '— Отец, пришло время дать мне то, что ты обещал мне при рождении.'],
        ['Apoi, Făt-Frumos se duse în grajdurile împărătești unde erau cei mai frumoși armăsari din toată împărăția, ca să-și aleagă unul; dar, cum punea mâna și apuca pe câte unul de coadă, îl trântea, și astfel toți caii căzură.',
          'Потом Фэт-Фрумос пошёл в царские конюшни, где стояли самые красивые жеребцы всего царства, чтобы выбрать себе одного; но стоило ему схватить коня за хвост, как он валил его наземь, и так все кони попадали.'],
      ],
      notes: [
        ['se puse pe un plâns', 'принялся плакать'],
        ['ți-oi da', 'дам тебе (народное будущее = îți voi da)'],
        ['dacă văzu și văzu', 'видя, что ничего не помогает (сказочный повтор)'],
        ['deteră în timpine și în surle', 'ударили в бубны и трубы'],
        ['murea și învia de bucurie', 'умирал и воскресал от радости'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'pc', type: 'choice', title: 'Perfect simplu → perfect compus',
      help: 'Формы из сказки и Tatoeba. Выбери разговорный эквивалент.',
      items: [
        { q: 'zise = ___', opts: ['a zis', 'zice', 'zisese'], a: 'a zis' },
        { q: 'tăcu = ___', opts: ['a tăcut', 'tace', 'tăcea'], a: 'a tăcut' },
        { q: 'fu = ___', opts: ['a fost', 'este', 'fusese'], a: 'a fost' },
        { q: 'deteră = ___', opts: ['au dat', 'dau', 'dădeau'], a: 'au dat' },
        { q: 'căzură = ___', opts: ['au căzut', 'cad', 'căzuse'], a: 'au căzut' },
        { q: 'se duse = ___', opts: ['s-a dus', 'se duce', 'se dusese'], a: 's-a dus' },
        { q: 'văzu = ___', opts: ['a văzut', 'vede', 'vedea'], a: 'a văzut' },
        { q: 'plecă = ___', opts: ['a plecat', 'pleacă', 'pleca'], a: 'a plecat' },
      ] },
    { id: 'rec', type: 'choice', opts: ['perfect simplu', 'prezent'], title: 'Прошлое или настоящее?',
      help: 'Предложения — Tatoeba. Одинаковые на вид формы.',
      items: [
        { q: 'Tom privi în jur. — ___', a: 'perfect simplu' },
        { q: 'Răzvan tocmai plecă. — ___', a: 'perfect simplu' },
        { q: 'Te rog, intră. — ___', opts: ['perfect simplu', 'imperativ'], a: 'imperativ' },
        { q: 'Tom ieși din baie. — ___', a: 'perfect simplu' },
        { q: 'Cineva îmi strigă numele. — ___', a: 'prezent' },
        { q: 'Imediat ce intră unul, iese celălalt. — ___', a: 'prezent' },
      ] },
    { id: 'form', type: 'choice', title: 'Какая форма perfect simplu?',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Lupul ___ gura. (открыл)', opts: ['deschise', 'deschide', 'deschisă'], a: 'deschise' },
        { q: 'Tom ___ parola. (ввёл)', opts: ['introduse', 'introduce', 'introdus'], a: 'introduse' },
        { q: 'Zidul Berlinului ___ construit în 1961.', opts: ['fu', 'fi', 'fie'], a: 'fu' },
        { q: 'La final dragonul ___ omorât.', opts: ['fu', 'fi', 'fuse'], a: 'fu' },
        { q: 'Guvernul ___ să închidă granițele.', opts: ['începu', 'începe', 'începea'], a: 'începu' },
        { q: 'Tom ___ din umeri.', opts: ['dădu', 'dă', 'dat'], a: 'dădu' },
        { q: 'Tom ___ geanta ei jos și merse la bucătărie.', opts: ['puse', 'pune', 'pusă'], a: 'puse' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Vrăjitoarea', 'dădu', 'prințesei', 'un măr otrăvit.'], a: 'Vrăjitoarea dădu prințesei un măr otrăvit.' },
        { words: ['După victorie,', 'cavalerul', 'fu numit', 'general.'], a: 'După victorie, cavalerul fu numit general.' },
        { words: ['El luă', 'cheia', 'și deschise', 'ușa cu ea.'], a: 'El luă cheia și deschise ușa cu ea.' },
      ] },
  ],

  sentences: [
    ['Пришла зима.', 'Veni iarna.'],
    ['Том огляделся.', 'Tom privi în jur.'],
    ['Том ничего не сказал.', 'Tom nu spuse nimic.'],
    ['Том пожал плечами.', 'Tom dădu din umeri.'],
    ['Том вышел на балкон.', 'Tom ieși pe balcon.'],
    ['Разван только что ушёл.', 'Răzvan tocmai plecă.'],
    ['Волк открыл пасть.', 'Lupul deschise gura.'],
    ['Она сказала, что любит меня.', 'Ea spuse că mă iubea.'],
    ['Том сказал, что Мэри была растеряна.', 'Tom spuse că Mary era confuză.'],
    ['Том любезно улыбнулся.', 'Tom zâmbi cu amabilitate.'],
    ['Принцесса вдруг заплакала.', 'Prințesa începu subit să plângă.'],
    ['Ведьма дала принцессе отравленное яблоко.', 'Vrăjitoarea dădu prințesei un măr otrăvit.'],
    ['Никто не смог вытащить легендарный меч.', 'Nimeni nu putu să scoată sabia mitică.'],
    ['В конце концов дракона убили.', 'La final dragonul fu omorât.'],
    ['После победы рыцаря назначили генералом.', 'După victorie, cavalerul fu numit general.'],
    ['Его предали собственные друзья.', 'El fu trădat de prietenii săi proprii.'],
    ['Письмо подписал папа римский.', 'Scrisoarea fu semnată de către papă.'],
    ['Берлинскую стену построили в 1961 году.', 'Zidul Berlinului fu construit în 1961.'],
    ['Викинги полностью разрушили Трир в 882 году.', 'Vikingii distruseră complet Trier în 882.'],
    ['Правительство начало закрывать границы.', 'Guvernul începu să închidă granițele.'],
    ['Легко ли было освоиться во Франции?', 'Fu ușoară adaptarea în Franța?'],
  ],
});
