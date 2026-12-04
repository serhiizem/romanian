/* Урок 5 · по учебнику ov1 U6 «Viața de student» (глаголы на -a в настоящем времени). */
COURSE.lesson({
  id: 'L05',
  num: 5,
  title: 'Настоящее время: глаголы на -a',
  intro: 'Начинаем спрягать. Самая большая группа румынских глаголов — на <b>-a</b>: <i>a cânta, a lucra</i>. Внутри неё два типа: без суффикса (<i>eu cânt</i>) и с суффиксом <b>-ez</b> (<i>eu lucrez</i>). Какой тип у глагола — надо запоминать, поэтому в словаре рядом стоит форма «я». Тема — студенческая жизнь.',

  grammar: `
<h3 class="sub">1. Два типа глаголов на -a</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>a cânta — петь</th><th>a lucra — работать</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>cânt</td><td>lucr<b>ez</b></td></tr>
    <tr><th>tu</th><td>cânț<b>i</b></td><td>lucr<b>ezi</b></td></tr>
    <tr><th>el / ea</th><td>cânt<b>ă</b></td><td>lucr<b>ează</b></td></tr>
    <tr><th>noi</th><td>cânt<b>ăm</b></td><td>lucr<b>ăm</b></td></tr>
    <tr><th>voi</th><td>cânt<b>ați</b></td><td>lucr<b>ați</b></td></tr>
    <tr><th>ei / ele</th><td>cânt<b>ă</b></td><td>lucr<b>ează</b></td></tr>
  </tbody>
</table>
<ul>
  <li><b>el/ea = ei/ele</b>: <i>el intră — ei intră; ea lucrează — ele lucrează</i>. Кто именно — понятно только из подлежащего.</li>
  <li><i>noi</i> и <i>voi</i> у обоих типов одинаковые: <i>-ăm, -ați</i>.</li>
  <li>Перед <i>-i</i> (tu) согласные смягчаются: t → ț (<i>cânt → cânți</i>), d → z, s → ș (<i>las → lași</i>), st → ști.</li>
  <li>Тип с -ez: <i>a lucra, a dansa, a studia, a vizita, a telefona, a organiza, a desena</i>. На -ia: <i>studiez, studiezi, studiază</i>. На -ca/-ga: <i>a parca → parchez</i> (буква h сохраняет звук [к]).</li>
</ul>

<h3 class="sub">2. Чередования в корне</h3>
<p>У многих глаголов без -ez корень меняется в формах el/ea и ei/ele (и в tu):</p>
<table class="rule small">
  <thead><tr><th>глагол</th><th>eu</th><th>tu</th><th>el / ea, ei / ele</th><th>noi</th></tr></thead>
  <tbody>
    <tr><td>a pleca — уходить</td><td>plec</td><td>pleci</td><td>pl<b>ea</b>că</td><td>plecăm</td></tr>
    <tr><td>a aștepta — ждать</td><td>aștept</td><td>aștepți</td><td>așt<b>ea</b>ptă</td><td>așteptăm</td></tr>
    <tr><td>a întreba — спрашивать</td><td>întreb</td><td>întrebi</td><td>într<b>ea</b>bă</td><td>întrebăm</td></tr>
    <tr><td>a juca — играть</td><td>j<b>o</b>c</td><td>j<b>o</b>ci</td><td>j<b>oa</b>că</td><td>jucăm</td></tr>
    <tr><td>a învăța — учить</td><td>învăț</td><td>înv<b>e</b>ți</td><td>învață</td><td>învățăm</td></tr>
    <tr><td>a spăla — мыть</td><td>spăl</td><td>sp<b>e</b>li</td><td>spală</td><td>spălăm</td></tr>
    <tr><td>a mânca — есть</td><td>m<b>ă</b>nânc</td><td>m<b>ă</b>nânci</td><td>m<b>ă</b>nâncă</td><td>mâncăm</td></tr>
  </tbody>
</table>
<p>Полные таблицы каждого глагола — на странице <a href="conj.html?t=pres">Спряжение → Prezent</a>: там сначала учишь таблицу целиком, потом отмечаешь «Выучил», и только тогда появляются карточки по лицам.</p>

<h3 class="sub">3. Неправильные: a da, a lua, a sta</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>a da — давать</th><th>a lua — брать</th><th>a sta — стоять, жить, сидеть</th></tr></thead>
  <tbody>
    <tr><th>eu</th><td>dau</td><td>iau</td><td>stau</td></tr>
    <tr><th>tu</th><td>dai</td><td>iei</td><td>stai</td></tr>
    <tr><th>el / ea</th><td>dă</td><td>ia</td><td>stă</td></tr>
    <tr><th>noi</th><td>dăm</td><td>luăm</td><td>stăm</td></tr>
    <tr><th>voi</th><td>dați</td><td>luați</td><td>stați</td></tr>
    <tr><th>ei / ele</th><td>dau</td><td>iau</td><td>stau</td></tr>
  </tbody>
</table>

<h3 class="sub">4. pentru a + инфинитив — «чтобы»</h3>
<p><i>De ce mergi la facultate? — Merg la facultate <b>pentru a studia</b> limba română.</i> Инфинитив = <i>a</i> + основа: <i>a vedea, a bea, a face</i>.</p>
`,

  words: [
    { group: 'Глаголы без -ez (eu cânt)', items: [
      ['a cânta (cânt)', 'петь; играть (на инструменте)', 'Nu cânt la pian.', 'Я не играю на пианино.', 'T2705300'],
      ['a discuta (discut)', 'обсуждать, разговаривать', 'Eu nu discut despre politică.', 'Я не говорю о политике.', 'T12091059'],
      ['a întreba (întreb)', 'спрашивать', 'De ce întrebi?', 'Почему ты спрашиваешь?', 'T2536168'],
      ['a afla (aflu)', 'узнавать; se află — находиться', 'Unde se află restaurantul?', 'Где находится ресторан?', 'T2706007'],
      ['a pleca (plec)', 'уходить, уезжать', 'Noi plecăm.', 'Мы уходим.', 'T8567520'],
      ['a termina (termin)', 'заканчивать', 'Hai să terminăm treaba.', 'Давай закончим работу.', 'T3209115'],
      ['a aștepta (aștept)', 'ждать', 'Aștept trenul.', 'Я жду поезда.', 'T2705562'],
      ['a asculta (ascult)', 'слушать', 'Mă asculți?', 'Ты меня слушаешь?', 'T1163902'],
      ['a căuta (caut)', 'искать', 'Cauți pe cineva?', 'Ты кого-то ищешь?', 'T5121524'],
      ['a mânca (mănânc)', 'есть, кушать', 'Mănânc pâine.', 'Я ем хлеб.', 'T2635065'],
      ['a intra (intru)', 'входить', 'Intrați!', 'Войдите!', 'T5676802'],
      ['a învăța (învăț)', 'учить, учиться', 'Vreau să învăț limba română.', 'Я хочу выучить румынский.', 'T3276628'],
      ['a juca (joc)', 'играть', 'Joc volei des.', 'Я часто играю в волейбол.', 'T5191379'],
      ['a lăsa (las)', 'оставлять; позволять', 'Lasă-mă.', 'Отстань.', 'T448202'],
      ['a spăla (spăl)', 'мыть, стирать', 'Îmi spăl dinții după masă.', 'Я чищу зубы после еды.', 'T8962639'],
      ['a cumpăra (cumpăr)', 'покупать', 'El cumpără toți caii.', 'Он покупает всех лошадей.', 'T10893157'],
      ['a alerga (alerg)', 'бегать', 'Poți alerga repede?', 'Ты можешь быстро бегать?', 'T1163913'],
      ['a repeta (repet)', 'повторять', 'Puteți repeta?', 'Можете повторить?', 'T10745678'],
      ['a urca (urc)', 'подниматься; садиться (в транспорт)', 'Urci?', 'Поднимаешься?', 'T11521856'],
    ]},
    { group: 'Глаголы с -ez (eu lucrez)', items: [
      ['a lucra (lucrez)', 'работать', 'Ea lucrează zi și noapte.', 'Она работает день и ночь.', 'T610865'],
      ['a dansa (dansez)', 'танцевать', 'Ei dansează.', 'Они танцуют.', 'T5299704'],
      ['a studia (studiez)', 'изучать, учиться', 'Studiez istoria Japoniei.', 'Я изучаю историю Японии.', 'T2705549'],
      ['a vizita (vizitez)', 'посещать, навещать', 'Cine ne vizitează azi?', 'Кто к нам сегодня придёт?', 'T6173584'],
      ['a telefona (telefonez)', 'звонить по телефону', 'Aș dori să telefonez în Japonia.', 'Я хотел бы позвонить в Японию.', 'T2433871'],
      ['a organiza (organizez)', 'организовывать'],
      ['a desena (desenez)', 'рисовать'],
      ['a parca (parchez)', 'парковать(ся)'],
    ]},
    { group: 'Неправильные', items: [
      ['a da (dau)', 'давать', 'Dă-i cheile.', 'Дай ей ключи.', 'T12120724'],
      ['a lua (iau)', 'брать', 'Ia loc.', 'Садись.', 'T7837961'],
      ['a sta (stau)', 'стоять; сидеть; жить, проживать', 'Stai aici cu Tom.', 'Останьтесь здесь с Томом.', 'T11173148'],
    ]},
    { group: 'Учёба', items: [
      ['o bibliotecă – două biblioteci', 'библиотека; книжный шкаф', 'Suntem în bibliotecă.', 'Мы в библиотеке.', 'T8774273'],
      ['un examen – două examene', 'экзамен', 'Baftă la examen!', 'Удачи на экзамене!', 'T2711161'],
      ['o temă – două teme', 'тема; домашнее задание', 'Fă-ți temele acum!', 'Делай уроки сейчас же!', 'T1136525'],
      ['un curs – două cursuri', 'курс; занятие, лекция', 'Avem cursuri în fiecare luni și joi.', 'У нас занятия каждый понедельник и четверг.'],
      ['o catedră – două catedre', 'учительский стол; кафедра'],
      ['un secretariat – două secretariate', 'деканат, секретариат'],
    ]},
    { group: 'Как часто? Где?', items: [
      ['mereu', 'всегда, постоянно', 'Ea ne-a ajutat mereu.', 'Она всегда нам помогала.', 'T8961811'],
      ['des', 'часто', 'Plouă des?', 'Часто идёт дождь?', 'T9967782'],
      ['uneori', 'иногда', 'Îl văd uneori pe stradă.', 'Я иногда вижу его на улице.', 'T2704999'],
      ['niciodată', 'никогда', 'Acum sau niciodată.', 'Сейчас или никогда.', 'T4965836'],
      ['împreună', 'вместе', 'Eram împreună.', 'Мы были вместе.', 'T10733684'],
      ['acasă', 'дома; домой', 'Ea este acasă.', 'Она дома.', 'T8829123'],
      ['după', 'после', 'Îmi spăl dinții după masă.', 'Я чищу зубы после еды.', 'T8962639'],
      ['pentru a + инф.', 'чтобы', 'Merg la facultate pentru a studia limba română.', 'Я хожу на факультет, чтобы изучать румынский.'],
    ]},
  ],

  texts: [
    { title: 'În sala de curs (В аудитории)', src: ['ov1', 'U6, упр. 2'],
      task: 'Найди все глаголы в настоящем времени. Какие предметы есть на столе преподавателя?',
      paras: [
        ['Azi este luni, 20 octombrie și studenții sunt deja la cursuri. În sala de curs sunt mulți studenți. Ei stau în bănci și așteaptă cuminți profesoara. Doamna profesoară intră în clasă, salută politicos, face prezența și începe lecția de gramatică.',
          'Сегодня понедельник, 20 октября, и студенты уже на занятиях. В аудитории много студентов. Они сидят за партами и послушно ждут преподавательницу. Преподавательница входит в класс, вежливо здоровается, отмечает присутствующих и начинает урок грамматики.'],
        ['Pe catedră există un laptop, un manual de limba română, un dicționar și multe foi. Pe pereți sunt tablouri, o hartă, o tablă și un ecran de proiecție. Studenții au pe bănci caiete, manuale de limba română, telefoane și penare pline cu creioane, pixuri și stilouri.',
          'На учительском столе ноутбук, учебник румынского, словарь и много листов. На стенах картины, карта, доска и проекционный экран. У студентов на партах тетради, учебники румынского, телефоны и пеналы, полные карандашей, ручек и перьевых ручек.'],
        ['Lângă ușă este un cuier, unde toți studenții pot lăsa jachetele, umbrelele și gențile. Clasa are multe ferestre și este luminoasă.',
          'У двери вешалка, где все студенты могут оставить куртки, зонты и сумки. В классе много окон, он светлый.'],
      ],
      notes: [
        ['a face prezența', 'отмечать присутствующих'],
        ['există', 'есть, существует (= este)'],
        ['un penar', 'пенал'],
      ],
    },
    { title: 'La curs (На занятии)', src: ['ov1', 'U6, упр. 6'],
      task: 'Прочитай. Что делает преподавательница? Что делают студенты?',
      paras: [
        ['Astăzi intrăm împreună la cursul de cultură și civilizație românească pentru studenții străini. Ei sunt din tări diferite, dar toți sunt acum prieteni. În bănci vedem fete și băieți care discută despre viața de student. La catedră, profesoara caută imagini cu orașele din România pentru a face o călătorie virtuală prin țară.',
          'Сегодня мы вместе идём на занятие по румынской культуре и цивилизации для иностранных студентов. Они из разных стран, но теперь все друзья. За партами мы видим девушек и парней, которые обсуждают студенческую жизнь. За кафедрой преподавательница ищет фотографии городов Румынии, чтобы совершить виртуальное путешествие по стране.'],
        ['Mulți întreabă frecvent când pot merge într-o excursie pentru a vizita și alte locuri și pentru a aduna informații despre cultura și civilizația românească. Toți așteaptă cu interes cursul de cultură și civilizație românească.',
          'Многие часто спрашивают, когда можно поехать на экскурсию, чтобы посетить и другие места и собрать информацию о румынской культуре и цивилизации. Все с интересом ждут занятия по румынской культуре и цивилизации.'],
        ['Profesoara lucrează azi pe computer și utilizează videoproiectorul pentru a prezenta imagini din România. Este liniște și studenții ascultă atenți toate informațiile. Excursia virtuală durează o oră, timp în care studenții află lucruri interesante despre geografia și istoria Dobrogei.',
          'Сегодня преподавательница работает на компьютере и использует видеопроектор, чтобы показывать фотографии Румынии. Тихо, и студенты внимательно слушают всю информацию. Виртуальная экскурсия длится час, за это время студенты узнают интересное о географии и истории Добруджи.'],
        ['Angelina este o studentă Erasmus din Italia. Ea studiază design vestimentar la o universitate din Milano și este încântată de ia românească, de culorile vii din costumele populare și de toate accesoriile vestimentare.',
          'Анджелина — студентка по Erasmus из Италии. Она изучает дизайн одежды в университете в Милане и в восторге от румынской вышитой блузы «ия», от ярких цветов народных костюмов и всех аксессуаров.'],
      ],
      notes: [
        ['tări diferite', 'так в учебнике (опечатка); правильно: țări diferite — разные страны'],
        ['frecvent', 'часто'],
        ['a aduna (adun)', 'собирать'],
        ['ia', 'традиционная румынская блуза с вышивкой'],
      ],
    },
  ],

  dialogues: [
    { title: 'La facultate', src: ['ov1', 'U6, упр. 3'], lines: [
      ['Profesoara', 'Bună dimineața! De ce sunteți grăbiți?', 'Доброе утро! Почему вы так спешите?'],
      ['Robert', 'Bună dimineața! Nu știm programul și nici grupa în care suntem.', 'Доброе утро! Мы не знаем расписания и в какой мы группе.'],
      ['Profesoara', 'Sunteți studenți străini?', 'Вы иностранные студенты?'],
      ['Eray', 'Da, suntem cu o bursă Erasmus, pentru un semestru, la Facultatea de Medicină Generală.', 'Да, мы по стипендии Erasmus, на один семестр, на факультете общей медицины.'],
      ['Profesoara', 'Aveți nevoie de documente de student. De la secretariat luați carnetul de student, permisul pentru bibliotecă, legitimația de călătorie și un card pentru accesul în spital la stagiile de practică.', 'Вам нужны студенческие документы. В деканате возьмите студенческий билет, читательский билет, проездной и карту для прохода в больницу на практику.'],
      ['Robert', 'Foarte bine, mulțumim!', 'Отлично, спасибо!'],
      ['Eray', 'Unde este secretariatul?', 'Где деканат?'],
      ['Profesoara', 'Secretariatul este la intrare, pe partea stângă. Acolo este și avizierul unde vedeți orarul pentru toată săptămâna.', 'Деканат у входа, слева. Там же доска объявлений, где вы увидите расписание на всю неделю.'],
      ['Robert', 'Aflăm de la secretariat, nu-i așa?', 'Узнаем в деканате, да?'],
      ['Profesoara', 'Da! Secretara de la Biroul pentru studenți străini este foarte amabilă, dă informații clare și caută soluții la toate problemele. Mult succes!', 'Да! Секретарь в бюро для иностранных студентов очень любезная, даёт понятную информацию и ищет решения всех проблем. Удачи!'],
    ]},
  ],

  sets: [
    { id: 'form', type: 'choice', title: 'Выбери форму глагола',
      help: 'Из учебника (ov1, U6, упр. 13): «El pleci / pleacă / plecăm de la facultate târziu.»',
      items: [
        { q: 'El ___ de la facultate târziu.', opts: ['pleci', 'pleacă', 'plecăm'], a: 'pleacă' },
        { q: 'Tu ___ o sală de sport.', opts: ['caut', 'căutați', 'cauți'], a: 'cauți' },
        { q: 'Noi ___ multe lucruri despre România.', opts: ['întreabă', 'întrebăm', 'întrebați'], a: 'întrebăm' },
        { q: 'El ___ fotbal în fiecare vineri.', opts: ['joc', 'joacă', 'jucăm'], a: 'joacă' },
        { q: 'Eu ___ cereale la micul dejun.', opts: ['mănânc', 'mâncăm', 'mănânci'], a: 'mănânc' },
        { q: 'Voi ___ autobuzul în stație.', opts: ['aștepți', 'așteptați', 'așteaptă'], a: 'așteptați' },
        { q: 'Ea ___ mereu lângă intrare.', opts: ['parchez', 'parchează', 'parchezi'], a: 'parchează' },
      ] },
    { id: 'fill', type: 'choice', title: 'Поставь глагол в нужную форму',
      help: 'Из учебника (ov1, U6, упр. 4 и 14). В скобках — инфинитив.',
      items: [
        { q: 'El (a aștepta) ___ autobuzul în stație.', opts: ['așteaptă', 'aștepți', 'aștept'], a: 'așteaptă' },
        { q: 'Noi (a termina) ___ cursurile la ora două, în fiecare zi.', opts: ['terminăm', 'termină', 'terminați'], a: 'terminăm' },
        { q: 'Maria (a căuta) ___ un dicționar.', opts: ['caută', 'cauți', 'caut'], a: 'caută' },
        { q: 'Voi (a discuta) ___ mereu cu colegii de grupă.', opts: ['discutați', 'discutăm', 'discută'], a: 'discutați' },
        { q: 'Ea (a discuta) ___ cu colegele despre filmul de ieri.', opts: ['discută', 'discutează', 'discuți'], a: 'discută' },
        { q: 'Tu (a desena) ___ frumos și repede mereu.', opts: ['desenezi', 'deseni', 'desenează'], a: 'desenezi' },
        { q: 'Cine (a fuma) ___ în pauză?', opts: ['fumează', 'fumă', 'fumezi'], a: 'fumează' },
        { q: 'Voi (a intra) ___ la secretariat doar în programul cu studenții.', opts: ['intrați', 'intrăm', 'intră'], a: 'intrați' },
        { q: 'Ea (a organiza) ___ o petrecere săptămâna viitoare.', opts: ['organizează', 'organiză', 'organizez'], a: 'organizează' },
      ] },
    { id: 'person', type: 'choice', opts: ['eu', 'tu', 'el / ea', 'noi', 'voi'], title: 'Кто? (по окончанию)',
      help: 'Определи лицо по форме. Помни: lucrează / cântă — это и «он», и «они»; здесь выбери ед. ч.',
      items: [
        { q: '___ lucrezi', a: 'tu' },
        { q: '___ lucrez', a: 'eu' },
        { q: '___ lucrăm', a: 'noi' },
        { q: '___ lucrați', a: 'voi' },
        { q: '___ învață', a: 'el / ea' },
        { q: '___ înveți', a: 'tu' },
        { q: '___ iau', a: 'eu' },
        { q: '___ iei', a: 'tu' },
        { q: '___ dă', a: 'el / ea' },
        { q: '___ mănânci', a: 'tu' },
      ] },
    { id: 'why', type: 'choice', title: 'pentru a … — зачем?',
      help: 'По образцу учебника (ov1, U6, упр. 10): «Merg la facultate pentru a studia limba română.»',
      items: [
        { q: 'Studenții merg la bibliotecă pentru a ___ cărți.', opts: ['împrumuta', 'împrumută', 'împrumut'], a: 'împrumuta', note: 'После pentru a — инфинитив без окончаний лица.' },
        { q: 'Merg la cafenea pentru a ___ un ceai.', opts: ['bea', 'beau', 'bei'], a: 'bea' },
        { q: 'Profesoara lucrează azi pe computer și utilizează videoproiectorul pentru a ___ imagini din România.', opts: ['prezenta', 'prezintă', 'prezentăm'], a: 'prezenta' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (La curs)',
      help: 'Утверждения из учебника (ov1, U6, упр. 6).',
      items: [
        { q: 'Studenții sunt la un curs de comunicare. — ___', a: 'fals' },
        { q: 'Profesoara face împreună cu studenții o călătorie virtuală prin țară. — ___', a: 'adevărat' },
        { q: 'Angelina studiază designul vestimentar la Roma. — ___', a: 'fals' },
        { q: 'În Delta Dunării nu sunt multe specii de păsări. — ___', a: 'fals' },
        { q: 'Studenții sunt curioși și întreabă despre România. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения из текстов урока и Tatoeba.',
      items: [
        { words: ['Ei', 'stau', 'în bănci', 'și', 'așteaptă', 'profesoara.'], a: 'Ei stau în bănci și așteaptă profesoara.' },
        { words: ['Doamna profesoară', 'intră', 'în clasă.'], a: 'Doamna profesoară intră în clasă.' },
        { words: ['Vreau', 'să', 'învăț', 'limba', 'română.'], a: 'Vreau să învăț limba română.' },
        { words: ['Ea', 'lucrează', 'zi', 'și', 'noapte.'], a: 'Ea lucrează zi și noapte.' },
        { words: ['Studiez', 'istoria', 'Japoniei.'], a: 'Studiez istoria Japoniei.' },
      ] },
  ],

  sentences: [
    ['Ты сегодня не работаешь?', 'Nu lucrezi astăzi?'],
    ['Она работает день и ночь.', 'Ea lucrează zi și noapte.'],
    ['Я не играю на пианино.', 'Nu cânt la pian.'],
    ['Почему ты спрашиваешь?', 'De ce întrebi?'],
    ['Мы уходим.', 'Noi plecăm.'],
    ['Я жду поезда.', 'Aștept trenul.'],
    ['Ты меня слушаешь?', 'Mă asculți?'],
    ['Ты кого-то ищешь?', 'Cauți pe cineva?'],
    ['Он ест.', 'El mănâncă.'],
    ['Я ем хлеб.', 'Mănânc pâine.'],
    ['Войдите!', 'Intrați!'],
    ['Я хочу выучить румынский.', 'Vreau să învăț limba română.'],
    ['Я часто играю в волейбол.', 'Joc volei des.'],
    ['Они танцуют.', 'Ei dansează.'],
    ['Я изучаю историю Японии.', 'Studiez istoria Japoniei.'],
    ['Кто к нам сегодня придёт?', 'Cine ne vizitează azi?'],
    ['Мы в библиотеке.', 'Suntem în bibliotecă.'],
    ['Удачи на экзамене!', 'Baftă la examen!'],
    ['Можете повторить?', 'Puteți repeta?'],
    ['Она дома.', 'Ea este acasă.'],
    ['Я не говорю о политике.', 'Eu nu discut despre politică.'],
  ],
});
