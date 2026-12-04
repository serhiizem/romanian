/* Урок 19 · по учебнику md2 4.1–4.3 «Achitare facturi» и 7.1–7.2 «Cumpărături online». */
COURSE.lesson({
  id: 'L19',
  num: 19,
  title: 'Банк, почта, покупки онлайн',
  intro: 'Практический урок: банк, почта, онлайн-заказ. Грамматика — то, что встречается в этих текстах: третье будущее <i>am să cumpăr</i>, советы в повелительном (<i>Nu divulga PIN-ul!</i>), «один — другой» <i>unul — altul</i>, «с каких пор / до каких пор» и существительные от глаголов: <i>a achita → achitare</i>.',

  grammar: `
<h3 class="sub">1. Ещё одно будущее: am să + конъюнктив</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>eu</th><td><b>am</b> să cumpăr</td></tr>
    <tr><th>tu</th><td><b>ai</b> să cumperi</td></tr>
    <tr><th>el / ea</th><td><b>are</b> să cumpere</td></tr>
    <tr><th>noi</th><td><b>avem</b> să cumpărăm</td></tr>
    <tr><th>voi</th><td><b>aveți</b> să cumpărați</td></tr>
    <tr><th>ei / ele</th><td><b>au</b> să cumpere</td></tr>
  </tbody>
</table>
<p>Разговорный вариант <i>o să</i> (урок 12), но <i>a avea</i> спрягается. Отрицание: <i>n-am să, n-ai să…</i> Итого три будущих с одним значением: <i>voi cumpăra = o să cumpăr = am să cumpăr</i>.</p>

<h3 class="sub">2. Советы: să … → повелительное</h3>
<ul>
  <li><i>Trebuie să economisești. → <b>Economisește!</b></i></li>
  <li><i>Să păstrați cardul în siguranță. → <b>Păstrați</b> cardul în siguranță!</i></li>
  <li><i>Să nu divulgi PIN-ul. → <b>Nu divulga</b> PIN-ul!</i></li>
  <li><i>Hai! / Haideți!</i> — давай! давайте!</li>
</ul>

<h3 class="sub">3. Один — другой</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>один</th><th>другой</th></tr></thead>
  <tbody>
    <tr><th>м. ед.</th><td>unul</td><td>altul</td></tr>
    <tr><th>ж. ед.</th><td>una</td><td>alta</td></tr>
    <tr><th>м. мн.</th><td>unii</td><td>alții</td></tr>
    <tr><th>ж. мн.</th><td>unele</td><td>altele</td></tr>
  </tbody>
</table>
<p><i>Unul poartă pălărie, iar altul căciulă. Unii așteaptă pensia, alții — o telegramă.</i> «Друг друга»: <i>unul pe altul, unii cu alții</i>.</p>

<h3 class="sub">4. С каких пор? До каких пор?</h3>
<p><i>De când?</i> — с: <i>de ieri, de joia trecută, din octombrie, din 2023</i>. <i>Până când?</i> — до: <i>până mâine, până la vârsta de 10 ani, până în toamnă</i>.</p>

<h3 class="sub">5. Действие → существительное</h3>
<p>От глаголов на <i>-a</i>: <b>-are</b> (процесс) и <b>-at</b> (результат, причастие): <i>a achita → achitare, achitat; a livra → livrare, livrat; a transfera → transferare, transferat</i>. Род женский: <i>Achitarea facturilor se face lunar.</i></p>
`,

  words: [
    { group: 'Банк', items: [
      ['o bancă – două bănci', 'банк; скамья', 'E banca deschisă?', 'Банк открыт?', 'T6546373'],
      ['un cont – două conturi', 'счёт', 'Contul tău este gol.', 'Твой счёт пуст.', 'T12339633'],
      ['un card – două carduri', 'карта (банковская)', 'Am un card de credit.', 'У меня есть кредитная карта.', 'T2635772'],
      ['un credit – două credite', 'кредит'],
      ['un salariu – două salarii', 'зарплата', 'Salariul este mic.', 'Зарплата маленькая.', 'T6814705'],
      ['o valută – două valute', 'валюта'],
      ['a economisi (economisesc)', 'экономить, копить', 'Încerc să economisesc bani mâncând acasă.', 'Пытаюсь экономить, питаясь дома.', 'T13626451'],
      ['a depune (depun)', 'вносить (деньги)'],
      ['a retrage (retrag)', 'снимать (деньги)', 'Trebuie să retragă niște bani.', 'Ей нужно снять немного денег.'],
      ['a plăti (plătesc)', 'платить', 'Voi plăti.', 'Я заплачу.', 'T5676493'],
      ['a achita (achit)', 'оплачивать (счёт)'],
      ['o factură – două facturi', 'счёт, квитанция', 'Ea a plătit factura.', 'Она оплатила счёт.', 'T9622551'],
      ['a împrumuta (împrumut)', 'одалживать; брать взаймы'],
      ['a păstra (păstrez)', 'хранить, сохранять'],
    ]},
    { group: 'Почта', items: [
      ['o poștă – două poște', 'почта', 'Poșta este vizavi de bancă.', 'Почта напротив банка.', 'T14090357'],
      ['o scrisoare – două scrisori', 'письмо', 'El scrie o scrisoare.', 'Он пишет письмо.', 'T3241505'],
      ['un plic – două plicuri', 'конверт', 'Am nevoie de un plic.', 'Мне нужен конверт.', 'T13588134'],
      ['un colet – două colete', 'посылка'],
      ['un timbru – două timbre', 'марка', 'Ea colecționează timbre.', 'Она собирает марки.', 'T13721142'],
      ['un poștaș – doi poștași', 'почтальон (ж. poștăriță)'],
      ['un destinatar – doi destinatari', 'получатель'],
      ['un expeditor – doi expeditori', 'отправитель'],
      ['un ziar – două ziare', 'газета', 'Curierul aduce ziarele indiferent de vreme.', 'Разносчик приносит газеты в любую погоду.', 'T1136921'],
      ['un formular – două formulare', 'бланк, формуляр'],
    ]},
    { group: 'Онлайн', items: [
      ['o comandă – două comenzi', 'заказ', 'Pot să dau comanda acum?', 'Можно мне сделать заказ сейчас?', 'T9666432'],
      ['a comanda (comand)', 'заказывать'],
      ['a livra (livrez)', 'доставлять'],
      ['o livrare – două livrări', 'доставка'],
      ['curier (м.; мн. curieri)', 'курьер'],
      ['un client – doi clienți', 'клиент', 'Clientul nu a venit.', 'Клиент не пришёл.', 'T2790053'],
      ['un preț – două prețuri', 'цена', 'Prețurile sunt mari.', 'Цены высокие.', 'T706032'],
      ['o reducere – două reduceri', 'скидка'],
      ['un coș – două coșuri', 'корзина', 'Pune-le pe toate în coșul meu.', 'Положи их все в мою корзину.', 'T706109'],
      ['o mărime – două mărimi', 'размер'],
      ['a descărca (descarc)', 'скачивать'],
      ['a alege (aleg)', 'выбирать'],
      ['o cutie poștală', 'почтовый ящик'],
      ['a deschide (deschid)', 'открывать', 'Vrea să mai deschidă un cont de card.', 'Она хочет открыть ещё карточный счёт.'],
      ['unul … altul', 'один … другой', 'Ne-am ajutat unul pe altul.', 'Мы помогали друг другу.', 'T5090343'],
      ['unii … alții', 'одни … другие', 'Unii oameni cred în Dumnezeu, alții nu.', 'Одни люди верят в Бога, другие нет.', 'T5001678'],
      ['Am să…', 'я буду… (будущее)', 'Am să vin mâine la tine acasă.', 'Я приду завтра к тебе домой.', 'T12074117'],
    ]},
  ],

  texts: [
    { title: 'La bancă (В банке)', src: ['md2', 'урок 4.1'],
      task: 'Какие счета есть у Ирины? Что она сделает сегодня в банке?',
      paras: [
        ['Irina trebuie să meargă astăzi la bancă. Păstrează acolo economiile în siguranță. Are un cont bancar curent. Contul îi permite să depună și să retragă bani. Tot în contul acesta se transferă salariul, alocația copilului și alte venituri.',
          'Ирине сегодня нужно сходить в банк. Там она хранит свои сбережения в безопасности. У неё есть текущий счёт. Он позволяет вносить и снимать деньги. На этот же счёт переводятся зарплата, пособие на ребёнка и другие доходы.'],
        ['Mai are acolo și un cont de economii. Acesta îi permite să economisească pentru diferite situații: pentru vacanță, pentru mobilier nou, pentru situații de urgență etc.',
          'Ещё у неё там сберегательный счёт. Он позволяет копить на разные случаи: на отпуск, на новую мебель, на экстренные ситуации и т. д.'],
        ['Azi merge la cumpărături. Trebuie să retragă niște bani. Va schimba și 50 de euro în lei. Vrea să mai deschidă un cont de card. Cu acesta va putea plăti în fiecare zi și la orice oră, fără să plece la bancă.',
          'Сегодня она идёт за покупками. Ей нужно снять немного денег. Ещё она обменяет 50 евро на леи. Хочет открыть и карточный счёт. С ним она сможет платить каждый день в любое время, не ходя в банк.'],
      ],
      notes: [
        ['economiile', 'сбережения'],
        ['alocația copilului', 'детское пособие'],
        ['un venit – două venituri', 'доход'],
      ],
    },
    { title: 'Poștărița (Почтальонша)', src: ['md2', 'урок 4.2, упр. 1'],
      task: 'Найди unii … alții. Чего ждут люди от почтальона?',
      paras: [
        ['Parascovia lucrează la oficiul poștal din tinerețe până în prezent. În fiecare dimineață își aranjează cu grijă în geantă plicurile cu scrisori și ziarele, pe care le va lăsa mai apoi în cutiile poștale la fiecare casă.',
          'Параскова работает на почте с молодости до сих пор. Каждое утро она аккуратно складывает в сумку конверты с письмами и газеты, которые потом оставит в почтовых ящиках у каждого дома.'],
        ['În alt compartiment al genții pune un set de mărci poștale, formulare pentru colete și rapoarte de livrare în care notează când a fost livrată scrisoarea, unde și cui.',
          'В другое отделение сумки кладёт набор почтовых марок, бланки для посылок и отчёты о доставке, в которых отмечает, когда, куда и кому доставлено письмо.'],
        ['Unii așteaptă cu nerăbdare ca poștărița să aducă pensia, alții așteaptă vreo telegramă sau carte poștală, ultimul număr al ziarului sau al revistei abonate.',
          'Одни с нетерпением ждут, когда почтальонша принесёт пенсию, другие ждут телеграмму или открытку, свежий номер газеты или журнала по подписке.'],
        ['Îi place această meserie și se bucură să fie de folos oamenilor, chiar dacă trebuie să meargă pe jos de dimineață până seara, ca și orice poștaș.',
          'Ей нравится эта работа, и она рада быть полезной людям, хоть и приходится ходить пешком с утра до вечера, как любому почтальону.'],
      ],
      notes: [
        ['oficiul poștal', 'почтовое отделение'],
        ['o carte poștală', 'открытка'],
        ['a fi de folos', 'быть полезным'],
      ],
    },
    { title: 'Comandă online (Онлайн-заказ)', src: ['md2', 'урок 7.1, упр. 1'],
      task: 'Перечисли шаги заказа по порядку. Сколько длится доставка?',
      paras: [
        ['Dorești să comanzi alimente cu livrare în aceeași zi la domiciliu? Uită de așteptarea la coadă sau de ambuteiaje și timp pierdut în trafic. Toate produsele vor fi livrate direct la ușa ta!',
          'Хочешь заказать продукты с доставкой на дом в тот же день? Забудь об очередях, пробках и потерянном в дороге времени. Все продукты доставят прямо к твоей двери!'],
        ['Mai întâi, trebuie să descarci aplicația noastră. E ușor! Apoi introduci adresa ta și selectezi unul dintre magazinele din apropiere. Din oferta de produse de pe site selectezi filtrul de fructe și legume, iar din ele alegi ceea ce îți place!',
          'Сначала нужно скачать наше приложение. Это легко! Потом вводишь свой адрес и выбираешь один из ближайших магазинов. В ассортименте на сайте выбираешь фильтр «фрукты и овощи» и из них — то, что тебе нравится!'],
        ['După aceea, magazinul va începe pregătirea comenzii. Un curier va prelua comanda ta și o va livra rapid și inteligent. Timpul mediu de livrare pentru fructe și legume este de patruzeci și unu de minute.',
          'После этого магазин начнёт собирать заказ. Курьер заберёт твой заказ и доставит его быстро и чётко. Среднее время доставки фруктов и овощей — сорок одна минута.'],
      ],
      notes: [
        ['la domiciliu', 'на дом'],
        ['coadă', 'очередь (и хвост)'],
        ['ambuteiaj', 'пробка'],
      ],
    },
  ],

  dialogues: [
    { title: 'Un credit', src: ['md2', 'урок 4.1, упр. 4A'], lines: [
      ['Clientul', 'Bună ziua! Vreau să iau un credit.', 'Добрый день! Я хочу взять кредит.'],
      ['Funcționara', 'Salut! Putem oferi mai multe tipuri de credit: de consum curent, imobiliar, card de credit. Dumneavoastră pentru ce fel de credit optați?', 'Здравствуйте! Мы предлагаем несколько видов кредита: потребительский, ипотечный, кредитную карту. Какой вы выбираете?'],
      ['Clientul', 'Vreau un credit de consum curent.', 'Мне потребительский кредит.'],
      ['Funcționara', 'Ce sumă solicitați?', 'Какую сумму вы запрашиваете?'],
      ['Clientul', '10 000 de lei. Ce acte trebuie să prezint?', '10 000 леев. Какие документы нужно представить?'],
      ['Funcționara', 'Avem nevoie de buletinul de identitate și de documentele despre veniturile dvs. din ultimul an.', 'Нам нужны удостоверение личности и документы о ваших доходах за последний год.'],
      ['Clientul', 'Mulțumesc!', 'Спасибо!'],
    ]},
    { title: 'Cumpărături online nereușite', src: ['md2', 'урок 7.2, упр. 8'], lines: [
      ['A', 'Ți s-a întâmplat să cumperi ceva online nereușit?', 'С тобой бывало, что ты неудачно купил что-то онлайн?'],
      ['B', 'Da, desigur. Oare doar mie?', 'Да, конечно. Неужели только со мной?'],
      ['A', 'Ce a fost?', 'Что это было?'],
      ['B', 'Am cumpărat o rochie de vară, lungă, de mătase, de culoare albastră.', 'Я купила летнее платье, длинное, шёлковое, синего цвета.'],
      ['A', 'Ce nu a fost în regulă cu această rochie?', 'Что было не так с этим платьем?'],
      ['B', 'Am greșit mărimea, era prea mică pentru mine.', 'Я ошиблась с размером, оно было мне мало.'],
    ]},
  ],

  sets: [
    { id: 'imp', type: 'choice', title: 'Совет: să … → повелительное',
      help: 'Из учебника (md2, урок 4.1, упр. 7–9).',
      items: [
        { q: 'Trebuie să economisești. → ___!', opts: ['Economisește', 'Economisești', 'Economisi'], a: 'Economisește' },
        { q: 'Să memorezi PIN-ul. → ___ PIN-ul!', opts: ['Memorează', 'Memorezi', 'Memora'], a: 'Memorează' },
        { q: 'Să păstrați cardul în siguranță. → ___ cardul în siguranță!', opts: ['Păstrați', 'Păstrează', 'Păstra'], a: 'Păstrați' },
        { q: 'Să nu divulgi PIN-ul altor persoane. → ___ PIN-ul altor persoane!', opts: ['Nu divulga', 'Nu divulgi', 'Nu divulgă'], a: 'Nu divulga' },
        { q: 'Să nu tastezi PIN-ul pe site-uri de Internet. → ___ PIN-ul!', opts: ['Nu tasta', 'Nu tastezi', 'Nu tastează'], a: 'Nu tasta' },
        { q: 'Să nu împrumutați cardul altor persoane. → ___ cardul!', opts: ['Nu împrumutați', 'Nu împrumuta', 'Nu împrumută'], a: 'Nu împrumutați' },
        { q: '(A păstra) banii în bănci, nu acasă „la ciorap”. → ___ banii în bănci!', opts: ['Păstrează', 'Păstrezi', 'Păstra'], a: 'Păstrează' },
      ] },
    { id: 'amsa', type: 'choice', title: 'am să, ai să, are să…',
      help: 'Из учебника (md2, урок 7.1, упр. 8): «Cumpăr produsele alimentare online. → Am să cumpăr…»',
      items: [
        { q: 'Plasez comanda. → ___ să plasez comanda pe site-ul magazinului.', opts: ['Am', 'Are', 'Au'], a: 'Am' },
        { q: 'Voi ridicați comanda. → Voi ___ să ridicați comanda singuri în timp util.', opts: ['aveți', 'avem', 'au'], a: 'aveți' },
        { q: 'Magazinul livrează comanda. → Magazinul ___ să livreze comanda.', opts: ['are', 'am', 'ai'], a: 'are' },
        { q: 'Selectezi produsele. → ___ să selectezi produsele necesare.', opts: ['Ai', 'Are', 'Am'], a: 'Ai' },
        { q: 'Am să ___ mâine la tine acasă. (a veni)', opts: ['vin', 'vină', 'vine'], a: 'vin' },
        { q: 'Am să le ___ că ai sunat. (a spune)', opts: ['spun', 'spună', 'spune'], a: 'spun' },
      ] },
    { id: 'unul', type: 'choice', opts: ['altul', 'alta', 'alții', 'altele'], title: 'unul — altul',
      help: 'Из учебника (md2, урок 4.2, упр. 10) и Tatoeba.',
      items: [
        { q: 'Unul poartă pălărie, iar ___ căciulă.', a: 'altul' },
        { q: 'Una poartă bundiță, iar ___ fustă.', a: 'alta' },
        { q: 'Unii au pene la pălărie, iar ___ nu.', a: 'alții' },
        { q: 'Unele sunt din Moldova, iar ___ din România.', a: 'altele' },
        { q: 'Ne-am ajutat unul pe ___.', a: 'altul' },
        { q: 'Trebuie să comunicăm unii cu ___.', a: 'alții' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (онлайн-заказ)',
      help: 'Утверждения из учебника (md2, урок 7.1, упр. 2).',
      items: [
        { q: 'Pentru a face o comandă online, trebuie să descarci aplicația. — ___', a: 'adevărat' },
        { q: 'Nu poți face comanda online pentru fructe la domiciliu. — ___', a: 'fals' },
        { q: 'Livrarea durează câteva zile. — ___', a: 'fals' },
        { q: 'Livrarea o face patronul magazinului. — ___', a: 'fals' },
      ] },
    { id: 'noun', type: 'choice', title: 'a livra → livrare',
      help: 'По модели учебника (md2, урок 4.3, упр. 6): a achita → achitare, achitat.',
      items: [
        { q: 'a livra → ___', opts: ['livrare', 'livrat', 'livrează'], a: 'livrare' },
        { q: 'a transfera → ___', opts: ['transferare', 'transfer', 'transferă'], a: 'transferare' },
        { q: '___ facturilor se face lunar.', opts: ['Achitarea', 'Achitat', 'Achită'], a: 'Achitarea' },
        { q: 'Suma de bani ___ pentru facturi este mare.', opts: ['achitată', 'achitare', 'achită'], a: 'achitată' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Из учебника (md2, урок 4.1, упр. 10; урок 7.2, упр. 7).',
      items: [
        { words: ['Adu', 'banii', 'de la', 'bancă!'], a: 'Adu banii de la bancă!' },
        { words: ['Fă', 'economii', 'în fiecare', 'lună!'], a: 'Fă economii în fiecare lună!' },
        { words: ['Pune', 'produsul', 'în coșul tău', 'de cumpărături.'], a: 'Pune produsul în coșul tău de cumpărături.' },
        { words: ['Momentan', 'produsul', 'nu este', 'în stoc.'], a: 'Momentan produsul nu este în stoc.' },
      ] },
  ],

  sentences: [
    ['Где банк?', 'Unde este banca?'],
    ['Банк открыт?', 'E banca deschisă?'],
    ['У меня есть кредитная карта.', 'Am un card de credit.'],
    ['У него много денег.', 'El are mulți bani.'],
    ['Зарплата маленькая.', 'Salariul este mic.'],
    ['Я заплачу.', 'Voi plăti.'],
    ['Она оплатила счёт.', 'Ea a plătit factura.'],
    ['У тебя есть квитанция?', 'Ai factura?'],
    ['Почта напротив банка.', 'Poșta este vizavi de bancă.'],
    ['Мне нужен конверт.', 'Am nevoie de un plic.'],
    ['Он пишет письмо.', 'El scrie o scrisoare.'],
    ['Она собирает марки.', 'Ea colecționează timbre.'],
    ['Можно мне сделать заказ сейчас?', 'Pot să dau comanda acum?'],
    ['Цены высокие.', 'Prețurile sunt mari.'],
    ['Я попробую.', 'Am să încerc asta.'],
    ['Я приду завтра к тебе домой.', 'Am să vin mâine la tine acasă.'],
    ['Я передам им, что ты звонил.', 'Am să le spun că ai sunat.'],
    ['Мы помогали друг другу.', 'Ne-am ajutat unul pe altul.'],
    ['Они говорят друг с другом каждый день.', 'Ei vorbesc unul cu altul în fiecare zi.'],
    ['До которого часа кафе открыто в выходные?', 'Până când este deschisă cafeneaua în weekend?'],
  ],
});
