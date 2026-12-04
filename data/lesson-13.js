/* Урок 13 · по учебнику md1 9.1–9.2 «Corpul uman», «La medicul de familie» (местоимения в винительном, mă doare). */
COURSE.lesson({
  id: 'L13',
  num: 13,
  title: 'Винительный падеж местоимений',
  intro: '«Я его вижу» — <i>îl văd</i>; «я её знаю» — <i>o cunosc</i>. Короткие местоимения стоят <b>перед</b> глаголом. Перед именем человека в прямом дополнении ставится <b>pe</b>, и местоимение при этом повторяется: <i>Îl văd <b>pe</b> Dan.</i> Через ту же конструкцию говорят «у меня болит»: <i>mă doare capul</i>. Тема — тело и здоровье.',

  grammar: `
<h3 class="sub">1. Кого? — короткие формы</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>краткая</th><th>полная (с pe)</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>меня</th><td><b>mă</b></td><td>pe mine</td><td>Mă cheamă Tom.</td></tr>
    <tr><th>тебя</th><td><b>te</b></td><td>pe tine</td><td>Te cred.</td></tr>
    <tr><th>его</th><td><b>îl</b></td><td>pe el</td><td>Îl cunosc.</td></tr>
    <tr><th>её</th><td><b>o</b></td><td>pe ea</td><td>O cunosc.</td></tr>
    <tr><th>нас</th><td><b>ne</b></td><td>pe noi</td><td>Ne vizitează.</td></tr>
    <tr><th>вас</th><td><b>vă</b></td><td>pe voi</td><td>Vă aștept.</td></tr>
    <tr><th>их (м.)</th><td><b>îi</b></td><td>pe ei</td><td>Îi văd.</td></tr>
    <tr><th>их (ж.)</th><td><b>le</b></td><td>pe ele</td><td>Le văd.</td></tr>
  </tbody>
</table>
<ul>
  <li>Краткая форма — перед глаголом: <i>Îl văd. Nu o cunosc. Te iubesc.</i></li>
  <li>Полная форма с <b>pe</b> — для выделения, и <b>вместе</b> с краткой: <i>Pe mine mă supără urechea.</i> (меня беспокоит ухо)</li>
  <li>С именами и словами-людьми — <b>pe</b> + повтор местоимения: <i>Îl văd pe Dan. O văd pe Dana. Îl aștept pe Tom.</i> С вещами pe не ставится: <i>Văd o casă.</i></li>
  <li>С вещами тоже по роду: <i>tortul → îl mănânc; cartea → o citesc; cărțile → le citesc</i>.</li>
</ul>

<h3 class="sub">2. В прошедшем времени</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>меня</th><td><b>m-</b>a văzut</td></tr>
    <tr><th>тебя</th><td><b>te-</b>a văzut</td></tr>
    <tr><th>его</th><td><b>l-</b>am văzut</td></tr>
    <tr><th>её</th><td>am văzut<b>-o</b></td></tr>
    <tr><th>нас</th><td><b>ne-</b>a văzut</td></tr>
    <tr><th>вас</th><td><b>v-</b>a văzut</td></tr>
    <tr><th>их (м.)</th><td><b>i-</b>am văzut</td></tr>
    <tr><th>их (ж.)</th><td><b>le-</b>am văzut</td></tr>
  </tbody>
</table>
<p><i>o</i> «её» в прошедшем встаёт <b>после</b> причастия: <i>Am văzut-o. Am găsit-o.</i> Остальные сливаются со вспомогательным спереди: <i>L-am întrebat cum îl cheamă.</i></p>

<h3 class="sub">3. Mă doare — у меня болит</h3>
<p>Глагол <i>a durea</i> согласуется с тем, <b>что</b> болит, а кто страдает — местоимение в винительном:</p>
<table class="rule small conj1">
  <tbody>
    <tr><th>у меня</th><td><b>mă</b> doare capul / <b>mă</b> dor picioarele</td></tr>
    <tr><th>у тебя</th><td>te doare / te dor</td></tr>
    <tr><th>у него</th><td>îl doare / îl dor</td></tr>
    <tr><th>у неё</th><td>o doare / o dor</td></tr>
    <tr><th>у нас</th><td>ne doare / ne dor</td></tr>
    <tr><th>у вас</th><td>vă doare / vă dor</td></tr>
    <tr><th>у них</th><td>îi / le doare, îi / le dor</td></tr>
  </tbody>
</table>
<p>Так же <i>a supăra</i> «беспокоить»: <i>Ce te supără? — Mă supără dinții.</i> Именем: <i>Pe Marius îl doare capul.</i></p>
`,

  words: [
    { group: 'Тело', items: [
      ['un corp – două corpuri', 'тело', 'Alina este o fată tânără, frumoasă și are un corp sănătos.', 'Алина — молодая красивая девушка со здоровым телом.'],
      ['un cap – două capete', 'голова', 'Mă doare capul.', 'У меня болит голова.', 'T2536620'],
      ['un gât – două gâturi', 'шея; горло', 'Te doare gâtul?', 'У тебя болит горло?', 'T13896178'],
      ['o ureche – două urechi', 'ухо', 'Aud cu urechile.', 'Я слышу ушами.', 'T8774120'],
      ['o gură – două guri', 'рот', 'Deschide gura!', 'Открой рот!', 'T2536526'],
      ['un nas – două nasuri', 'нос', 'Suflă-ți nasul.', 'Высморкайся.', 'T11978168'],
      ['o mână – două mâini', 'рука (кисть)', 'El are mâinile fine.', 'У него мягкие руки.', 'T10698617'],
      ['un braț – două brațe', 'рука (от плеча)', 'Te doare brațul?', 'У тебя болит рука?', 'T10733582'],
      ['un deget – două degete', 'палец', 'Mi-am ars degetul.', 'Я обжёг палец.', 'T5180173'],
      ['un umăr – doi umeri', 'плечо', 'Totuși, mă doare umărul.', 'Однако у меня болит плечо.', 'T11497851'],
      ['un spate – două spate', 'спина'],
      ['o inimă – două inimi', 'сердце', 'Mă doare inima.', 'У меня болит сердце.', 'T7992957'],
      ['un stomac – două stomacuri', 'желудок', 'O doare stomacul?', 'У неё болит живот?', 'T13896183'],
      ['un genunchi – doi genunchi', 'колено'],
      ['un picior – două picioare', 'нога', 'Mă doare piciorul.', 'У меня болит нога.', 'T6587345'],
    ]},
    { group: 'Здоровье', items: [
      ['a durea (doare)', 'болеть: mă doare / mă dor', 'Mă dor picioarele.', 'У меня болят ноги.', 'T584798'],
      ['a supăra (supăr)', 'беспокоить; огорчать', 'Te supără ceva? — Da, mă supără dinții.', 'Тебя что-то беспокоит? — Да, зубы.'],
      ['sănătos, sănătoasă', 'здоровый', 'Mereu am fost sănătos.', 'Я всегда был здоров.', 'T12297620'],
      ['bolnav, bolnavă', 'больной', 'Este foarte bolnavă.', 'Она очень больна.', 'T3498167'],
      ['o boală – două boli', 'болезнь', 'Această boală este incurabilă.', 'Эта болезнь неизлечима.', 'T10282202'],
      ['o durere – două dureri', 'боль', 'Aveți dureri?', 'У вас что-то болит?', 'T13741699'],
      ['o febră', 'жар, температура', 'N-ai febră.', 'У тебя нет температуры.', 'T1192842'],
      ['răcit, răcită', 'простуженный', 'Sunt răcit acum.', 'Я сейчас простужен.', 'T8190725'],
      ['a tuși (tușesc)', 'кашлять', 'Tușesc.', 'Я кашляю.', 'T5676870'],
      ['un medicament – două medicamente', 'лекарство', 'Acest medicament te va ajuta.', 'Это лекарство тебе поможет.', 'T5165143'],
      ['o rețetă – două rețete', 'рецепт (врача и кулинарный)', 'Luați medicamentele prescrise în rețetă.', 'Принимайте лекарства, выписанные в рецепте.'],
      ['un doctor – doi doctori', 'врач, доктор', 'Vreau să merg la un doctor.', 'Я хочу сходить к врачу.', 'T6061218'],
      ['un pacient – doi pacienți', 'пациент'],
      ['o policlinică – două policlinici', 'поликлиника'],
      ['o asistentă – două asistente', 'медсестра (asistentă medicală)', 'Discutați cu asistenta medicală.', 'Обратитесь к медсестре.'],
      ['a înghiți (înghit)', 'глотать'],
      ['Însănătoșire grabnică!', 'Скорейшего выздоровления!'],
      ['a respira (respir)', 'дышать', 'Respirați adânc!', 'Дышите глубоко!'],
    ]},
    { group: 'Местоимения и глаголы', items: [
      ['îl, o, îi, le', 'его, её, их (м.), их (ж.)', 'Îl văd pe Dan.', 'Я вижу Дана.', 'T411957'],
      ['pe mine, pe tine…', 'меня, тебя… (полная форма)', 'Pe mine mă cheamă Dan.', 'Меня зовут Дан.', 'T6977867'],
      ['a chema (chem)', 'звать; mă cheamă — меня зовут', 'Mă cheamă Tom.', 'Меня зовут Том.', 'T4961122'],
      ['a examina (examinez)', 'осматривать'],
      ['a trimite (trimit)', 'посылать, направлять', 'Doctorul îl trimite pe Marius la asistenta medicală.', 'Врач направляет Мариуса к медсестре.'],
      ['a zâmbi (zâmbesc)', 'улыбаться'],
      ['obosit, obosită', 'усталый', 'Sunt puțin obosit.', 'Я немного устал.', 'T12047710'],
    ]},
  ],

  texts: [
    { title: 'Corpul uman (Тело человека)', src: ['md1', 'урок 9.1, упр. 1'],
      task: 'Найди местоимения в винительном (o, îi). Кого и что они заменяют?',
      paras: [
        ['Aceasta este Alina. Ea a absolvit Universitatea de Medicină și Farmacie din Chișinău. Acum e medic la spital. Alina este o fată tânără, frumoasă și are un corp sănătos. Capul ei este de formă ovală. Are părul lung și de culoare castanie. Ochii ei sunt albaștri. Gura ei e mică.',
          'Это Алина. Она окончила Университет медицины и фармации в Кишинёве. Сейчас она врач в больнице. Алина — молодая, красивая девушка со здоровым телом. Голова у неё овальной формы. Волосы длинные, каштанового цвета. Глаза голубые. Рот маленький.'],
        ['Ea zâmbește duios pacienților cu dinții ei albi. Mâinile ei sunt fine și calde. Are niște degete subțiri și delicate. Seara, când ajunge acasă de la spital, vine obosită. Pe ea o supără durerea de picioare, dar e fericită că îi ajută pe oameni. Alina are o inimă bună.',
          'Она ласково улыбается пациентам своими белыми зубами. Руки у неё нежные и тёплые. Пальцы тонкие и изящные. Вечером, когда она приходит домой из больницы, она уставшая. Её беспокоит боль в ногах, но она счастлива, что помогает людям. У Алины доброе сердце.'],
      ],
      notes: [
        ['Pe ea o supără', 'её беспокоит (полная + краткая форма)'],
        ['îi ajută pe oameni', 'помогает людям (букв. «их помогает — людей»)'],
        ['a absolvi (absolv)', 'оканчивать (учебное заведение)'],
      ],
    },
  ],

  dialogues: [
    { title: 'Te supără ceva?', src: ['md1', 'урок 9.1, упр. 7'], lines: [
      ['Andrei', 'Salut, George!', 'Привет, Джордж!'],
      ['George', 'Bună, Andrei!', 'Привет, Андрей!'],
      ['Andrei', 'Văd că ești cam trist. Te supără ceva?', 'Вижу, ты грустный. Тебя что-то беспокоит?'],
      ['George', 'Da, mă supără dinții.', 'Да, зубы беспокоят.'],
      ['Andrei', 'Când te supără?', 'Когда беспокоят?'],
      ['George', 'Atunci când beau apă rece.', 'Когда пью холодную воду.'],
    ]},
    { title: 'La medicul de familie', src: ['md1', 'урок 9.2, упр. 1'], lines: [
      ['Marius', 'Bună ziua, domnule doctor!', 'Добрый день, доктор!'],
      ['Medicul', 'Bună ziua, luați loc pe acest scaun. Ce vă supără?', 'Добрый день, садитесь на этот стул. Что вас беспокоит?'],
      ['Marius', 'Mă doare capul, nu pot nici înghiți nimic. Mă dor și mâinile, și picioarele. Cred că am și puțină temperatură.', 'Болит голова, не могу ничего глотать. Болят и руки, и ноги. Думаю, у меня небольшая температура.'],
      ['Medicul', 'Deschideți gura! Da, amigdalele sunt umflate. Tușiți?', 'Откройте рот! Да, миндалины опухли. Кашляете?'],
      ['Marius', 'Nu prea mult.', 'Не очень.'],
      ['Medicul', 'Dezbrăcați cămașa! Respirați adânc! Încă o dată! Nu e nimic grav!', 'Снимите рубашку! Дышите глубоко! Ещё раз! Ничего серьёзного!'],
      ['Marius', 'Ce am, domnule doctor?', 'Что у меня, доктор?'],
      ['Medicul', 'E o viroză respiratorie. Stați în casă câteva zile. Luați medicamentele prescrise în rețetă. Mă vizitați din nou peste o săptămână.', 'Это ОРВИ. Посидите дома несколько дней. Принимайте лекарства по рецепту. Придёте ко мне снова через неделю.'],
      ['Marius', 'Domnule doctor, pot lua certificatul medical acum sau la următoarea vizită?', 'Доктор, могу я взять справку сейчас или в следующий раз?'],
      ['Medicul', 'Discutați cu asistenta medicală.', 'Обратитесь к медсестре.'],
      ['Marius', 'Mulțumesc mult, domnule doctor!', 'Большое спасибо, доктор!'],
      ['Medicul', 'Cu plăcere! Însănătoșire grabnică. La revedere!', 'Пожалуйста! Скорейшего выздоровления. До свидания!'],
    ]},
  ],

  sets: [
    { id: 'supara', type: 'choice', opts: ['mă', 'te', 'îl', 'o', 'ne', 'vă', 'îi', 'le'], title: 'Pe mine mă supără…',
      help: 'Из учебника (md1, урок 9.1, упр. 8): «Pe mine mă supără urechea.»',
      items: [
        { q: 'Pe mine ___ supără ochii.', a: 'mă' },
        { q: 'Pe tine ___ supără gâtul.', a: 'te' },
        { q: 'Pe el ___ supără capul.', a: 'îl' },
        { q: 'Pe ea ___ supără urechea dreaptă.', a: 'o' },
        { q: 'Pe noi ___ supără dinții.', a: 'ne' },
        { q: 'Pe voi ___ supără genunchii.', a: 'vă' },
        { q: 'Pe ei ___ supără stomacul.', a: 'îi' },
        { q: 'Pe ele ___ supără picioarele.', a: 'le' },
      ] },
    { id: 'doare', type: 'choice', title: 'doare или dor?',
      help: 'Из учебника (md1, урок 9.1, упр. 10) и Tatoeba. Глагол — по тому, что болит.',
      items: [
        { q: 'Pe Andrei îl ___ picioarele, el a mers foarte mult.', opts: ['dor', 'doare'], a: 'dor' },
        { q: 'Pe mine mă ___ stomacul, nu am mâncat azi nimic.', opts: ['doare', 'dor'], a: 'doare' },
        { q: 'Pe voi vă ___ urechile, ați stat mult timp în vânt.', opts: ['dor', 'doare'], a: 'dor' },
        { q: 'Azi pe Ilinca o ___ capul, ea a stat mult timp la soare.', opts: ['doare', 'dor'], a: 'doare' },
        { q: 'Pe tine te ___ mâinile, deoarece ai făcut multe exerciții fizice.', opts: ['dor', 'doare'], a: 'dor' },
        { q: 'Te ___ des capul?', opts: ['doare', 'dor'], a: 'doare' },
      ] },
    { id: 'pron', type: 'choice', opts: ['îl', 'o', 'îi', 'le'], title: 'Его, её, их',
      help: 'Замени слово местоимением. Предложения — Tatoeba и учебник.',
      items: [
        { q: '___ văd pe Dan.', a: 'Îl' },
        { q: '___ văd pe Dana.', a: 'O' },
        { q: '___ aștept pe Tom.', a: 'Îl' },
        { q: 'Alina e fericită că ___ ajută pe oameni.', a: 'îi' },
        { q: 'Seara, pe Alina ___ supără durerea de picioare.', a: 'o' },
        { q: 'Medicul de familie ___ examinează atent pe Marius.', a: 'îl' },
        { q: 'Cărțile? ___ citesc seara.', a: 'Le' },
      ] },
    { id: 'pc', type: 'choice', title: 'В прошедшем: l-am, am…-o, i-am',
      help: 'Местоимение + perfect compus. Предложения — Tatoeba.',
      items: [
        { q: '___ întrebat cum îl cheamă. (его)', opts: ['L-am', 'Îl am', 'Am îl'], a: 'L-am' },
        { q: '___ (её нашёл)', opts: ['Am găsit-o.', 'O am găsit.', 'L-am găsit-o.'], a: 'Am găsit-o.' },
        { q: 'Ea ___ auzit cântând. (его)', opts: ['l-a', 'îl a', 'a-l'], a: 'l-a' },
        { q: '___ vizitat de câteva ori. (его, я)', opts: ['L-am', 'Le-am', 'L-a'], a: 'L-am' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (у врача)',
      help: 'Утверждения из учебника (md1, урок 9.2, упр. 2).',
      items: [
        { q: 'Marius este sănătos și pleacă la serviciu. — ___', a: 'fals' },
        { q: 'Pe Marius îl dor dinții. — ___', a: 'fals' },
        { q: 'Marius are amigdalele umflate și tușește puțin. — ___', a: 'adevărat' },
        { q: 'Medicul de familie îl examinează atent pe Marius. — ___', a: 'adevărat' },
        { q: 'Marius are o viroză respiratorie. — ___', a: 'adevărat' },
      ] },
    { id: 'tf2', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (Алина)',
      help: 'Утверждения из учебника (md1, урок 9.1, упр. 2).',
      items: [
        { q: 'Alina are un corp sănătos. — ___', a: 'adevărat' },
        { q: 'Alina are părul de culoare neagră. — ___', a: 'fals' },
        { q: 'Ochii Alinei sunt albaștri. — ___', a: 'adevărat' },
        { q: 'Alina are o gură mare. — ___', a: 'fals' },
        { q: 'Alina e fericită că îi ajută pe oameni. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Из учебника (md1, урок 9) и Tatoeba.',
      items: [
        { words: ['Îl', 'văd', 'pe', 'Tom', 'în fiecare zi.'], a: 'Îl văd pe Tom în fiecare zi.' },
        { words: ['Pe', 'mine', 'mă', 'cheamă', 'Dan.'], a: 'Pe mine mă cheamă Dan.' },
        { words: ['Te', 'doare', 'capul?'], a: 'Te doare capul?' },
        { words: ['Vreau', 'să', 'merg', 'la', 'un doctor.'], a: 'Vreau să merg la un doctor.' },
        { words: ['De ce', 'nu', 'mă', 'iubești?'], a: 'De ce nu mă iubești?' },
      ] },
  ],

  sentences: [
    ['У меня болит голова.', 'Mă doare capul.'],
    ['У тебя болит голова?', 'Te doare capul?'],
    ['У меня болит нога.', 'Mă doare piciorul.'],
    ['У меня болят ноги.', 'Mă dor picioarele.'],
    ['У тебя болит горло?', 'Te doare gâtul?'],
    ['У него болит живот?', 'Îl doare stomacul?'],
    ['Как сильно болит?', 'Cât de tare te doare?'],
    ['Я простудился.', 'Am răcit.'],
    ['Я кашляю.', 'Tușesc.'],
    ['У тебя нет температуры.', 'N-ai febră.'],
    ['Она очень больна.', 'Este foarte bolnavă.'],
    ['Я хочу сходить к врачу.', 'Vreau să merg la un doctor.'],
    ['Это лекарство тебе поможет.', 'Acest medicament te va ajuta.'],
    ['Я его знаю.', 'Îl cunosc.'],
    ['Я её знаю.', 'O cunosc.'],
    ['Я вижу Дана.', 'Îl văd pe Dan.'],
    ['Я жду Тома.', 'Îl aștept pe Tom.'],
    ['Меня зовут Том.', 'Mă cheamă Tom.'],
    ['Почему ты меня любишь?', 'De ce mă iubești?'],
    ['Мы на тебя рассчитываем.', 'Ne bazăm pe tine.'],
    ['Я её нашёл.', 'Am găsit-o.'],
  ],
});
