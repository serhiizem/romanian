/* Урок 23 · по учебнику ov2 U5 «Planuri de vacanță» (сочетания местоимений датив + аккузатив: mi-l, ți-o, i le-am dat). */
COURSE.lesson({
  id: 'L23',
  num: 23,
  title: 'Сочетания местоимений: mi-l, ți-o',
  intro: '«Он мне его показал» — <i>Mi l-a arătat.</i> «Дай мне её!» — <i>Dă-mi-o!</i> Когда в одной фразе два коротких местоимения (кому + что), они стоят рядом в строгом порядке: сначала дательный, потом винительный, и меняют форму. Тема — планы на отпуск: кемпинг, пансион, походы.',

  grammar: `
<h3 class="sub">1. Порядок: КОМУ + ЧТО</h3>
<p>Дательный (<i>îmi, îți, îi…</i>) идёт первым и превращается в <i>mi, ți, i, ni, vi, li</i>; винительный (<i>îl, o, îi, le</i>) — вторым:</p>
<table class="rule small conj1">
  <thead><tr><th>кому</th><th>его (м.)</th><th>её</th><th>их (м.)</th><th>их (ж.)</th></tr></thead>
  <tbody>
    <tr><th>мне</th><td><b>mi-l</b></td><td><b>mi-o</b></td><td>mi-i</td><td>mi le</td></tr>
    <tr><th>тебе</th><td>ți-l</td><td>ți-o</td><td>ți-i</td><td>ți le</td></tr>
    <tr><th>ему / ей</th><td>i-l</td><td>i-o</td><td>i-i</td><td>i le</td></tr>
    <tr><th>нам</th><td>ni-l</td><td>ne-o</td><td>ni-i</td><td>ni le</td></tr>
    <tr><th>вам</th><td>vi-l</td><td>v-o</td><td>vi-i</td><td>vi le</td></tr>
    <tr><th>им</th><td>li-l</td><td>le-o</td><td>li-i</td><td>li le</td></tr>
  </tbody>
</table>
<p>Пример: <i>Îmi dai pixul roșu? — Da, <b>ți-l</b> dau.</i> <i>Îmi spui povestea? — Da, <b>ți-o</b> spun.</i> <i>Ți-l voi împrumuta.</i></p>

<h3 class="sub">2. В прошедшем времени</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>его / их</th><td><b>mi l-a</b> dat, <b>i l-am</b> dat, <b>mi le-ai</b> trimis</td></tr>
    <tr><th>её</th><td><b>mi-a</b> dat<b>-o</b>, <b>i-am</b> dat<b>-o</b></td></tr>
  </tbody>
</table>
<p>Как в уроке 13: <i>o</i> «её» уходит в конец, после причастия: <i>Ți-a dat cartea? — Da, <b>mi-a dat-o</b>.</i> <i>Ți-a dat dicționarul? — Da, <b>mi l-a dat</b>.</i></p>

<h3 class="sub">3. В повелительном</h3>
<ul>
  <li>Утвердительное: всё после глагола через дефисы: <i><b>Dă-mi-o!</b> Spune-i-o lui! Povestește-mi-l!</i></li>
  <li>Отрицательное: всё перед глаголом: <i>Nu-ți cumpăr rochia? — Nu, <b>nu mi-o</b> cumpăra!</i></li>
</ul>

<h3 class="sub">4. Полные формы</h3>
<p>Для выделения добавляют полную форму: <i>(Mie) mi-ai adus cartea? — Da, <b>ție</b> ți-am adus-o.</i> <i>Lasă-mi-o <b>mie</b>.</i></p>
`,

  words: [
    { group: 'Отпуск', items: [
      ['un cort – două corturi', 'палатка'],
      ['o pensiune – două pensiuni', 'пансион, гостевой дом', 'Această pensiune are mâncare vegetariană?', 'В этом пансионе есть вегетарианская еда?', 'T14094980'],
      ['o cabană – două cabane', 'домик, турбаза', 'Ziri a intrat în cabana de lemn.', 'Зири вошёл в деревянный домик.', 'T12318920'],
      ['o tabără – două tabere', 'лагерь; foc de tabără — костёр'],
      ['o drumeție – două drumeții', 'поход, пешая прогулка', 'Ea vrea să facă o drumeție după.', 'Она хочет потом пойти в поход.', 'T13748633'],
      ['o excursie – două excursii', 'экскурсия, поездка', 'Mergem în excursie cu mașina mea.', 'Поедем кататься на моей машине.', 'T1279091'],
      ['un râu – două râuri', 'река', 'E un râu pe lângă casă.', 'Рядом с домом река.', 'T1136453'],
      ['un lac – două lacuri', 'озеро', 'Înoți în lac?', 'Ты плаваешь в озере?', 'T12125794'],
      ['o pădure – două păduri', 'лес', 'Trăiește singur în pădure.', 'Он живёт один в лесу.', 'T11484628'],
      ['o peșteră – două peșteri', 'пещера', 'Tom a explorat peștera subacvatică.', 'Том исследовал подводную пещеру.', 'T6732345'],
      ['o cascadă – două cascade', 'водопад'],
      ['o hartă – două hărți', 'карта', 'Harta este pe perete.', 'Карта на стене.', 'T9735768'],
      ['un traseu – două trasee', 'маршрут', 'Care este lungimea acelui traseu montan?', 'Какова длина этого горного маршрута?', 'T5055797'],
      ['o cazare', 'размещение, проживание', 'Oferiți cazare?', 'Вы предоставляете жильё?', 'T6639826'],
      ['a campa (campez)', 'жить в палатке, в кемпинге'],
      ['a face autostopul', 'ехать автостопом'],
      ['a se caza (mă cazez)', 'заселяться'],
      ['a se plictisi (mă plictisesc)', 'скучать', 'Mă plictisesc.', 'Мне скучно.', 'T863644'],
      ['a se distra (mă distrez)', 'развлекаться'],
      ['o amintire – două amintiri', 'воспоминание'],
      ['de neuitat', 'незабываемый'],
      ['un telescaun – două telescaune', 'кресельный подъёмник'],
    ]},
    { group: 'Дать, показать, одолжить', items: [
      ['a împrumuta (împrumut)', 'одалживать', 'Te rog, împrumută-mi mașina ta.', 'Пожалуйста, одолжи мне свою машину.', 'T6544790'],
      ['a explica (explic)', 'объяснять', 'Ei explică.', 'Они объясняют.', 'T13697966'],
      ['a asigura (asigur)', 'обеспечивать; страховать'],
      ['a înapoia (înapoiez)', 'возвращать (вещь)'],
      ['a indica (indic)', 'указывать'],
      ['a trimite (trimit)', 'посылать', 'Reciteam scrisorile pe care mi le-ai trimis.', 'Я перечитывал письма, которые ты мне прислал.', 'T2568443'],
      ['a arăta (arăt)', 'показывать', 'Mi l-a arătat.', 'Она мне его показала.', 'T2977810'],
      ['mi-l, mi-o', 'мне его, мне её', 'Doar dă-mi-o.', 'Просто дай её мне.', 'T6732218'],
      ['ți-l, ți-o', 'тебе его, тебе её', 'Ți-l voi împrumuta.', 'Я тебе его одолжу.', 'T6545860'],
      ['i-l, i-o', 'ему/ей его, её', 'Poți să i-o dai?', 'Можешь дать это ей?', 'T13701881'],
      ['mi l-a, mi-a … -o', 'мне его / её (в прошедшем)', 'Mi-a arătat-o.', 'Она мне её показала.', 'T2977808'],
    ]},
    { group: 'Ещё', items: [
      ['un peron – două peroane', 'перрон'],
      ['o gară – două gări', 'вокзал, станция'],
      ['un covrig – doi covrigi', 'бублик, крендель'],
      ['proaspăt, proaspătă', 'свежий'],
      ['a însoți (însoțesc)', 'сопровождать'],
      ['a se întoarce (mă întorc)', 'возвращаться'],
      ['un rucsac – două rucsacuri', 'рюкзак'],
      ['o rulotă – două rulote', 'автодом, прицеп'],
    ]},
  ],

  texts: [
    { title: 'La camping (В кемпинге)', src: ['ov2', 'U5, упр. 2'],
      task: 'Найди сочетания местоимений (mi-a dat-o, le-am povestit). Какой транспорт сменили друзья по дороге?',
      paras: [
        ['Marius este prietenul meu cel mai bun, un tânăr pasionat de călătorii și de găsirea unor destinații de vacanță autentice. Ieri, mi-a arătat o fotografie cu Cetatea Sarmisegetusa unde dorea să ajungă în următoarea lui expediție. Din acel moment, am știut că voi merge cu el și i-am spus intenția mea.',
          'Мариус — мой лучший друг, молодой человек, увлечённый путешествиями и поиском настоящих мест для отпуска. Вчера он показал мне фотографию крепости Сармизегетуза, куда хотел попасть в следующей экспедиции. С этого момента я знал, что поеду с ним, и сказал ему о своём намерении.'],
        ['În următorul weekend, a început aventura noastră. Ne-am urcat în trenul de Hunedoara și am călătorit toată noaptea. Am ajuns dis-de-dimineață într-o gară mică și cochetă; ne-am luat toate bagajele și am coborât. Pe peron, mirosea a covrigi calzi și a cafea proaspăt râșnită.',
          'В следующие выходные началось наше приключение. Мы сели в поезд на Хунедоару и ехали всю ночь. Рано утром прибыли на маленькую уютную станцию; взяли весь багаж и вышли. На перроне пахло горячими бубликами и свежемолотым кофе.'],
        ['Pentru a ajunge la Sarmizegetusa, din Costești am făcut autostopul. Norocul nostru a fost că șoferul care a oprit, mergea până în satul din vecinătatea cetății. Ne-a întrebat curios unde dorim să mergem și când a aflat de Sarmizegetusa, ne-a oferit o hartă a locului. Marius a luat harta, a studiat-o câteva clipe, apoi mi-a dat-o s-o pun în rucsac.',
          'Чтобы добраться до Сармизегетузы, из Костешть мы поехали автостопом. Нам повезло: водитель, который остановился, ехал до деревни рядом с крепостью. Он с любопытством спросил, куда мы хотим, и, узнав о Сармизегетузе, дал нам карту местности. Мариус взял карту, изучил её пару мгновений, а потом отдал мне, чтобы я положил её в рюкзак.'],
        ['Înainte de a ne culca, am scos harta și am consultat-o pentru a stabili traseul de mâine. Le-am povestit vecinilor de cort ce dorim să vizităm și ei ne-au spus că vor să ne însoțească în drumeție.',
          'Перед сном мы достали карту и сверились с ней, чтобы наметить завтрашний маршрут. Мы рассказали соседям по палаткам, что хотим посетить, и они сказали, что хотят пойти с нами в поход.'],
        ['Seara ne-am întors obosiți de la cetate și am făcut un foc de tabără, în jurul căruia s-au adunat multi turiști. Am cântat, am dansat și ne-am simțit minunat. A doua zi am strâns cortul și am pornit spre casă. A fost o excursie de neuitat.',
          'Вечером мы вернулись из крепости уставшие и развели костёр, вокруг которого собралось много туристов. Мы пели, танцевали, и нам было чудесно. На следующий день мы свернули палатку и отправились домой. Это была незабываемая поездка.'],
      ],
      notes: [
        ['dis-de-dimineață', 'рано утром, спозаранку'],
        ['a mirosi a', 'пахнуть чем-либо'],
        ['proaspăt râșnită', 'свежемолотый'],
      ],
    },
    { title: 'Vila Roca (Вилла «Рока»)', src: ['ov2', 'U5, упр. 7'],
      task: 'Найди повелительное (Vino! Bucură-te! Ia-ți!). Кому подходит эта вилла?',
      paras: [
        ['Vrei să te simți ca acasă, departe de casă? Vino la Vila Roca din Valea Drăganului să descoperi locuri noi, posibilități de distracție nenumărate!',
          'Хочешь чувствовать себя как дома вдали от дома? Приезжай на виллу «Рока» в долине Дрэганулуй открывать новые места и бесчисленные развлечения!'],
        ['Ia-ți partenerul de viață, familia, prietenii, colegii de birou și vino într-un loc unde te simți acasă, departe de casă! Rezervă din timp dacă vrei să sărbătorești un eveniment special la noi! Nu fi îngrijorat de pregătiri! Noi ne ocupăm de întreaga organizare.',
          'Бери спутника жизни, семью, друзей, коллег и приезжай туда, где чувствуешь себя как дома вдали от дома! Бронируй заранее, если хочешь отпраздновать у нас особое событие! Не беспокойся о подготовке! Мы берём на себя всю организацию.'],
      ],
      notes: [
        ['a se ocupa de', 'заниматься чем-либо'],
        ['îngrijorat', 'обеспокоенный'],
      ],
    },
  ],

  dialogues: [
    { title: 'Ți l-am dat', src: ['ov2', 'U5, упр. 11–13 (модели)'], lines: [
      ['A', 'Îmi dai pixul roșu?', 'Дашь мне красную ручку?'],
      ['B', 'Da, ți-l dau.', 'Да, дам (её тебе).'],
      ['A', 'Îmi spui povestea?', 'Расскажешь мне историю?'],
      ['B', 'Da, ți-o spun!', 'Да, расскажу!'],
      ['A', 'Ți-a dat cartea?', 'Он дал тебе книгу?'],
      ['B', 'Da, mi-a dat-o.', 'Да, дал (мне её).'],
      ['A', 'Ți-a dat dicționarul?', 'Он дал тебе словарь?'],
      ['B', 'Da, mi l-a dat.', 'Да, дал (мне его).'],
      ['A', 'Îți povestesc filmul?', 'Рассказать тебе фильм?'],
      ['B', 'Da, povestește-mi-l!', 'Да, расскажи!'],
      ['A', 'Nu-ți cumpăr rochia?', 'Не покупать тебе платье?'],
      ['B', 'Nu, nu mi-o cumpăra!', 'Нет, не покупай!'],
    ]},
  ],

  sets: [
    { id: 'pres', type: 'choice', opts: ['mi le', 'ți le', 'i-o', 'ni-l', 'vi le', 'li-l'], title: 'Кому + что (настоящее)',
      help: 'Из учебника (ov2, U5, упр. 10): «Eu nu am cărțile, dar mi le cumpără mama mâine.»',
      items: [
        { q: 'Eu nu am cărțile, dar ___ cumpără mama mâine.', a: 'mi le' },
        { q: 'Tu nu ai pixuri, dar Mihai ___ împrumută.', a: 'ți le' },
        { q: 'George nu înțelege lecția, dar Alina ___ explică.', a: 'i-o' },
        { q: 'Noi nu știm adresa, dar ___ trimite Carmen prin sms.', opts: ['ne-o', 'ni-l', 'ni le'], a: 'ne-o' },
        { q: 'Voi nu aveți dicționare, dar ___ împrumutăm noi.', a: 'vi le' },
      ] },
    { id: 'past', type: 'choice', title: 'В прошедшем',
      help: 'Из учебника (ov2, U5, упр. 11) и Tatoeba.',
      items: [
        { q: 'Mie mi-ai adus cartea? — Da, ție ___.', opts: ['ți-am adus-o', 'ți l-am adus', 'ți-o am adus'], a: 'ți-am adus-o' },
        { q: 'Lui i-ai dat coletul? — Da, ___.', opts: ['i l-am dat', 'i-am dat-o', 'l-am dat-i'], a: 'i l-am dat' },
        { q: 'Mariei i-ai cumpărat cortul? — Da, ___.', opts: ['i l-am cumpărat', 'i-am cumpărat-o', 'i le-am cumpărat'], a: 'i l-am cumpărat' },
        { q: 'Lor le-ai citit povestea? — Da, ___.', opts: ['le-am citit-o', 'li l-am citit', 'le-o am citit'], a: 'le-am citit-o' },
        { q: 'Linkul pe care ___ trimis nu funcționează.', opts: ['mi l-ai', 'mi-ai l', 'mi-l ai'], a: 'mi l-ai' },
        { q: 'Clarissa poartă haina pe care ___.', opts: ['i-am dat-o', 'i l-am dat', 'i-o am dat'], a: 'i-am dat-o' },
        { q: 'Reciteam scrisorile pe care ___ trimis.', opts: ['mi le-ai', 'mi-ai le', 'mi-le ai'], a: 'mi le-ai' },
      ] },
    { id: 'imp', type: 'choice', title: 'Dă-mi-o! / Nu mi-o da!',
      help: 'Из учебника (ov2, U5) и Tatoeba.',
      items: [
        { q: 'Doar ___. (дай её мне)', opts: ['dă-mi-o', 'mi-o dă', 'dă-o-mi'], a: 'dă-mi-o' },
        { q: '___ lui, nu mie! (скажи это ему)', opts: ['Spune-i-o', 'I-o spune', 'Spune-o-i'], a: 'Spune-i-o' },
        { q: '___ mie. (оставь это мне)', opts: ['Lasă-mi-o', 'Mi-o lasă', 'Lasă-o-mi'], a: 'Lasă-mi-o' },
        { q: 'Îți povestesc filmul? — Da, ___!', opts: ['povestește-mi-l', 'mi-l povestește', 'povestește-l-mi'], a: 'povestește-mi-l' },
        { q: 'Nu-ți cumpăr rochia? — Nu, ___ cumpăra!', opts: ['nu mi-o', 'nu-o mi', 'mi-o nu'], a: 'nu mi-o' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (кемпинг)',
      help: 'Утверждения из учебника (ov2, U5, упр. 3).',
      items: [
        { q: 'Prietenii au ajuns la Hunedoara foarte de dimineață. — ___', a: 'adevărat' },
        { q: 'În gară, tinerii au băut cafea și au mâncat covrigi. — ___', a: 'adevărat' },
        { q: 'Tinerii nu au călătorit cu autobuzul. — ___', a: 'fals' },
        { q: 'La Sarmizegetusa, tinerii au ajuns cu o mașină de ocazie. — ___', a: 'adevărat' },
        { q: 'Tinerii au stat la cort în camping. — ___', a: 'adevărat' },
        { q: 'Drumul spre cetate a fost prin pădure. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Ți-l', 'voi', 'împrumuta.'], a: 'Ți-l voi împrumuta.' },
        { words: ['Poți', 'să', 'mi-o', 'arăți', 'mâine?'], a: 'Poți să mi-o arăți mâine?' },
        { words: ['Mi l-a', 'spus', 'la telefon.'], a: 'Mi l-a spus la telefon.' },
        { words: ['I-ai', 'arătat-o', 'deja', 'lui Tom?'], a: 'I-ai arătat-o deja lui Tom?' },
      ] },
  ],

  sentences: [
    ['Просто дай её мне.', 'Doar dă-mi-o.'],
    ['Давай я тебе её покажу.', 'Să ți-o arăt.'],
    ['Оставь это мне.', 'Lasă-mi-o mie.'],
    ['Можешь дать это ей?', 'Poți să i-o dai?'],
    ['Я тебе его одолжу.', 'Ți-l voi împrumuta.'],
    ['Можешь показать мне её завтра?', 'Poți să mi-o arăți mâine?'],
    ['Скажи это ему, а не мне!', 'Spune-i-o lui, nu mie!'],
    ['Она мне его показала.', 'Mi l-a arătat.'],
    ['Она мне её показала.', 'Mi-a arătat-o.'],
    ['Он сказал мне это по телефону.', 'Mi l-a spus la telefon.'],
    ['Он ей сказал.', 'I-a spus-o.'],
    ['Ты уже показал это Тому?', 'I-ai arătat-o deja lui Tom?'],
    ['Он познакомил меня со своей дочерью.', 'Mi-a prezentat-o pe fiica sa.'],
    ['Ссылка, которую ты мне прислал, не работает.', 'Linkul pe care mi l-ai trimis nu funcționează.'],
    ['Сделай много фото и пришли их мне!', 'Să faci multe poze și să mi le trimiți!'],
    ['Пожалуйста, одолжи мне свою машину.', 'Te rog, împrumută-mi mașina ta.'],
    ['Вы предоставляете жильё?', 'Oferiți cazare?'],
    ['Есть поблизости молодёжный хостел?', 'Există vreo pensiune pentru tineri prin apropiere?'],
    ['У меня есть карта.', 'Am o hartă.'],
    ['Мне скучно.', 'Mă plictisesc.'],
    ['Ты плаваешь в озере?', 'Înoți în lac?'],
  ],
});
