/* Урок 24 · по учебнику ov2 U1 «România, o țară minunată» (генитивный артикль: продвинутое употребление; cel / cea / cei / cele). */
COURSE.lesson({
  id: 'L24',
  num: 24,
  title: 'Генитивный артикль и cel / cea',
  intro: 'В уроке 15 были <i>al, a, ai, ale</i> в простых случаях. Теперь — уровень B1: «мой — твой» без повторения существительного (<i>Mașina mea e roșie, a Mariei e albă</i>), <i>al</i> после <i>acesta</i>, и маленькое слово <i>cel / cea</i>, которое делает «тот, который»: <i>cea din mijloc</i>, <i>fiul cel mare</i>, <i>Ștefan cel Mare</i>. Тема — география Румынии.',

  grammar: `
<h3 class="sub">1. Когда нужен al / a / ai / ale</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>после a fi</th><td>Mașina este <b>a</b> Mariei. Asta este <b>a</b> mea.</td></tr>
    <tr><th>после неопр. артикля</th><td>un prieten <b>al</b> Ioanei, niște prieteni <b>ai</b> lui Mihai</td></tr>
    <tr><th>после acesta, прилагательного</th><td>Câinele acesta <b>al</b> Ancăi… Rochia albă <b>a</b> lui Carmen…</td></tr>
    <tr><th>вместо повторения</th><td>Mașina mea este roșie, <b>a</b> Mariei este albă.</td></tr>
    <tr><th>при перечислении</th><td>camerele căminului FN1 și <b>ale</b> căminului FN2</td></tr>
  </tbody>
</table>
<p>Форма зависит от того, <b>что</b> принадлежит (не от владельца): <i>fluviul cel mai lung <b>al</b> Germaniei</i>, <i>cele mai mari câmpii <b>ale</b> României</i>.</p>
<p class="cmp">«Мой, твой» без существительного: <i>al meu, a mea, ai mei, ale mele</i>: <i>Nu este al meu. Scriu cu a ta.</i> С предлогом: <i>Nu am băut cafeaua ta, ci pe a Georgetei.</i></p>

<h3 class="sub">2. cel, cea, cei, cele — «тот (который)»</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>м. ед.</th><td><b>cel</b> polițist (фильм), fiul cel mare</td></tr>
    <tr><th>ж. ед.</th><td><b>cea</b> din mijloc, fata cea deșteaptă</td></tr>
    <tr><th>м. мн.</th><td><b>cei</b> mici, cei de vârsta mea</td></tr>
    <tr><th>ж./ср. мн.</th><td><b>cele</b> din Muntenia, cele două câmpii</td></tr>
  </tbody>
</table>
<ul>
  <li>Заменяет существительное: <i>Am văzut două filme. <b>Cel</b> polițist mi-a plăcut.</i></li>
  <li>С числительным: <i><b>cei</b> doi munți, <b>cele</b> trei mașini</i>.</li>
  <li>В прозвищах: <i>Ștefan <b>cel</b> Mare, Mircea <b>cel</b> Bătrân, Radu <b>cel</b> Frumos</i>.</li>
  <li>Выражения: <i>în cele din urmă</i> — в конце концов.</li>
</ul>

<h3 class="sub">3. Превосходная степень</h3>
<p><i>cel / cea / cei / cele + mai + прилагательное</i> (урок 16). Два порядка:</p>
<ul>
  <li><i><b>cel mai înalt</b> munte</i> — артикль не нужен у существительного;</li>
  <li><i>munte<b>le</b> <b>cel mai înalt</b></i> — существительное с артиклем, затем <i>cel</i>.</li>
</ul>
<p>«Из, среди»: <i><b>din</b> lume, <b>din</b> clasă, <b>dintre</b> colegi</i>, или генитив: <i>al Germaniei</i>. Наречие: <i>Maria scrie <b>cel mai frumos</b> dintre colegi</i> (не меняется).</p>
`,

  words: [
    { group: 'География', items: [
      ['un munte – doi munți', 'гора', 'Care munte este cel mai înalt din lume?', 'Какая гора самая высокая в мире?', 'T13907833'],
      ['un deal – două dealuri', 'холм', 'Casa mea este sus pe un deal.', 'Мой дом стоит на холме.', 'T1346226'],
      ['o câmpie – două câmpii', 'равнина', 'Această câmpie este plină de lalele, maci și trandafiri.', 'Эта равнина полна тюльпанов, маков и роз.', 'T11844940'],
      ['o vale – două văi', 'долина', 'Un râu curge prin vale.', 'По долине течёт река.', 'T5120511'],
      ['un podiș – două podișuri', 'плато'],
      ['un fluviu – două fluvii', 'большая река (впадающая в море)', 'Care este fluviul cel mai lung al Germaniei?', 'Какая самая длинная река Германии?', 'T13907868'],
      ['un vârf – două vârfuri', 'вершина, пик'],
      ['o graniță – două granițe', 'граница', 'Până mâine vom trece granița.', 'К завтрашнему дню мы пересечём границу.', 'T12337072'],
      ['o frontieră – două frontiere', 'граница (офиц.)'],
      ['un județ – două județe', 'жудец (уезд, область)'],
      ['un sat – două sate', 'деревня, село', 'E un sat.', 'Это деревня.', 'T6061186'],
      ['o comună – două comune', 'коммуна (сельский округ)'],
      ['o climă', 'климат', 'Cum este clima în țara ta?', 'Какой климат в твоей стране?', 'T7361655'],
      ['o populație – două populații', 'население', 'Care este populația acestui oraș?', 'Каково население этого города?', 'T862364'],
      ['un locuitor – doi locuitori', 'житель', 'Linz are peste două sute de mii de locuitori.', 'В Линце более двухсот тысяч жителей.', 'T13828075'],
      ['un vecin – doi vecini', 'сосед', 'Tom este vecinul nostru.', 'Том — наш сосед.', 'T9611724'],
      ['o resursă – două resurse', 'ресурс', 'China este bogată în resurse naturale.', 'Китай богат природными ресурсами.', 'T10099206'],
      ['o specie – două specii', 'вид (биол.)', 'Există mai multe specii ale acestora.', 'Их насчитывается несколько видов.', 'T12532098'],
      ['un urs – doi urși', 'медведь', 'Ursul este mare.', 'Медведь большой.', 'T8843858'],
      ['un stejar – doi stejari', 'дуб', 'Masa este făcută din stejar.', 'Стол сделан из дуба.', 'T8961082'],
      ['un brad – doi brazi', 'ель, пихта'],
      ['aur', 'золото', 'Eu am câștigat medalia de aur.', 'Я выиграл золотую медаль.', 'T5026427'],
      ['sare', 'соль', 'Piper sau sare?', 'Перец или соль?', 'T11650071'],
      ['o livadă – două livezi', 'фруктовый сад'],
      ['un anotimp – două anotimpuri', 'время года'],
    ]},
    { group: 'Глаголы и прилагательные', items: [
      ['a se învecina (se învecinează)', 'граничить'],
      ['a se situa (se situează)', 'располагаться'],
      ['a străbate (străbat)', 'пересекать, проходить через'],
      ['a se vărsa (se varsă)', 'впадать (о реке)'],
      ['a îndrăzni (îndrăznesc)', 'осмеливаться'],
      ['a cultiva (cultiv)', 'выращивать'],
      ['a beneficia (beneficiez)', 'пользоваться (благами)'],
      ['înalt, înaltă', 'высокий', 'Tom este cel mai înalt din familia sa.', 'Том самый высокий в семье.', 'T11622690'],
      ['adânc, adâncă', 'глубокий', 'Care este marea cea mai adâncă din lume?', 'Какое море самое глубокое в мире?', 'T13907843'],
      ['întins, întinsă', 'обширный'],
      ['variat, variată', 'разнообразный'],
      ['uimitor, uimitoare', 'удивительный'],
      ['rar, rară', 'редкий'],
    ]},
    { group: 'Чей?', items: [
      ['al cui, a cui, ai cui, ale cui', 'чей, чья, чьи', 'Al cui este acest portofel?', 'Чей это кошелёк?', 'T11766720'],
      ['al meu, a mea', 'мой, моя (без сущ.)', 'Asta este a mea.', 'Это моя.', 'T9040660'],
      ['cel, cea, cei, cele', 'тот, та, те (который)', 'Cea din mijloc este a mea.', 'Та, что посередине, — моя.', 'T4915946'],
      ['în cele din urmă', 'в конце концов', 'În cele din urmă, nu m-am întâlnit cu Tom.', 'В конце концов я не встретился с Томом.', 'T11103119'],
    ]},
  ],

  texts: [
    { title: 'România, o țară minunată (Румыния — чудесная страна)', src: ['ov2', 'U1, упр. 2'],
      task: 'С какими странами граничит Румыния? Какой самый высокий пик? Найди все al / a / ai / ale и cel / cea.',
      paras: [
        ['Vă amintiți că România (ROU) este una dintre țările Uniunii Europene (UE) încă din anul 2007? Ea este o țară de mărime medie, cu un relief variat și cu oameni primitori. România poartă acest nume din anul 1862, după unirea a două principate românești: Muntenia (Țara Românească) și Moldova, iar capitala noii țări devine orașul București.',
          'Помните, что Румыния входит в Европейский союз ещё с 2007 года? Это страна среднего размера, с разнообразным рельефом и гостеприимными людьми. Румыния носит это имя с 1862 года, после объединения двух румынских княжеств — Мунтении (Валахии) и Молдовы; столицей новой страны становится Бухарест.'],
        ['Vecinii: România se învecinează cu Bulgaria, Serbia, Ungaria, Ucraina și Republica Moldova.',
          'Соседи: Румыния граничит с Болгарией, Сербией, Венгрией, Украиной и Республикой Молдова.'],
        ['Relieful României este variat și așezat în trepte, cu munți înalți, dealuri line și câmpii întinse. Munții Carpați străbat țara de la nord la sud și de la est la vest, sub forma unui arc. Cel mai înalt și mai impunător munte este Vârful Moldoveanu care ajunge la o înălțime de 2.543 de metri. Cine îndrăznește și are o condiție fizică bună îl poate urca în aproximativ 3 ore.',
          'Рельеф Румынии разнообразен и расположен ступенями: высокие горы, пологие холмы и обширные равнины. Карпаты пересекают страну с севера на юг и с востока на запад в форме дуги. Самая высокая и величественная гора — пик Молдовяну высотой 2543 метра. Кто осмелится и в хорошей физической форме, может подняться на него примерно за 3 часа.'],
        ['Cele mai importante câmpii ale României sunt Câmpia de Vest și Câmpia Română în partea de sud, cultivate cu legume și cereale. Suprafața României este străbătută de numeroase râuri, mari și mici care se varsă în Dunăre.',
          'Важнейшие равнины Румынии — Западная равнина и Румынская (Нижнедунайская) равнина на юге, где выращивают овощи и зерновые. Территорию Румынии пересекает множество больших и малых рек, впадающих в Дунай.'],
        ['Clima: Prin poziția ei geografică, România beneficiază de o climă temperat-continentală cu patru anotimpuri: primăvară, vară, toamnă și iarnă. Vara, temperaturile urcă până la 25-30 grade Celsius, în timp ce iarna, ele coboară până la -10 grade Celsius.',
          'Климат: благодаря своему положению Румыния имеет умеренно-континентальный климат с четырьмя временами года. Летом температура поднимается до 25–30 градусов, а зимой опускается до −10.'],
        ['Populația: După ultimul recensământ, România are o populație de aproximativ 19 milioane de locuitori. Populația urbană reprezintă mai mult de jumătate din numărul de locuitori. Limba oficială a țării este limba română, însă minoritățile pot studia și în limbile materne.',
          'Население: по последней переписи, в Румынии около 19 миллионов жителей. Городское население составляет более половины. Официальный язык — румынский, но меньшинства могут учиться и на родных языках.'],
      ],
      notes: [
        ['dealuri line', 'пологие холмы'],
        ['sub forma unui arc', 'в форме дуги'],
        ['recensământ', 'перепись'],
      ],
    },
  ],

  dialogues: [
    { title: 'Al cui e?', src: ['ov2', 'U1 (модели к генитивному артиклю)'], lines: [
      ['A', 'A cui este mașina aceasta?', 'Чья это машина?'],
      ['B', 'A Mariei.', 'Марии.'],
      ['A', 'Al cui este laptopul de aici?', 'Чей ноутбук здесь?'],
      ['B', 'Al doamnei profesoare.', 'Госпожи преподавательницы.'],
      ['A', 'Ale cui sunt prăjiturile?', 'Чьи пирожные?'],
      ['B', 'Ale prietenilor.', 'Друзей.'],
      ['A', 'Ai cui sunt pantofii?', 'Чьи туфли?'],
      ['B', 'Ai lui Robert.', 'Роберта.'],
    ]},
  ],

  sets: [
    { id: 'gen', type: 'choice', opts: ['al', 'a', 'ai', 'ale'], title: 'al, a, ai, ale',
      help: 'Из учебника (ov2, U1, упр. 10–11).',
      items: [
        { q: 'Mașina mea este roșie, ___ Mariei este albă.', a: 'a' },
        { q: 'Copiii Georgetei sunt elevi, ___ mei sunt deja studenți.', a: 'ai' },
        { q: 'Apartamentul meu are trei camere, ___ tău numai două.', a: 'al' },
        { q: 'Florile voastre au crescut frumos, ___ noastre s-au uscat.', a: 'ale' },
        { q: 'Pălăria aceasta albă ___ doamnei Georgescu este foarte elegantă.', a: 'a' },
        { q: 'Acest apartament spațios, din reclamă, este ___ prietenilor noștri.', a: 'al' },
        { q: 'Bagajele din holul hotelului sunt ___ turiștilor englezi.', a: 'ale' },
        { q: 'Tu mergi în România cu prietenii tăi, eu cu ___ mei.', a: 'ai' },
        { q: 'Este timpul să facem un tur ___ României.', a: 'al' },
        { q: 'Mulți locuitori ___ capitalei sunt nemulțumiți de aglomerație.', a: 'ai' },
        { q: 'Câmpia de Vest și Câmpia Română sunt cele mai mari câmpii ___ României.', a: 'ale' },
      ] },
    { id: 'cui', type: 'choice', opts: ['Al cui', 'A cui', 'Ai cui', 'Ale cui'], title: 'Al cui…?',
      help: 'Из учебника (ov2, U1, упр. 13) и Tatoeba.',
      items: [
        { q: 'Pe masă sunt niște caiete. — ___ sunt caietele?', a: 'Ale cui' },
        { q: '___ e cartea?', a: 'A cui' },
        { q: '___ e scaunul?', a: 'Al cui' },
        { q: '___ sunt studenții?', a: 'Ai cui' },
        { q: '___ este ziarul ăsta?', a: 'Al cui' },
      ] },
    { id: 'cel', type: 'choice', opts: ['cel', 'cea', 'cei', 'cele'], title: 'cel, cea, cei, cele',
      help: 'Из учебника (ov2, U1, упр. 14).',
      items: [
        { q: 'Ieri am vizitat ___ mai frumoasă grădină botanică din viața mea.', a: 'cea' },
        { q: 'Nu-l cunosc pe ___ mai bătrân profesor din universitate.', a: 'cel' },
        { q: '___ trei mașini sunt ale lor.', a: 'Cele' },
        { q: 'Radu ___ Frumos a fost principe al Moldovei.', a: 'cel' },
        { q: 'Ea are ___ mai frumoși copii din familie.', a: 'cei' },
        { q: 'Străzile din centrul vechi al Constanței sunt ___ mai aglomerate în weekend.', a: 'cele' },
        { q: '___ doi colegi de cameră sunt din Casablanca, din Maroc.', a: 'Cei' },
        { q: 'Știați că Strada Vântului este ___ mai îngustă stradă din Constanța?', a: 'cea' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (Румыния)',
      help: 'Утверждения из учебника (ov2, U1, упр. 4).',
      items: [
        { q: 'România se află în Europa de Vest. — ___', a: 'fals' },
        { q: 'Bucureștiul a devenit capitala României în anul 1862. — ___', a: 'adevărat' },
        { q: 'România se învecinează cu Bulgaria, Ungaria, Serbia, Ucraina și Grecia. — ___', a: 'fals' },
        { q: 'România este o țară cu ieșire la Marea Neagră. — ___', a: 'adevărat' },
        { q: 'În România nu se cultivă cereale și viță de vie. — ___', a: 'fals' },
        { q: 'Cea mai mare parte a populației României se află la oraș. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Care este', 'fluviul', 'cel mai lung', 'al Germaniei?'], a: 'Care este fluviul cel mai lung al Germaniei?' },
        { words: ['Sunt', 'cel mai scund', 'din clasa', 'mea.'], a: 'Sunt cel mai scund din clasa mea.' },
        { words: ['Ce vârstă', 'are', 'fiul tău', 'cel mare?'], a: 'Ce vârstă are fiul tău cel mare?' },
        { words: ['Al cui', 'copil', 'este acesta?'], a: 'Al cui copil este acesta?' },
      ] },
  ],

  sentences: [
    ['Чья это книга?', 'A cui e cartea?'],
    ['Чьи это книги?', 'Ale cui sunt cărțile?'],
    ['Чей это кошелёк?', 'Al cui este acest portofel?'],
    ['Это не мой.', 'Nu este al meu.'],
    ['Это моя.', 'Asta este a mea.'],
    ['Какая из них моя?', 'Care este a mea?'],
    ['Я пишу твоей (ручкой).', 'Scriu cu a ta.'],
    ['Кастрюля была моя.', 'Oala era a mea.'],
    ['Та, что посередине, — моя.', 'Cea din mijloc este a mea.'],
    ['Сколько лет твоему старшему сыну?', 'Ce vârstă are fiul tău cel mare?'],
    ['Я хочу, чтобы меня приняли сверстники.', 'Vreau să fiu acceptat de cei de vârsta mea.'],
    ['Кино — седьмое искусство.', 'Cinematografia este cea de-a șaptea artă.'],
    ['Какая гора самая высокая в мире?', 'Care munte este cel mai înalt din lume?'],
    ['Какое море самое глубокое в мире?', 'Care este marea cea mai adâncă din lume?'],
    ['Том самый высокий в семье.', 'Tom este cel mai înalt din familia sa.'],
    ['Мария лучшая в классе.', 'Maria este cea mai bună din clasă. Ea primește mereu un 10!'],
    ['Какой климат в твоей стране?', 'Cum este clima în țara ta?'],
    ['Мы бы хотели поехать в горы.', 'Noi am dori să mergem la munte.'],
    ['По долине течёт река.', 'Un râu curge prin vale.'],
    ['Ресурсы мира ограничены.', 'Resursele lumii sunt limitate.'],
    ['Правительство начало закрывать границы.', 'Guvernul începu să închidă granițele.'],
  ],
});
