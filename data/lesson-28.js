/* Урок 28 · по учебнику ov2 U7 «Rețelele de socializare» (неопределённые и отрицательные местоимения и наречия). */
COURSE.lesson({
  id: 'L28',
  num: 28,
  title: 'Кто-то, любой, никто',
  intro: '<i>Cineva</i> — кто-то, <i>oricine</i> — кто угодно, <i>fiecare</i> — каждый, <i>nimeni</i> — никто. Почти все строятся от <i>cine, ce, care, cât, unde, când, cum</i> с приставками <i>alt-, ori-, ni-</i> и суффиксом <i>-va</i>. Главное правило: с <i>nimeni, nimic, niciun, niciodată</i> глагол всегда с <i>nu</i> — двойное отрицание, как в русском. Тема — социальные сети.',

  grammar: `
<h3 class="sub">1. Система</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>кто</th><th>что</th><th>где</th><th>когда</th><th>как</th></tr></thead>
  <tbody>
    <tr><th>-то</th><td>cineva</td><td>ceva</td><td>undeva</td><td>cândva</td><td>cumva</td></tr>
    <tr><th>другой</th><td>altcineva</td><td>altceva</td><td>altundeva</td><td>—</td><td>altcumva</td></tr>
    <tr><th>угодно</th><td>oricine</td><td>orice</td><td>oriunde</td><td>oricând</td><td>oricum</td></tr>
    <tr><th>ни-</th><td>nimeni</td><td>nimic</td><td>nicăieri</td><td>niciodată</td><td>nicicum</td></tr>
  </tbody>
</table>
<p>Падежи (кому / чей): <i>cineva → <b>cuiva</b>, oricine → <b>oricui</b>, nimeni → <b>nimănui</b></i>: <i>Cu siguranță ai spus cuiva. Să nu spui nimănui.</i></p>

<h3 class="sub">2. Двойное отрицание</h3>
<p><i><b>Nimeni nu</b> vine. <b>Nu</b> știu <b>nimic</b>. <b>Nu</b> am <b>nicio</b> idee. <b>Nu</b> merge <b>nicăieri</b>.</i> Без <i>nu</i> — ошибка. Исключение: ответ из одного слова: <i>Niciodată!</i></p>

<h3 class="sub">3. niciun / nicio, vreun / vreo, fiecare</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>ни одного</th><td><b>niciun</b> ban (м./ср.), <b>nicio</b> idee (ж.); сам по себе: <b>niciunul</b>, <b>niciuna</b></td></tr>
    <tr><th>какой-нибудь</th><td><b>vreun</b> remediu, <b>vreo</b> problemă — в вопросах</td></tr>
    <tr><th>каждый</th><td><b>fiecare</b> zi; дат.: fiecărui student, fiecărei studente</td></tr>
    <tr><th>другой</th><td><b>alt</b> copil, <b>altă</b> carte; <b>altul</b>, <b>alta</b>; мн. alți, alte / alții, altele</td></tr>
  </tbody>
</table>
<p class="cmp"><i>Orice</i> = «любой, что угодно» (в утверждении): <i>Poți alege orice.</i> А «никакой» в отрицании — <i>niciun</i>: <i>Nu am niciun indiciu.</i></p>
`,

  words: [
    { group: 'Социальные сети', items: [
      ['o rețea – două rețele', 'сеть; rețea de socializare — соцсеть', 'Care sunt avantajele și dezavantajele rețelelor de socializare?', 'Каковы плюсы и минусы соцсетей?', 'T13974315'],
      ['un cont – două conturi', 'аккаунт; счёт', 'Am un cont de Facebook.', 'У меня есть аккаунт в Facebook.', 'T4963785'],
      ['o parolă – două parole', 'пароль', 'Dă-mi parola.', 'Дай мне пароль.', 'T12169888'],
      ['o postare – două postări', 'пост, публикация', 'Vă rugăm să ștergeți această postare.', 'Пожалуйста, удалите этот пост.', 'T12138439'],
      ['un mesaj – două mesaje', 'сообщение', 'Ai primit mesajul meu?', 'Ты получил моё сообщение?', 'T11512234'],
      ['o aplicație – două aplicații', 'приложение', 'Ai încercat să descarci aplicația?', 'Ты пробовал скачать приложение?', 'T13848905'],
      ['o poză – două poze', 'фото', 'Ne-a arătat poze.', 'Он показал нам фото.', 'T12333420'],
      ['un profil – două profiluri', 'профиль'],
      ['un utilizator – doi utilizatori', 'пользователь'],
      ['un comentariu – două comentarii', 'комментарий'],
      ['o dependență – două dependențe', 'зависимость'],
      ['o invidie', 'зависть'],
      ['stima de sine', 'самооценка'],
      ['a posta (postez)', 'публиковать'],
      ['a se loga (mă loghez)', 'входить (в аккаунт)'],
      ['a distribui (distribui)', 'делиться (постом), распространять'],
      ['a verifica (verific)', 'проверять'],
      ['a descărca (descarc)', 'скачивать'],
      ['a șterge (șterg)', 'удалять, стирать'],
      ['a compara (compar)', 'сравнивать'],
      ['a-și da seama (îmi dau seama)', 'осознавать, понимать'],
      ['pe dinafară', 'снаружи; a rămâne pe dinafară — остаться за бортом'],
    ]},
    { group: 'Местоимения и наречия', items: [
      ['cineva', 'кто-то', 'E cineva acasă?', 'Есть кто-нибудь дома?', 'T5121498'],
      ['altcineva', 'кто-то другой', 'Vreau pe altcineva.', 'Я хочу кого-нибудь другого.', 'T5121534'],
      ['oricine', 'кто угодно, любой', 'Oricine poate să o facă.', 'Любой может это сделать.', 'T5123520'],
      ['orice', 'что угодно, любой', 'Apasă orice tastă.', 'Нажми любую клавишу.', 'T10740723'],
      ['fiecare', 'каждый', 'Fiecare greșește.', 'Каждый ошибается.', 'T8433731'],
      ['nimeni', 'никто', 'Nimeni nu știe.', 'Никто не знает.', 'T5123491'],
      ['nimănui', 'никому', 'Să nu spui nimănui.', 'Никому не говори.', 'T8421667'],
      ['cuiva', 'кому-то', 'Cu siguranță ai spus cuiva.', 'Наверняка ты кому-то сказал.', 'T6722949'],
      ['nimic', 'ничего', 'Nu știu nimic!', 'Я ничего не знаю!', 'T8640257'],
      ['niciun, nicio', 'ни одного, никакой', 'Nu am nicio idee.', 'Понятия не имею.', 'T5164114'],
      ['niciunul, niciuna', 'ни один (из)', 'Niciunul dintre ei nu este viu.', 'Никто из них не жив.', 'T5123352'],
      ['vreun, vreo', 'какой-нибудь', 'Există vreun remediu?', 'Есть какое-нибудь лекарство?', 'T6576357'],
      ['undeva', 'где-то, куда-то', 'Te duci undeva?', 'Ты куда-то идёшь?', 'T6741803'],
      ['oriunde', 'где угодно, куда угодно', 'Voi merge oriunde dorești.', 'Я пойду куда захочешь.', 'T8647801'],
      ['nicăieri', 'нигде, никуда', 'Tom nu merge nicăieri fără telefonul său.', 'Том никуда не ходит без телефона.', 'T4159755'],
      ['cândva', 'когда-нибудь', 'Sună-mă cândva.', 'Позвони мне как-нибудь.', 'T1136744'],
      ['oricând', 'в любое время', 'Poți veni oricând.', 'Можешь прийти в любое время.', 'T4984037'],
      ['niciodată', 'никогда', 'Noi nu am râs niciodată.', 'Мы никогда не смеялись.', 'T10324409'],
      ['cumva', 'как-нибудь; случайно (в вопросе)', 'Aveți cumva un cuțit?', 'У вас случайно нет ножа?', 'T6061183'],
    ]},
  ],

  texts: [
    { title: 'Rețelele de socializare (Социальные сети)', src: ['ov2', 'U7, упр. 1'],
      task: 'Найди cineva, mulți, numai, fără să. Чем полезны соцсети и чем вредны? Что такое FOMO?',
      paras: [
        ['Rețelele de socializare te ajută să fii conectat și să comunici cu prietenii din copilărie, cu rudele stabilite la mii de kilometri depărtare. Tot ele, îți reamintesc evenimente importante din viața ta și a prietenilor tăi și te scapă de plictiseală. Cu toate acestea, creează dependență și te pot distrage de la îndeplinirea activităților importante sau te pot face să te simți deprimat.',
          'Соцсети помогают оставаться на связи и общаться с друзьями детства, с родственниками, живущими за тысячи километров. Они же напоминают о важных событиях в твоей жизни и жизни друзей и спасают от скуки. Тем не менее они вызывают зависимость, могут отвлекать от важных дел или вызывать подавленность.'],
        ['În opinia psihologului clinician Scott Bea din cadrul Cleveland Clinic, rețelele de socializare sunt atrăgătoare pentru că oferă utilizatorilor un plus de încredere de fiecare dată când primesc un like sau un comentariu la o postare sau când cineva le distribuie postările.',
          'По мнению клинического психолога Скотта Би из Кливлендской клиники, соцсети привлекательны, потому что дают пользователям дополнительную уверенность каждый раз, когда они получают лайк или комментарий к посту или когда кто-то делится их публикациями.'],
        ['De obicei, oamenii scot în evidență pe conturile personale de pe rețelele de socializare numai momentele fericite și părțile bune ale vieții lor, ceea ce oferă persoanelor din lista lor de prieteni o viziune nerealistă a vieții persoanei care postează, făcându-i uneori să simtă că viața lor nu este la fel de bună, susține psihologul Scott Bea.',
          'Обычно люди выставляют в своих аккаунтах только счастливые моменты и хорошие стороны жизни, что даёт их друзьям нереалистичное представление о жизни того, кто публикует, и иногда заставляет их чувствовать, что их собственная жизнь не так хороша, утверждает психолог Скотт Би.'],
        ['Actualizarea în timp real a profilelor de pe rețelele de socializare determină mulți utilizatori să se logheze continuu, pentru a fi la curent cu tot ce postează prietenii lor. Mulți fac acest lucru fără să își dea seama.',
          'Обновление профилей в реальном времени заставляет многих пользователей постоянно заходить в сеть, чтобы быть в курсе всего, что публикуют друзья. Многие делают это, сами того не замечая.'],
        ['Ai putea opta pentru a petrece mai mult timp cu prietenii și familia, luând masa de prânz împreună, ieșind în parc la o plimbare împreună sau pur și simplu stând de vorba la o cafea.',
          'Можно предпочесть проводить больше времени с друзьями и семьёй: вместе обедать, выходить на прогулку в парк или просто болтать за чашкой кофе.'],
      ],
      notes: [
        ['la mii de kilometri depărtare', 'за тысячи километров'],
        ['cu toate acestea', 'тем не менее'],
        ['a scoate în evidență', 'выставлять напоказ, подчёркивать'],
        ['a fi la curent cu', 'быть в курсе'],
        ['fără să își dea seama', 'сами того не замечая'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'neg', type: 'choice', title: 'nimeni, nimic, niciun…',
      help: 'Из учебника (ov2, U7, упр. 11–12).',
      items: [
        { q: 'Astăzi nu a întrebat ___ prieten de tine.', opts: ['niciun', 'nicio', 'nimeni'], a: 'niciun' },
        { q: '___ colegă nu a răspuns ieri la telefon.', opts: ['Nicio', 'Niciun', 'Nimeni'], a: 'Nicio' },
        { q: 'Nu a povestit ___ ce a vizitat la Paris.', opts: ['nimeni', 'nimănui', 'niciuna'], a: 'nimănui' },
        { q: 'Mirela nu a găsit ___ interesant în acest magazin.', opts: ['nimeni', 'niciuna', 'nimic'], a: 'nimic' },
        { q: 'Cătălina nu a mai discutat cu ___ despre spectacol.', opts: ['niciunora', 'nimeni', 'nimic'], a: 'nimeni' },
        { q: 'Nu a rezolvat corect ___ exercițiu.', opts: ['nicio', 'niciun', 'niciunul'], a: 'niciun' },
        { q: 'Gabriel nu a venit cu ___ prietenă la patinoar.', opts: ['niciun', 'nicio', 'niciunul'], a: 'nicio' },
        { q: '___ nu se obține ușor.', opts: ['Nimic', 'Nimeni', 'Niciun'], a: 'Nimic' },
      ] },
    { id: 'indef', type: 'choice', title: 'orice, fiecare, altcineva…',
      help: 'Из учебника (ov2, U7, упр. 8).',
      items: [
        { q: 'El nu poate mânca ___.', opts: ['orice', 'fiecare', 'altul'], a: 'orice' },
        { q: 'Noi îi cunoaștem pe ___ dintre colegi.', opts: ['unii', 'oricine', 'oricâtor'], a: 'unii' },
        { q: '___ studente i s-a oferit o floare de 1 Martie.', opts: ['Oricui', 'Fiecărei', 'Altora'], a: 'Fiecărei' },
        { q: 'A primit pachetul ___, în loc să îl primească pe al ei.', opts: ['altcuiva', 'altcineva', 'altceva'], a: 'altcuiva' },
        { q: 'Nu are încredere în ___.', opts: ['oricine', 'oricâte', 'unora'], a: 'oricine' },
        { q: '___ asistentă l-a consultat.', opts: ['Altă', 'Una', 'Oricine'], a: 'Altă' },
        { q: 'A discutat cu ___ să o conducă la aeroport.', opts: ['ceva', 'cineva', 'cuiva'], a: 'cineva' },
      ] },
    { id: 'tat', type: 'choice', title: 'Где-то, когда-то, никогда',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Poți veni ___.', opts: ['oricând', 'niciodată', 'nicăieri'], a: 'oricând' },
        { q: 'Tom nu merge ___ fără telefonul său.', opts: ['nicăieri', 'oriunde', 'undeva'], a: 'nicăieri' },
        { q: 'Te duci ___?', opts: ['undeva', 'nicăieri', 'nimic'], a: 'undeva' },
        { q: 'Noi nu am râs ___.', opts: ['niciodată', 'cândva', 'oricând'], a: 'niciodată' },
        { q: 'Sună-mă ___.', opts: ['cândva', 'niciodată', 'nimic'], a: 'cândva' },
        { q: 'Oriunde mergi, te voi ___.', opts: ['urma', 'urmat'], a: 'urma' },
        { q: 'Să nu spui ___.', opts: ['nimănui', 'nimeni', 'nimic'], a: 'nimănui' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Nu e', 'ceva', 'ce oricine', 'poate face.'], a: 'Nu e ceva ce oricine poate face.' },
        { words: ['Lasă', 'pe altcineva', 'să facă', 'asta.'], a: 'Lasă pe altcineva să facă asta.' },
        { words: ['Nu cred', 'pe niciunul', 'dintre voi.'], a: 'Nu cred pe niciunul dintre voi.' },
        { words: ['Pot', 'să te ajut', 'în vreun', 'fel?'], a: 'Pot să te ajut în vreun fel?' },
      ] },
  ],

  sentences: [
    ['Кто-то шёл.', 'Cineva venea.'],
    ['Там кто-то есть?', 'E cineva acolo?'],
    ['Ты кого-то ищешь?', 'Cauți pe cineva?'],
    ['Можно оставить сообщение?', 'Pot lăsa un mesaj?'],
    ['Каждый иногда ошибается.', 'Oricine face greșeli câteodată.'],
    ['Можешь выбрать что угодно.', 'Poți alege orice.'],
    ['Каждая минута на счету.', 'Orice minut contează.'],
    ['Каждый случай особый.', 'Fiecare caz diferă.'],
    ['Я бегаю каждый день.', 'Alerg în fiecare zi.'],
    ['Никто не смеётся.', 'Nimeni nu râde.'],
    ['Никто не приходит.', 'Nimeni nu vine.'],
    ['Это никто не виноват.', 'Nu este vina nimănui.'],
    ['Тома никто не любит.', 'Nimănui nu-i place de Tom.'],
    ['Ничего особенного.', 'Nimic special.'],
    ['В этом нет ничего нового.', 'Nu-i nimic nou.'],
    ['Это бесполезно.', 'Nu are niciun rost.'],
    ['Никаких проблем.', 'Nu e nicio problemă.'],
    ['У Тома не было ни гроша.', 'Tom nu avea niciun ban.'],
    ['Сейчас или никогда.', 'Acum sau niciodată.'],
    ['Ты случайно не знаешь?', 'Știi cumva?'],
    ['У меня есть аккаунт в Facebook.', 'Am un cont de Facebook.'],
  ],
});
