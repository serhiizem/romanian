/* Урок 39 · по учебнику umft U6 (текст о первой газете и электрическом освещении Тимишоары) + descr B1/B2 (косвенная речь; сложные слова). */
COURSE.lesson({
  id: 'L39',
  num: 39,
  title: 'Косвенная речь. Пресса',
  intro: 'Как пересказать чужие слова: <i>Mi-a spus <b>că</b> trenul a avut întârziere</i> — сказал, что; <i>M-a întrebat <b>dacă</b> îl cunosc</i> — спросил, знаю ли; <i>M-a rugat <b>să</b> îl aștept</i> — попросил подождать. Хорошая новость для русскоговорящих: времена, как и в русском, <b>не сдвигаются</b>. Плюс сложные слова (<i>bunăstare, untdelemn, așa-numit</i>). Тема — пресса: первая газета на территории Румынии вышла в Тимишоаре.',

  grammar: `
<h3 class="sub">1. Три типа косвенной речи</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>утверждение → că</th><td>„Sunt ocupat.” → El mi-a spus <b>că</b> e ocupat.</td></tr>
    <tr><th>вопрос да/нет → dacă</th><td>„Ești fericit?” → M-a întrebat <b>dacă</b> sunt fericit.</td></tr>
    <tr><th>вопрос с кто/что → то же слово</th><td>„Ce a răspuns?” → Nu știu <b>ce</b> a răspuns.</td></tr>
    <tr><th>просьба, приказ → să</th><td>„Nu înota acolo!” → El mi-a spus <b>să</b> nu înot acolo.</td></tr>
  </tbody>
</table>
<p class="cmp">Время, как в русском, остаётся тем, каким было в прямой речи: <i>A spus că <b>este</b> furioasă</i> — «сказала, что злится» (не «злилась», как по-английски). Но в рассказе о прошлом часто стоит имперфект: <i>Ea a spus că mă <b>iubea</b>.</i> Будущее: <i>Ea a spus că <b>va aștepta</b>.</i></p>
<p>Меняются лица и местоимения: «<i>Te ajut</i>» → <i>A spus că <b>mă</b> ajută.</i></p>

<h3 class="sub">2. Глаголы речи</h3>
<p><i>a spune, a zice, a întreba, a răspunde, a explica, a declara, a anunța, a ruga, a afirma, a recunoaște</i>. В газетном стиле цитата идёт первой: <i>„…”, <b>a declarat</b> medicul.</i></p>

<h3 class="sub">3. Сложные слова</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>слитно</th><td>bunăstare (bună + stare), untdelemn, binecuvânta, nemaipomenit</td></tr>
    <tr><th>через дефис</th><td>așa-numit, prim-ministru, cuvânt-cheie, nord-vest</td></tr>
    <tr><th>раздельно</th><td>punct de vedere, cale ferată, ziar de seară</td></tr>
  </tbody>
</table>
`,

  words: [
    { group: 'Пресса и медиа', items: [
      ['un ziar – două ziare', 'газета'],
      ['o revistă – două reviste', 'журнал'],
      ['o gazetă – două gazete', 'газета (устар.)'],
      ['o presă', 'пресса'],
      ['o știre – două știri', 'новость'],
      ['un articol – două articole', 'статья'],
      ['un interviu – două interviuri', 'интервью'],
      ['un reportaj – două reportaje', 'репортаж'],
      ['o emisiune – două emisiuni', 'передача'],
      ['un cititor – doi cititori', 'читатель'],
      ['un număr – două numere', 'номер, выпуск'],
      ['o pagină – două pagini', 'страница'],
      ['o rubrică – două rubrici', 'рубрика'],
      ['un anunț – două anunțuri', 'объявление'],
      ['un supliment – două suplimente', 'приложение'],
      ['o tipografie – două tipografii', 'типография'],
      ['un editor – doi editori', 'издатель'],
      ['un ziarist – doi ziariști', 'журналист'],
      ['o bibliotecă – două biblioteci', 'библиотека'],
      ['un abonament – două abonamente', 'подписка, абонемент'],
      ['a tipări (tipăresc)', 'печатать'],
      ['a edita (editez)', 'издавать'],
      ['a publica (public)', 'публиковать'],
      ['a apărea (apar)', 'выходить (о газете), появляться'],
      ['a informa (informez)', 'информировать'],
      ['a transmite (transmit)', 'передавать, транслировать'],
      ['săptămânal, săptămânală', 'еженедельный'],
      ['efemer, efemeră', 'недолговечный'],
    ]},
    { group: 'Глаголы речи', items: [
      ['a spune (spun)', 'сказать', 'El mi-a spus că e ocupat.', 'Он сказал мне, что занят.', 'T5138777'],
      ['a întreba (întreb)', 'спрашивать', 'M-a întrebat dacă sunt fericit.', 'Он спросил меня, счастлив ли я.', 'T10790107'],
      ['a răspunde (răspund)', 'отвечать', 'Ce a răspuns băiatul?', 'Что ответил мальчик?', 'T11965122'],
      ['a explica (explic)', 'объяснять', 'Ea i-a explicat problema.', 'Она объяснила ему проблему.', 'T10790177'],
      ['a declara (declar)', 'заявлять', 'Tom s-a declarat vinovat.', 'Том признал себя виновным.', 'T9817376'],
      ['a ruga (rog)', 'просить'],
      ['a anunța (anunț)', 'объявлять'],
      ['a afirma (afirm)', 'утверждать'],
      ['a recunoaște (recunosc)', 'признавать; узнавать'],
      ['așa-numit, așa-numită', 'так называемый'],
      ['o bunăstare', 'благосостояние'],
      ['un punct de vedere', 'точка зрения'],
    ]},
  ],

  texts: [
    { title: 'Primul ziar din România (Первая газета в Румынии)', src: ['umft', 'U6, упр. «Timișoara — orașul premierelor»'],
      task: 'Когда вышла первая газета? Сколько стоила и как часто выходила? Почему она просуществовала недолго? Перескажи цитату из газеты Luminătorul косвенной речью: Ziarul scria că…',
      paras: [
        ['„Lumina lămpii electrice este puternică și întrece de departe pe cea a flăcării cu gaz. Lumina este de tot blândă, aproape identică cu luciul lunei. Nu numai că nu conturbă vederea ochiului, ci și o îndulcește oarecum” scria ziarul Luminătorul în numărul 76 din 22 septembrie 1884.',
          '«Свет электрической лампы яркий и намного превосходит свет газового пламени. Свет совсем мягкий, почти как лунное сияние. Он не только не тревожит зрение, но даже как-то его смягчает», — писала газета «Луминэторул» в номере 76 от 22 сентября 1884 года.'],
        ['Până la apariția primului ziar, în Timișoara erau citite gazetele sosite din Viena, Bratislava și Pesta.',
          'До появления первой газеты в Тимишоаре читали газеты, приходившие из Вены, Братиславы и Пешта.'],
        ['Cel care va înființa la Timișoara prima tipografie va fi Matthias Heimerl, care primește de la autorități așa-numita vechea casă a mătăsii din cartierul Fabric, pentru a porni tipografia. Așa au fost create toate condițiile pentru apariția primului ziar din Banat. Primul număr al ziarului Temeschwarer Nachrichten a apărut la 18 aprilie 1771.',
          'Первую типографию в Тимишоаре основал Маттиас Хаймерль, получивший от властей так называемый старый шёлковый дом в квартале Фабрик, чтобы запустить типографию. Так были созданы все условия для появления первой газеты Баната. Первый номер газеты «Темешварер Нахрихтен» вышел 18 апреля 1771 года.'],
        ['La început, cititorii de ziare erau foarte puțini și ei reprezentau o elită locală și se întâlneau în cele mai bune cafenele și în cazinoul orașului. Temeschwarer Nachrichten, primul ziar de pe teritoriul actual al României, costa 2 creițari și apărea săptămânal. El avea patru pagini și o dată la două săptămâni edita și un supliment.',
          'Поначалу читателей газет было очень мало: они составляли местную элиту и встречались в лучших кофейнях и в городском казино. «Темешварер Нахрихтен», первая газета на нынешней территории Румынии, стоила 2 крейцера и выходила еженедельно. В ней было четыре страницы, а раз в две недели выходило и приложение.'],
        ['Temeschwarer Nachrichten era un ziar modern pentru acele vremuri. Avea articole din presa vieneză și știri locale.',
          '«Темешварер Нахрихтен» была современной газетой для тех времён. В ней были статьи из венской прессы и местные новости.'],
      ],
      notes: [
        ['a întrece de departe', 'намного превосходить'],
        ['de tot', 'совсем'],
        ['nu numai că… ci și', 'не только… но и'],
        ['o dată la două săptămâni', 'раз в две недели'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'type', type: 'choice', title: 'că, dacă или să?',
      help: 'Предложения — Tatoeba и учебник (descr B1, «Construcția enunțului»).',
      items: [
        { q: 'Mi-a spus ___ trenul a avut întârziere.', opts: ['că', 'dacă', 'să'], a: 'că' },
        { q: 'M-a rugat ___ îl aștept un minut.', opts: ['să', 'că', 'dacă'], a: 'să' },
        { q: 'M-a întrebat ___ îl cunosc pe omul acela.', opts: ['dacă', 'că', 'să'], a: 'dacă' },
        { q: 'Tom m-a întrebat ___ o plac pe Mary.', opts: ['dacă', 'că', 'să'], a: 'dacă' },
        { q: 'Doctorul mi-a spus ___ renunț la fumat.', opts: ['să', 'că', 'dacă'], a: 'să' },
        { q: 'Ea a spus ___ va aștepta.', opts: ['că', 'dacă', 'să'], a: 'că' },
        { q: 'Prietenul meu m-a întrebat ___ mă simt bine.', opts: ['dacă', 'să', 'că'], a: 'dacă' },
        { q: 'Mama mi-a spus ___ fac curat în cameră.', opts: ['să', 'că', 'dacă'], a: 'să' },
        { q: 'El a spus ___ ne va ajuta.', opts: ['că', 'să', 'dacă'], a: 'că' },
      ] },
    { id: 'form', type: 'choice', title: 'Форма глагола',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'El mi-a spus să nu ___ acolo.', opts: ['înot', 'înotam', 'am înotat'], a: 'înot' },
        { q: 'Tom mi-a spus să ___ din camera lui.', opts: ['ies', 'ieșeam', 'ieși'], a: 'ies' },
        { q: 'Tom m-a întrebat dacă ___ să merg la Boston cu el.', opts: ['vreau', 'să vreau', 'voi'], a: 'vreau' },
        { q: 'M-a întrebat dacă ___ folosi telefonul, așa că am lăsat-o.', opts: ['poate', 'să poată', 'putea'], a: 'poate' },
        { q: 'Tom mi-a dat numărul său de telefon și mi-a spus să-l ___.', opts: ['sun', 'sunam', 'am sunat'], a: 'sun' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (первая газета)',
      help: 'По тексту урока (umft, U6).',
      items: [
        { q: 'Primul număr al ziarului Temeschwarer Nachrichten a apărut la 18 aprilie 1771. — ___', a: 'adevărat' },
        { q: 'Temeschwarer Nachrichten apărea zilnic. — ___', a: 'fals' },
        { q: 'La început, cititorii de ziare erau foarte puțini. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['El mi-a spus', 'că', 'e ocupat.'], a: 'El mi-a spus că e ocupat.' },
        { words: ['M-a întrebat', 'dacă', 'sunt fericit.'], a: 'M-a întrebat dacă sunt fericit.' },
        { words: ['Doctorul', 'mi-a spus', 'să renunț', 'la fumat.'], a: 'Doctorul mi-a spus să renunț la fumat.' },
      ] },
  ],

  sentences: [
    ['Она сказала, что любит меня.', 'Ea a spus că mă iubea.'],
    ['Том сказал, что всё в порядке.', 'Tom a spus că era bine.'],
    ['Она сказала, что злится.', 'A spus că este furioasă.'],
    ['Он сказал, что был в замешательстве.', 'El a spus că era confuz.'],
    ['Она сказала, что занята.', 'Ea a spus că era ocupată.'],
    ['Том сказал, что я ленивый.', 'Tom a spus că sunt leneș.'],
    ['Она сказала, что здорова.', 'A spus că este sănătoasă.'],
    ['Он спросил меня, счастлива ли я.', 'M-a întrebat dacă sunt fericită.'],
    ['Он спросил, есть ли у меня знакомый в правительстве.', 'M-a întrebat dacă am o cunoștință în guvern.'],
    ['Том спросил меня, боюсь ли я змей.', 'Tom m-a întrebat dacă îmi este frică de șerpi.'],
    ['Том сказал мне пригласить тебя на его вечеринку.', 'Tom mi-a spus să te invit la petrecerea lui.'],
    ['Том — тот, кто сказал мне не уходить.', 'Tom este cel care mi-a spus să nu plec.'],
    ['Не Том сказал мне это сделать.', 'Nu Tom a fost cel care mi-a spus să fac asta.'],
    ['Том сразу ответил.', 'Tom a răspuns imediat.'],
    ['Он ответил мне улыбкой.', 'Mi-a răspuns cu un surâs.'],
    ['Он ответил грубо.', 'El a răspuns nepoliticos.'],
    ['Никто их не спросил.', 'Nimeni nu i-a întrebat.'],
    ['Она объяснила ему проблему.', 'I-a explicat problema.'],
    ['Том ответил не сразу.', 'Tom nu a răspuns imediat.'],
    ['Он сказал, что поможет нам.', 'El a spus că ne va ajuta.'],
  ],
});
