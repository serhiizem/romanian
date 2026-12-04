/* Урок 26 · по учебнику umft U4 «Prima dată la dentist» + descr B1 (пассив: a fi + причастие; пассив с se). */
COURSE.lesson({
  id: 'L26',
  num: 26,
  title: 'Пассив',
  intro: '«Мост был построен римлянами» — <i>Podul <b>a fost construit</b> de către romani</i>. Пассив в румынском почти как в русском: <i>a fi</i> + причастие, которое согласуется как прилагательное. А «здесь продаётся», «так говорят» — через <i>se</i>: <i>Aici se vând haine.</i> Тема — у стоматолога.',

  grammar: `
<h3 class="sub">1. a fi + причастие (+ de / de către)</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>настоящее</th><td>Dentista <b>este apreciată</b> de toți.</td></tr>
    <tr><th>прошедшее</th><td>Podul <b>a fost construit</b> de către romani.</td></tr>
    <tr><th>имперфект</th><td>Doamna doctor <b>era</b> foarte <b>apreciată</b>.</td></tr>
    <tr><th>будущее</th><td>Rezultatele <b>vor fi anunțate</b> mâine.</td></tr>
    <tr><th>сослагат.</th><td>Trebuie <b>să fie tratat</b>.</td></tr>
  </tbody>
</table>
<p>Причастие согласуется с подлежащим, как прилагательное:</p>
<table class="rule small conj1">
  <tbody>
    <tr><th>м. ед.</th><td>podul a fost construit</td></tr>
    <tr><th>ж. ед.</th><td>scrisoarea a fost scris<b>ă</b></td></tr>
    <tr><th>м. мн.</th><td>dinții sunt protejaț<b>i</b></td></tr>
    <tr><th>ж./ср. мн.</th><td>rezultatele vor fi anunțat<b>e</b></td></tr>
  </tbody>
</table>
<p>Кем — <i>de</i> или <i>de către</i> (официальнее): <i>Scrisoarea a fost scrisă de Tom.</i></p>
<p class="cmp">Помни: <i>a fost</i> не меняется, меняется только причастие: <i>el a fost arestat — ea a fost arestată — ei au fost arestați</i>.</p>

<h3 class="sub">2. Пассив с se</h3>
<p>Когда неважно, кто делает: <i>Aici <b>se vând</b> haine și încălțăminte.</i> <i>Acest produs nu <b>se vinde</b> în Japonia.</i> <i>Am uitat cum <b>se scrie</b>.</i> Глагол согласуется с предметом: <i>se vinde</i> (одно) — <i>se vând</i> (много).</p>
<p>Безличные: <i>se spune că…</i> (говорят, что), <i>se poate</i> (можно), <i>nu se poate</i> (нельзя).</p>

<h3 class="sub">3. Причастие как прилагательное</h3>
<p><i>dinți protejați, un dinte cariat, soluția rămasă, o doctoriță apreciată</i>. Часто с <i>de</i>: <i>pasionat de</i>, <i>lipsit de durere</i> — безболезненный.</p>
`,

  words: [
    { group: 'У стоматолога', items: [
      ['un dinte – doi dinți', 'зуб', 'Am dinți strâmbi.', 'У меня кривые зубы.', 'T6857391'],
      ['un dentist – doi dentiști', 'стоматолог', 'Tom este dentist acum.', 'Том теперь стоматолог.', 'T8739835'],
      ['o carie – două carii', 'кариес', 'Cred că am o carie.', 'Кажется, у меня кариес.', 'T708932'],
      ['un pacient – doi pacienți', 'пациент', 'Doctorul Smith are mulți pacienți.', 'У доктора Смит много пациентов.', 'T2708252'],
      ['un cabinet – două cabinete', 'кабинет (врача)', 'Cabinetul medical este la etajul al patrulea?', 'Кабинет врача на пятом этаже?', 'T13741696'],
      ['o programare – două programări', 'запись (к врачу)', 'Fă o programare.', 'Запишись на приём.', 'T8433834'],
      ['un tratament – două tratamente', 'лечение', 'Lui i s-a refuzat tratamentul medical.', 'Ему отказали в лечении.', 'T5138844'],
      ['o durere – două dureri', 'боль', 'Durere, pleacă.', 'Боль, уходи.', 'T8577361'],
      ['pastă de dinți', 'зубная паста', 'Pasta de dinți este pe chiuvetă.', 'Зубная паста на раковине.', 'T7723604'],
      ['o periuță – două periuțe', 'зубная щётка'],
      ['o plombă – două plombe', 'пломба'],
      ['o ședință – două ședințe', 'сеанс; заседание'],
      ['un spital – două spitale', 'больница', 'Acum e în spital.', 'Она сейчас в больнице.', 'T1185180'],
      ['o gură – două guri', 'рот'],
      ['un medic – doi medici', 'врач', 'El e un medic bun.', 'Он хороший врач.', 'T5141441'],
      ['o doctoriță – două doctorițe', 'врач (женщина)'],
      ['o bacterie – două bacterii', 'бактерия'],
      ['un obraz – doi obraji', 'щека'],
      ['a plomba (plombez)', 'пломбировать'],
      ['a peria (perii)', 'чистить щёткой'],
      ['a se spăla pe dinți (mă spăl)', 'чистить зубы', 'Mă spăl pe dinți după masă.', 'Я чищу зубы после еды.', 'T8962637'],
      ['a se clăti (mă clătesc)', 'полоскать (рот)'],
      ['a proteja (protejez)', 'защищать', 'Mă protejez.', 'Я защищаюсь.', 'T11380244'],
      ['a trata (tratez)', 'лечить'],
      ['a îndepărta (îndepărtez)', 'удалять'],
      ['a durea (doare)', 'болеть', 'Te doare capul?', 'У тебя болит голова?', 'T5212277'],
      ['răbdător, răbdătoare', 'терпеливый'],
      ['lipsit de durere', 'безболезненный'],
    ]},
    { group: 'Пассив', items: [
      ['el a fost construit', 'был построен', 'Podul a fost construit de către romani.', 'Мост построили римляне.', 'T2705533'],
      ['ea a fost scrisă', 'была написана', 'Scrisoarea a fost scrisă de Tom.', 'Письмо было написано Томом.', 'T5227963'],
      ['el a fost pictat', 'был написан (картина)', 'Tabloul a fost pictat de un pictor celebru.', 'Картину написал знаменитый художник.', 'T4960786'],
      ['el a fost descoperit', 'был открыт', 'A fost descoperit în 2013.', 'Это было открыто в 2013 году.', 'T8622509'],
      ['el a fost ales', 'был избран', 'El a fost ales președinte.', 'Его избрали президентом.', 'T864479'],
      ['el a fost arestat', 'был арестован', 'Criminalul a fost arestat.', 'Преступник был арестован.', 'T8424059'],
      ['de către', 'кем (в пассиве)', 'Clinica a fost construită de către un om de afaceri.', 'Клинику построил бизнесмен.', 'T6551767'],
      ['se vinde, se vând', 'продаётся, продаются', 'Aici se vând haine și încălțăminte.', 'Здесь продаётся одежда и обувь.', 'T12139438'],
      ['se poate', 'можно', 'Orice se poate întâmpla.', 'Всё может случиться.', 'T1346266'],
      ['nu se poate', 'нельзя, невозможно', 'Nu se poate face nimic.', 'Ничего нельзя сделать.', 'T6695247'],
      ['a inventa (inventez)', 'изобретать', 'Jocul a fost inventat de diavol.', 'Игру изобрёл дьявол.', 'T12311100'],
      ['a aprecia (apreciez)', 'ценить'],
      ['pasionat, pasionată', 'увлечённый', 'Sunt pasionat de munca mea.', 'Я увлечён своей работой.', 'T4946140'],
    ]},
  ],

  texts: [
    { title: 'Prima dată la dentist (Первый раз у стоматолога)', src: ['umft', 'U4, текст А (Otilia)'],
      task: 'Найди пассив и причастия-прилагательные (era apreciată, este lipsită, dinții protejați). Почему Отилии не было страшно?',
      paras: [
        ['Am fost prima dată la dentist la vârsta de 7 ani. La cabinetul stomatologic din școala mea din Timișoara toți copiii de acea vârstă au mers pentru sigilarea dentiției definitive, în mai multe ședințe. Dentista școlii, doamna doctor Irina Gamber, era foarte apreciată de noi toți. Era o doctoriță foarte răbdătoare și calmă.',
          'Первый раз я была у стоматолога в 7 лет. В стоматологический кабинет моей школы в Тимишоаре все дети этого возраста ходили на герметизацию постоянных зубов, в несколько сеансов. Школьного стоматолога, доктора Ирину Гамбер, мы все очень ценили. Она была очень терпеливой и спокойной.'],
        ['Sigilarea dintelui acționează ca un scut protector care blochează depunerea alimentelor și a bacteriilor. Sigilarea este lipsită de durere. Ea protejează dinții de apariția cariilor. Îmbunătățește periajul dentar. Ajută la eliminarea mai ușoară a bacteriilor. Astfel, dinții devin mai rezistenți.',
          'Герметизация зуба действует как защитный щит, который не даёт откладываться пище и бактериям. Герметизация безболезненна. Она защищает зубы от появления кариеса. Улучшает чистку зубов. Помогает легче удалять бактерии. Так зубы становятся крепче.'],
        ['Am fost foarte liniștită. În cabinet era o muzică plăcută. Nu am simțit nimic neplăcut, procedura a durat puțin și nu a durut deloc. În gură am simțit doar un gust mentolat, iar doamna doctor mi-a explicat tot ce face. Am înțeles că este mult mai bine să ai dinții protejați de carii decât să te doară. Nu mi-a fost teamă. Mi-a plăcut lumina caldă și curățenia din cabinet.',
          'Я была очень спокойна. В кабинете играла приятная музыка. Я не почувствовала ничего неприятного, процедура длилась недолго и совсем не болела. Во рту был только мятный привкус, а доктор объясняла мне всё, что делает. Я поняла, что гораздо лучше, когда зубы защищены от кариеса, чем когда они болят. Мне не было страшно. Мне понравились тёплый свет и чистота в кабинете.'],
        ['A fost nevoie să merg de câteva ori la cabinetul stomatologic în toamna aceea. Am mers cu plăcere.',
          'Той осенью мне нужно было несколько раз сходить в стоматологический кабинет. Я ходила с удовольствием.'],
      ],
      notes: [
        ['sigilarea dentiției definitive', 'герметизация постоянных зубов'],
        ['un scut protector', 'защитный щит'],
        ['a fost nevoie să', 'было нужно'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'agree', type: 'choice', title: 'Согласуй причастие',
      help: 'Предложения — Tatoeba и учебник (umft, U4).',
      items: [
        { q: 'Scrisoarea a fost ___ de Tom.', opts: ['scris', 'scrisă', 'scrise'], a: 'scrisă' },
        { q: 'Podul a fost ___ de către romani.', opts: ['construit', 'construită', 'construiți'], a: 'construit' },
        { q: 'Clinica a fost ___ de către un om de afaceri.', opts: ['construit', 'construită', 'construite'], a: 'construită' },
        { q: 'Rosa Parks a fost ___.', opts: ['arestat', 'arestată', 'arestați'], a: 'arestată' },
        { q: 'Dentista școlii era foarte ___ de noi toți.', opts: ['apreciat', 'apreciată', 'apreciați'], a: 'apreciată' },
        { q: 'Este mult mai bine să ai dinții ___ de carii.', opts: ['protejat', 'protejată', 'protejați'], a: 'protejați' },
        { q: 'Sigilarea este ___ de durere.', opts: ['lipsit', 'lipsită', 'lipsite'], a: 'lipsită' },
      ] },
    { id: 'aux', type: 'choice', title: 'Вспомогательный глагол',
      help: 'Из учебника (umft, U4, текст B) и Tatoeba.',
      items: [
        { q: 'Așa, distrugerea dintelui este oprită și el ___ reconstruit.', opts: ['este', 'are', 'se'], a: 'este' },
        { q: 'El ___ ales președinte.', opts: ['a fost', 'a', 'este fost'], a: 'a fost' },
        { q: 'Tom nu ___ găsit vinovat.', opts: ['a fost', 'a', 's-a'], a: 'a fost' },
        { q: 'N-___ vândut încă.', opts: ['a fost', 'a', 'este'], a: 'a fost' },
      ] },
    { id: 'se', type: 'choice', title: 'se vinde или se vând?',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Pantofii se ___ la pereche.', opts: ['vinde', 'vând'], a: 'vând' },
        { q: 'Acest produs nu se ___ în Japonia.', opts: ['vinde', 'vând'], a: 'vinde' },
        { q: 'Cărțile ei se ___ foarte bine.', opts: ['vinde', 'vând'], a: 'vând' },
        { q: 'Această carte se ___ bine în Japonia.', opts: ['vinde', 'vând'], a: 'vinde' },
        { q: 'Am uitat cum se ___.', opts: ['scrie', 'scriu'], a: 'scrie' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (Отилия)',
      help: 'Утверждения из учебника (umft, U4, упр. d).',
      items: [
        { q: 'Otilia a fost la dentist pentru sigilare. — ___', a: 'adevărat' },
        { q: 'Cabinetul dentar era la policlinică. — ___', a: 'fals' },
        { q: 'Prin sigilare, dinții devin mai rezistenți. — ___', a: 'adevărat' },
        { q: 'Otilia a fost neliniștită la dentist. — ___', a: 'fals' },
        { q: 'Durerea simțită a fost insuportabilă. — ___', a: 'fals' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Tabloul', 'a fost pictat', 'de un pictor', 'celebru.'], a: 'Tabloul a fost pictat de un pictor celebru.' },
        { words: ['Aici', 'se vând', 'haine și', 'încălțăminte.'], a: 'Aici se vând haine și încălțăminte.' },
        { words: ['Poezia aceasta', 'a fost scrisă', 'de el', 'aseară.'], a: 'Poezia aceasta a fost scrisă de el aseară.' },
        { words: ['Nu se poate', 'face', 'nimic.'], a: 'Nu se poate face nimic.' },
      ] },
  ],

  sentences: [
    ['Мост построили римляне.', 'Podul a fost construit de către romani.'],
    ['Письмо было написано Томом.', 'Scrisoarea a fost scrisă de Tom.'],
    ['Игру изобрёл дьявол.', 'Jocul a fost inventat de diavol.'],
    ['Мону Лизу написал Леонардо да Винчи.', 'Mona Lisa a fost pictat de Leonardo da Vinci.'],
    ['Это было открыто в 2013 году.', 'A fost descoperit în 2013.'],
    ['Его избрали мэром.', 'El a fost ales primar.'],
    ['Тома арестовали.', 'Tom a fost arestat.'],
    ['Тома не признали виновным.', 'Tom nu a fost găsit vinovat.'],
    ['Это ещё не продано.', 'N-a fost vândut încă.'],
    ['Её соблазнил он.', 'Ea a fost sedusă de el.'],
    ['Он лишён чувства юмора.', 'El este lipsit de umor.'],
    ['Здесь продаётся одежда и обувь.', 'Aici se vând haine și încălțăminte.'],
    ['Этот товар не продаётся в Японии.', 'Acest produs nu se vinde în Japonia.'],
    ['Можно сказать и так.', 'Se poate spune și așa.'],
    ['Так это делается.', 'Așa se face asta.'],
    ['Ничего нельзя сделать.', 'Nu se poate face nimic.'],
    ['Кажется, у меня кариес.', 'Cred că am o carie.'],
    ['Запишись на приём.', 'Fă o programare.'],
    ['Он хороший врач.', 'El e un medic bun.'],
    ['Том почистил зубы.', 'Tom s-a spălat pe dinți.'],
    ['Отвези его в больницу.', 'Du-l la spital.'],
  ],
});
