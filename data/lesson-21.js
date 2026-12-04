/* Урок 21 · по учебникам ov2 U4 «Legende românești» (имперфект) и md2 2.1 «Comunicarea la serviciu». */
COURSE.lesson({
  id: 'L21',
  num: 21,
  title: 'Имперфект',
  intro: 'Начало B1. В румынском два основных прошедших: <i>perfect compus</i> (урок 10) — «сделал», законченное действие; <b>imperfect</b> — «делал», процесс, привычка, фон: <i>Când eram copil, alergam cu prietenii prin parc.</i> Это время сказок и воспоминаний. Тема — румынские легенды.',

  grammar: `
<h3 class="sub">1. Образование: основа + -am / -eam</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>a pleca (-a)</th><th>a vedea, a merge, a vorbi</th><th>a locui (-ui, -ăi)</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>plec<b>am</b></td><td>merg<b>eam</b></td><td>locu<b>iam</b></td></tr>
    <tr><th>tu</th><td>plec<b>ai</b></td><td>merg<b>eai</b></td><td>locu<b>iai</b></td></tr>
    <tr><th>el / ea</th><td>plec<b>a</b></td><td>merg<b>ea</b></td><td>locu<b>ia</b></td></tr>
    <tr><th>noi</th><td>plec<b>am</b></td><td>merg<b>eam</b></td><td>locu<b>iam</b></td></tr>
    <tr><th>voi</th><td>plec<b>ați</b></td><td>merg<b>eați</b></td><td>locu<b>iați</b></td></tr>
    <tr><th>ei / ele</th><td>plec<b>au</b></td><td>merg<b>eau</b></td><td>locu<b>iau</b></td></tr>
  </tbody>
</table>
<p>Глаголы на <i>-a</i> и <i>-î</i> (coborî → coboram) — <b>-am</b>; на <i>-ea, -e, -i</i> — <b>-eam</b>; после гласной (<i>locui, trăi, pescui</i>) — <b>-iam</b>. Суффиксы <i>-ez, -esc</i> в имперфекте <b>не</b> появляются: <i>lucrez → lucram, citesc → citeam</i>. Ударение всегда на окончании: <i>lucrám</i>.</p>
<p class="cmp">Формы eu и noi совпадают: <i>(eu) plecam</i> = <i>(noi) plecam</i>. Различает контекст или местоимение.</p>

<h3 class="sub">2. Неправильные</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>a fi</th><th>a avea</th><th>a sta</th><th>a da</th><th>a lua</th><th>a vrea</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>eram</td><td>aveam</td><td>stăteam</td><td>dădeam</td><td>luam</td><td>voiam</td></tr>
    <tr><th>tu</th><td>erai</td><td>aveai</td><td>stăteai</td><td>dădeai</td><td>luai</td><td>voiai</td></tr>
    <tr><th>el / ea</th><td>era</td><td>avea</td><td>stătea</td><td>dădea</td><td>lua</td><td>voia</td></tr>
    <tr><th>noi</th><td>eram</td><td>aveam</td><td>stăteam</td><td>dădeam</td><td>luam</td><td>voiam</td></tr>
    <tr><th>voi</th><td>erați</td><td>aveați</td><td>stăteați</td><td>dădeați</td><td>luați</td><td>voiați</td></tr>
    <tr><th>ei / ele</th><td>erau</td><td>aveau</td><td>stăteau</td><td>dădeau</td><td>luau</td><td>voiau</td></tr>
  </tbody>
</table>
<p>С чередованием гласных: <i>a face → făceam, a cunoaște → cunoșteam, a întoarce → întorceam, a scrie → scriam</i>.</p>

<h3 class="sub">3. Imperfect или perfect compus?</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>процесс, фон</th><td>Când a venit mama, eu <b>dansam</b>.</td></tr>
    <tr><th>привычка, повтор</th><td>În serile lungi de iarnă, bunicul ne <b>spunea</b> mereu povești.</td></tr>
    <tr><th>описание</th><td>Hasan <b>era</b> un bun înotător.</td></tr>
    <tr><th>одновременно</th><td>În timp ce Maria <b>dansa</b>, Luana <b>cânta</b>.</td></tr>
    <tr><th>законченный факт</th><td>Copilului i-<b>a plăcut</b> marea. Furtuna i-<b>a surprins</b> pe băieți.</td></tr>
  </tbody>
</table>
<p>Русская подсказка: несовершенный вид в прошлом («делал, бывал») — чаще imperfect; совершенный («сделал») — perfect compus. Но «был» о состоянии — <i>era</i>, а «побывал» — <i>a fost</i>.</p>
`,

  words: [
    { group: 'Легенды', items: [
      ['o legendă – două legende', 'легенда', 'Este o legendă locală.', 'Это местная легенда.', 'T13978367'],
      ['o poveste – două povești', 'сказка, история', 'Știu întreaga poveste.', 'Я знаю всю историю.', 'T2824711'],
      ['un împărat – doi împărați', 'император', 'Toți îl respectă pe împărat.', 'Все уважают императора.', 'T11576057'],
      ['un rege – doi regi', 'король', 'Leul este regele junglei.', 'Лев — царь джунглей.', 'T2788641'],
      ['un război – două războaie', 'война', 'Suntem în război.', 'Мы в состоянии войны.', 'T3608122'],
      ['un soldat – doi soldați', 'солдат', 'Acel bărbat e un soldat.', 'Этот человек — солдат.', 'T4992546'],
      ['o cetate – două cetăți', 'крепость'],
      ['un castel – două castele', 'замок', 'Orașul are un castel.', 'В городе есть замок.', 'T11522315'],
      ['un palat – două palate', 'дворец', 'Palatul are un turn înalt.', 'У дворца высокая башня.', 'T6587343'],
      ['un sclav – doi sclavi', 'раб', 'Sunt un sclav.', 'Я раб.', 'T10737542'],
      ['o oaie – două oi', 'овца', 'Oaia aceea este a ei.', 'Та овца — её.', 'T12054196'],
      ['un deal – două dealuri', 'холм', 'Casa mea este sus pe un deal.', 'Мой дом стоит на холме.', 'T1346226'],
      ['o piatră – două pietre', 'камень'],
      ['o turmă – două turme', 'стадо, отара'],
      ['un vârf – două vârfuri', 'вершина'],
      ['a cuceri (cuceresc)', 'завоёвывать'],
      ['înțelept, înțeleaptă', 'мудрый', 'Este foarte înțelept.', 'Он очень мудрый.', 'T11512520'],
      ['viteaz, vitează', 'храбрый'],
      ['o frumusețe', 'красота', 'Am fost fascinat de frumusețea ei.', 'Я был очарован её красотой.', 'T709043'],
      ['a lupta (lupt)', 'бороться, сражаться', 'Luptă!', 'Сражайся!', 'T7058763'],
      ['a învinge (înving)', 'побеждать', 'Tom a fost învins.', 'Том был побеждён.', 'T9027646'],
      ['a salva (salvez)', 'спасать', 'M-ai salvat.', 'Ты меня спас.', 'T9714367'],
      ['a se îndrăgosti (mă îndrăgostesc)', 'влюбляться'],
    ]},
    { group: 'Море и детство', items: [
      ['o furtună – două furtuni', 'буря, шторм', 'Furtuna a izbucnit.', 'Разразилась буря.', 'T8436186'],
      ['un val – două valuri', 'волна'],
      ['un țărm – două țărmuri', 'берег'],
      ['a se împrieteni (mă împrietenesc)', 'подружиться', 'Tom s-a împrietenit cu Mary.', 'Том подружился с Мэри.', 'T7995844'],
      ['o copilărie', 'детство', 'E prietenul meu din copilărie.', 'Это мой друг детства.', 'T12336941'],
      ['un obicei – două obiceiuri', 'обычай, привычка', 'Cunosc acest obicei.', 'Я знаю этот обычай.', 'T11200563'],
      ['un bunic – doi bunici', 'дедушка', 'Bunicul meu are un câine.', 'У моего дедушки есть собака.', 'T11998732'],
      ['un pescar – doi pescari', 'рыбак'],
      ['în timp ce', 'в то время как, пока', 'Ea vorbea în timp ce mergea.', 'Она говорила на ходу.', 'T5161531'],
      ['pe atunci', 'тогда, в то время', 'Pe atunci, Viorel avea 20 de ani.', 'Тогда Виорелу было 20 лет.'],
      ['ori de câte ori', 'всякий раз, когда'],
      ['mereu', 'всегда, постоянно'],
    ]},
    { group: 'Глаголы в имперфекте', items: [
      ['eram', 'я был (a fi)', 'Eram acasă.', 'Я был дома.', 'T1327087'],
      ['aveam', 'у меня было (a avea)', 'Când eram copil, aveam mult trac.', 'В детстве я сильно волновался перед выступлениями.', 'T14069851'],
      ['știam', 'я знал (a ști)', 'Nu știam asta.', 'Я этого не знал.', 'T712097'],
      ['voiam', 'я хотел (a vrea)', 'Voiam să o văd.', 'Я хотел её увидеть.', 'T8873852'],
      ['ploua', 'шёл дождь (a ploua)', 'Ploua ieri.', 'Вчера шёл дождь.', 'T9967729'],
      ['a locui (locuiesc)', 'жить, проживать; locuiam — я жил'],
    ]},
  ],

  texts: [
    { title: 'Povestea frumoasei Dochia (Повесть о прекрасной Докии)', src: ['ov2', 'U4, упр. 2'],
      task: 'Найди имперфект (avea, era, stătea) и perfect compus (a văzut, s-a îndrăgostit). Почему Докия не хочет в Рим?',
      paras: [
        ['Legenda spune că Decebal, regele dacilor, avea o soră pe care o chema Dochia. Ea era atât de tânără, de vitează și de frumoasă, încât, atunci când a văzut-o, împăratul roman Traian s-a îndrăgostit foarte tare de ea și i-a zis:',
          'Легенда гласит, что у Децебала, царя даков, была сестра по имени Докия. Она была так молода, храбра и красива, что, увидев её, римский император Траян без памяти влюбился в неё и сказал ей:'],
        ['— Te-am văzut, Dochia, cu cât curaj ți-ai apărat cetatea de la Sarmizegetusa. Acum, când eu l-am învins pe fratele tău, Decebal, și am cucerit Dacia, iar războiul s-a sfârșit, vreau să vii cu mine la Roma.',
          '— Я видел, Докия, с какой отвагой ты защищала крепость Сармизегетузу. Теперь, когда я победил твоего брата Децебала и завоевал Дакию, а война окончилась, я хочу, чтобы ты поехала со мной в Рим.'],
        ['— Mulțumesc, împărate. Admir vitejia și bunătatea ta, dar eu la Roma nu pot merge. — De ce? — Pentru că sunt sora lui Decebal, iar el s-a sinucis ca să nu ajungă prizonierul tău.',
          '— Спасибо, император. Я восхищаюсь твоей храбростью и добротой, но в Рим я поехать не могу. — Почему? — Потому что я сестра Децебала, а он покончил с собой, чтобы не стать твоим пленником.'],
        ['A mers zile și săptămâni, peste dealuri și văi. A găsit-o abia în vârful muntelui Ceahlău: stătea cu oile, pe o câmpie însorită, cu iarbă deasă.',
          'Он шёл дни и недели, через холмы и долины. Нашёл её лишь на вершине горы Чахлэу: она сидела с овцами на солнечной поляне с густой травой.'],
        ['Speriată, Dochia a ridicat mâinile spre cer și a spus: — Stană de piatră mă fac și rămân aici în țara mea! Acestea au fost ultimele cuvinte ale fetei care s-a prefăcut în piatră.',
          'Испуганная Докия подняла руки к небу и сказала: — Превращусь в скалу и останусь здесь, в своей стране! Это были последние слова девушки, которая обратилась в камень.'],
      ],
      notes: [
        ['dacii', 'даки (древний народ на территории Румынии)'],
        ['a cuceri', 'завоевать'],
        ['stană de piatră', 'каменная глыба, скала'],
        ['a se preface în', 'превратиться в'],
      ],
    },
    { title: 'Legenda plajei „Trei Papuci“ (Легенда пляжа «Три туфли»)', src: ['ov2', 'U4, упр. 15'],
      task: 'Где imperfect описывает фон, а где perfect compus — события? Чем закончилась история?',
      paras: [
        ['În urmă cu aproape un secol, Constanța era un oraș care începea să se dezvolte economic și social. La marginea orașului, acolo unde astăzi se află Spitalul Militar, se găseau casele oamenilor veniți din toată țara la muncă în portul maritim. Ei erau români, turci, greci, italieni, lipoveni etc.',
          'Почти век назад Констанца была городом, который только начинал развиваться экономически и социально. На окраине, там, где сегодня Военный госпиталь, стояли дома людей, приехавших со всей страны работать в морском порту. Это были румыны, турки, греки, итальянцы, липоване и др.'],
        ['Una dintre familiile de români avea un băiat de aproximativ 12 ani, pe nume Ghiță. Acesta era un copil vesel, energic, sociabil și foarte curios. Copilului i-a plăcut marea, de la prima întâlnire cu ea.',
          'В одной румынской семье был мальчик лет двенадцати по имени Гицэ. Это был весёлый, энергичный, общительный и очень любопытный ребёнок. Море понравилось ему с первой встречи.'],
        ['Băieții stăteau la soare pe plaja unde rar ajungeau alți oameni, se jucau și înotau. Hasan știa să înoate bine. Ghiță nu știa, dar Hasan îi dădea lecții prietenului său și se bucura că acesta devenea în fiecare zi tot mai bun.',
          'Мальчики загорали на пляже, куда редко добирались другие люди, играли и плавали. Хасан хорошо плавал. Гицэ не умел, но Хасан давал другу уроки и радовался, что тот с каждым днём становится всё лучше.'],
        ['Într-o dimineață senină de vară, cei doi copii au mers din nou la malul mării, s-au descălțat de papuci și au intrat în apă. Deodată, a început o furtună puternică de vară, care i-a surprins pe băieți departe de țărm.',
          'Одним ясным летним утром двое детей снова пошли на берег моря, сняли туфли и вошли в воду. Вдруг началась сильная летняя буря, которая застала мальчиков далеко от берега.'],
        ['Peste puțin timp, niște tineri care treceau pe acolo, au găsit pe plajă doar cei Trei Papuci....',
          'Вскоре молодые люди, проходившие мимо, нашли на пляже лишь три туфли…'],
      ],
      notes: [
        ['lipoveni', 'липоване (русские старообрядцы в Добрудже)'],
        ['a se descălța', 'разуться'],
        ['papuci', 'шлёпанцы, туфли'],
      ],
    },
  ],

  dialogues: [
    { title: 'Comunicarea la serviciu', src: ['md2', 'урок 2.1, упр. 1'], lines: [
      ['Nastea', 'Bună, Alexandru. Aveam nevoie sâmbăta trecută de tine și nu te găseam. Soția a spus că erai la serviciu. Aveai ceva urgent?', 'Привет, Александру. Ты был мне нужен в прошлую субботу, а я не могла тебя найти. Жена сказала, что ты был на работе. У тебя было что-то срочное?'],
      ['Alexandru', 'Salut, Nastea. Da, eram într-adevăr la muncă. Ai dreptate: aveam o urgență. Lucram la raportul semestrial. Tu nu lucrai la raport pe segmentul tău?', 'Привет, Настя. Да, я действительно был на работе. Ты права: было срочное дело. Я работал над полугодовым отчётом. А ты разве не работала над отчётом по своему направлению?'],
      ['Nastea', 'Da, și noi lucram la raport. Petru, noul nostru coleg, analiza datele statistice și nu înțelegea niște detalii.', 'Да, мы тоже работали над отчётом. Петру, наш новый коллега, анализировал статистику и не понимал некоторых деталей.'],
      ['Nastea', 'Te căutam cu disperare și acasă, și la serviciu, și la telefon, și în birou.', 'Я отчаянно искала тебя и дома, и на работе, и по телефону, и в кабинете.'],
      ['Alexandru', 'Eram, probabil, la Serviciul Resurse Umane. Sper că ați soluționat problema.', 'Я, наверное, был в отделе кадров. Надеюсь, вы решили проблему.'],
      ['Nastea', 'Da. Colegii tăi, Nicu și Cristina, erau în birou și am întrebat cum soluționați anterior problemele de acest gen. Anul trecut, ei lucrau cu datele statistice și au propus niște modificări. Erau foarte încântați că puteau ajuta.', 'Да. Твои коллеги, Нику и Кристина, были в кабинете, и я спросила, как вы раньше решали такие проблемы. В прошлом году они работали со статистикой и предложили некоторые изменения. Они были очень рады, что могли помочь.'],
      ['Alexandru', 'Mă bucur că suntem o echipă unită.', 'Рад, что мы сплочённая команда.'],
      ['Nastea', 'Absolut de acord. Eram, suntem și vom fi o echipă de nota zece.', 'Абсолютно согласна. Мы были, есть и будем командой на десятку.'],
    ]},
  ],

  sets: [
    { id: 'form', type: 'choice', title: 'Поставь в имперфект',
      help: 'Из учебника (ov2, U4, упр. 10): каникулы Мирчи в дельте Дуная.',
      items: [
        { q: 'Când (a fi) ___ student, Mircea mergea în fiecare vară, în vacanță la bunici.', opts: ['era', 'a fost', 'este'], a: 'era' },
        { q: 'Când era student, Mircea (a merge) ___ în fiecare vară, în vacanță la bunici.', opts: ['mergea', 'mergeau', 'a mers'], a: 'mergea' },
        { q: 'Ei erau niște oameni simpli și (a locui) ___ într-un sat mic din Delta Dunării.', opts: ['locuiau', 'locuiam', 'locuia'], a: 'locuiau' },
        { q: 'Dimineața, Mircea (a se trezi) ___ devreme.', opts: ['se trezea', 'se trezeau', 's-a trezit'], a: 'se trezea' },
        { q: 'Dimineața, Mircea se trezea devreme, (a lua) ___ micul dejun.', opts: ['lua', 'luau', 'luam'], a: 'lua' },
        { q: 'Pe canalele Deltei, ei (a se întâlni) ___ adesea cu alți pescari din zonă.', opts: ['se întâlneau', 'se întâlnea', 'se întâlnesc'], a: 'se întâlneau' },
        { q: 'Cu toții (a sta) ___ atenți la undițele aruncate în apă.', opts: ['stăteau', 'stăteam', 'stau'], a: 'stăteau' },
        { q: 'Bunica îi (a aștepta) ___ cu mămăliga caldă.', opts: ['aștepta', 'așteptau', 'așteaptă'], a: 'aștepta' },
      ] },
    { id: 'pers', type: 'choice', opts: ['eram', 'erai', 'era', 'erați', 'erau'], title: 'eram, erai, era…',
      help: 'Предложения — Tatoeba и учебник.',
      items: [
        { q: '___ acasă. (я)', a: 'Eram' },
        { q: 'Îmi ___ frig.', a: 'era' },
        { q: '___ beți. (они)', a: 'Erau' },
        { q: 'Soția a spus că ___ la serviciu. (ты)', a: 'erai' },
        { q: 'Colegii tăi, Nicu și Cristina, ___ în birou.', a: 'erau' },
        { q: 'Când ___ la liceu țineam un jurnal. (я)', a: 'eram' },
      ] },
    { id: 'aspect', type: 'choice', title: 'Imperfect или perfect compus?',
      help: 'Предложения — Tatoeba и учебник (ov2, U4).',
      items: [
        { q: 'Am citit o carte în timp ce ___.', opts: ['mâncam', 'am mâncat'], a: 'mâncam' },
        { q: 'Când a venit mama, eu ___.', opts: ['dansam', 'am dansat'], a: 'dansam' },
        { q: 'Când am deschis fereastra, afară ___.', opts: ['ploua', 'a plouat'], a: 'ploua' },
        { q: 'Tatăl ei a murit când ea ___ trei ani.', opts: ['avea', 'a avut'], a: 'avea' },
        { q: 'Tom ___ să meargă pe bicicletă când avea zece ani.', opts: ['a învățat', 'învăța'], a: 'a învățat' },
        { q: 'El râdea în timp ce ea ___.', opts: ['plângea', 'a plâns'], a: 'plângea' },
        { q: 'Profesoara l-a prins în timp ce ___.', opts: ['copia', 'a copiat'], a: 'copia' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (Trei Papuci)',
      help: 'Утверждения из учебника (ov2, U4, упр. 15).',
      items: [
        { q: 'Constanța a fost mereu un oraș cu o economie dezvoltată. — ___', a: 'fals' },
        { q: 'Ghiță nu era un copil fericit și nu-i plăcea marea. — ___', a: 'fals' },
        { q: 'Oamenii se împrietenesc repede în Dobrogea. — ___', a: 'adevărat' },
        { q: 'Hasan nu a vrut să-l învețe pe Ghiță să înoate. — ___', a: 'fals' },
        { q: 'Furtuna nu le-a pus probleme băieților. — ___', a: 'fals' },
        { q: 'Băieții au murit înghițiți de valuri. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba и учебник (ov2, U4).',
      items: [
        { words: ['Când eram', 'copil,', 'aveam', 'mult trac.'], a: 'Când eram copil, aveam mult trac.' },
        { words: ['În timp ce', 'Maria dansa,', 'Luana', 'cânta.'], a: 'În timp ce Maria dansa, Luana cânta.' },
        { words: ['Ea vorbea', 'în timp ce', 'mergea.'], a: 'Ea vorbea în timp ce mergea.' },
        { words: ['Când eram', 'la liceu', 'țineam', 'un jurnal.'], a: 'Când eram la liceu țineam un jurnal.' },
      ] },
  ],

  sentences: [
    ['Я был дома.', 'Eram acasă.'],
    ['Мне было холодно.', 'Îmi era frig.'],
    ['Он был умный.', 'Era deștept.'],
    ['Это была моя идея.', 'Era idea mea.'],
    ['Я не спал.', 'Nu dormeam.'],
    ['Я этого не знал.', 'Nu știam asta.'],
    ['Я хотел её увидеть.', 'Voiam să o văd.'],
    ['Я хотел тебе сказать.', 'Voiam să-ți spun.'],
    ['Он работал один.', 'El lucra singur.'],
    ['Шёл дождь.', 'Ploua.'],
    ['Всё ещё шёл дождь.', 'Încă ploua.'],
    ['Вчера шёл дождь.', 'Ploua ieri.'],
    ['Двигатель работал.', 'Motorul mergea.'],
    ['Она говорила на ходу.', 'Ea vorbea în timp ce mergea.'],
    ['Он смеялся, а она плакала.', 'El râdea în timp ce ea plângea.'],
    ['Я читал книгу, пока ел.', 'Am citit o carte în timp ce mâncam.'],
    ['Когда я учился в лицее, я вёл дневник.', 'Când eram la liceu țineam un jurnal.'],
    ['Она умела читать в четыре года.', 'Ea știa să citească când avea patru ani.'],
    ['Это мой друг детства.', 'E prietenul meu din copilărie.'],
    ['Это местная легенда.', 'Este o legendă locală.'],
    ['Это длинная история.', 'E o poveste lungă.'],
  ],
});
