/* Урок 40 · Итоговое повторение по учебнику ov2, Teste 1–4 (II. Gramatică și vocabular; ответы — «Rezolvări teste») + тексты Test 2 (затмение, сон). */
COURSE.lesson({
  id: 'L40',
  num: 40,
  title: 'Итоговое повторение B1–B2',
  intro: 'Финальный урок — экзаменационные задания из четырёх тестов учебника Ovidius (уровень B1–B2) с ответами из книги. Здесь собрано всё: падежи, местоимения, <i>al cărui</i>, времена, условное, пассив, герундий, <i>însuși</i>. Тексты — тоже из теста: научно-популярная заметка о затмении и реклама матрасов. Если ошибся — номер урока с этой темой указан в таблице ниже.',

  grammar: `
<h3 class="sub">Где что повторить</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>генитив, датив, cel mai</th><td>уроки 11, 24, 34</td></tr>
    <tr><th>местоимения: îi place, îl doare, cui</th><td>уроки 12, 17, 23</td></tr>
    <tr><th>care, pe care, de care, a cărei</th><td>уроки 25, 35</td></tr>
    <tr><th>altuia, niciun, oricăruia, toți</th><td>уроки 28, 34</td></tr>
    <tr><th>имперфект vs перфект</th><td>урок 21</td></tr>
    <tr><th>плюсквамперфект: se culcase</th><td>урок 31</td></tr>
    <tr><th>условное: ți-ar plăcea, ți-aș fi spus</th><td>уроки 22, 32</td></tr>
    <tr><th>пассив: au fost așteptați</th><td>урок 26</td></tr>
    <tr><th>герундий: așezându-se, privindu-l</th><td>урок 27</td></tr>
    <tr><th>același, celălalt, însuși</th><td>уроки 27, 38</td></tr>
  </tbody>
</table>
<p>Типичные ловушки экзамена: <b>îi plac</b> + мн. ч. (îi plac ciocolatele), <b>îl dor</b> măselele (мн. ч. подлежащего), <b>de care</b> m-am îndrăgostit (предлог глагола), <b>a cărei</b> geantă (ж. + ж.), <b>au fost așteptați</b> (пассив согласуется с подлежащим).</p>
`,

  words: [
    { group: 'Затмение и наука', items: [
      ['o eclipsă – două eclipse', 'затмение', 'Are loc o eclipsă de lună.', 'Происходит лунное затмение.', 'T12638758'],
      ['un soare', 'солнце'],
      ['o lună – două luni', 'луна; месяц'],
      ['un pământ', 'земля; Pământul — Земля'],
      ['o regiune – două regiuni', 'регион, область'],
      ['un glob – două globuri', 'шар; глобус; pe glob — на земном шаре'],
      ['o insulă – două insule', 'остров'],
      ['un observator – două observatoare', 'обсерватория'],
      ['o hartă – două hărți', 'карта'],
      ['un procent – două procente', 'процент'],
      ['un disc – două discuri', 'диск'],
      ['o margine – două margini', 'край'],
      ['un filtru – două filtre', 'фильтр'],
      ['un telescop – două telescoape', 'телескоп'],
      ['o metodă – două metode', 'метод'],
      ['o vizibilitate', 'видимость'],
      ['o durată – două durate', 'продолжительность'],
      ['a observa (observ)', 'наблюдать, замечать'],
      ['a varia (variez)', 'меняться, колебаться'],
      ['a proiecta (proiectez)', 'проецировать'],
      ['a privi (privesc)', 'смотреть'],
      ['a se produce (se produce)', 'происходить'],
      ['parțial, parțială', 'частичный'],
      ['total, totală', 'полный'],
      ['precaut, precaută', 'осторожный'],
      ['vizibil, vizibilă', 'видимый'],
      ['învecinat, învecinată', 'соседний'],
    ]},
    { group: 'Сон', items: [
      ['un somn', 'сон', 'E ora de somn.', 'Пора спать.', 'T1288372'],
      ['o saltea – două saltele', 'матрас', 'Noi punem cearșaful peste saltea.', 'Мы стелим простыню на матрас.', 'T11981603'],
      ['un cearșaf – două cearșafuri', 'простыня'],
      ['o oboseală', 'усталость'],
      ['o odihnă', 'отдых'],
      ['o treime – două treimi', 'треть'],
      ['un confort', 'комфорт'],
      ['un suport – două suporturi', 'поддержка, опора'],
      ['o memorie – două memorii', 'память'],
      ['a se odihni (mă odihnesc)', 'отдыхать'],
      ['a ezita (ezit)', 'колебаться'],
      ['odihnitor, odihnitoare', 'освежающий (о сне)'],
      ['obositor, obositoare', 'утомительный'],
      ['a lua în piept', 'встречать лицом к лицу, браться смело'],
    ]},
  ],

  texts: [
    { title: 'Eclipsa de Soare din 20 martie 2015 (Солнечное затмение)', src: ['ov2', 'Test 2, I A'],
      task: 'Найди герундии (având, fiind, întâlnindu-se), пассив (poate fi observată, va fi proiectat) и предлоги (în funcție de, de către). Сколько длилось затмение в Румынии? Как безопасно смотреть на Солнце?',
      paras: [
        ['Pe 20 martie a.c., am putut vedea „de acasă” o eclipsă de Soare, dar numai în faza parțială a ei. Eclipsa a început în jurul orei 10:45 în România și a avut maximul în jurul orei 11:55. Ea s-a terminat la 13:05, având o durată medie pentru țara noastră de două ore și 20 de minute.',
          '20 марта этого года мы могли увидеть «из дома» солнечное затмение, но только в его частичной фазе. В Румынии затмение началось около 10:45, а максимума достигло около 11:55. Закончилось оно в 13:05, продлившись в среднем по стране два часа двадцать минут.'],
        ['Acoperirea Soarelui de către Lună a variat în funcție de locul observației, fiind mai scăzută în sudul țării și mai ridicată în nord. Procentul de acoperire a Soarelui a fost situat între 40 și 55%.',
          'Закрытие Солнца Луной зависело от места наблюдения: на юге страны оно было меньше, на севере — больше. Процент закрытия Солнца составил от 40 до 55%.'],
        ['Pe glob, eclipsa totală s-a putut vedea de la Polul Nord și regiunile învecinate. Practic din toată Europa s-a văzut eclipsa, ba chiar și din Nordul Africii și din țările Israel, nordul Iranului, nordul Chinei și jumătatea estică a Mongoliei. Următoarea eclipsă de Soare vizibilă din România se va produce pe 21 iunie 2020.',
          'На земном шаре полное затмение можно было увидеть с Северного полюса и соседних районов. Затмение было видно практически из всей Европы и даже из Северной Африки, из Израиля, на севере Ирана и Китая и в восточной половине Монголии. Следующее солнечное затмение, видимое из Румынии, произойдёт 21 июня 2020 года.'],
        ['Eclipsa poate fi observată fără instrumente astronomice. Puteți privi spre Soare, în siguranță, folosind un filtru de sudură verde.',
          'Затмение можно наблюдать без астрономических инструментов. Смотреть на Солнце безопасно можно через зелёный сварочный фильтр.'],
        ['Cei ce au un instrument astronomic trebuie să fie foarte precauți în observarea eclipsei. Se poate folosi o metodă sigură, metoda proiecției. În spatele telescopului sau lunetei, la ocular, se pune un carton alb sau o foaie albă. Discul Soarelui va fi proiectat pe foaie unde poate fi observată eclipsa de către mai mulți privitori deodată.',
          'Тем, у кого есть астрономический инструмент, нужно быть очень осторожными при наблюдении затмения. Можно использовать надёжный метод — метод проекции. Позади телескопа или подзорной трубы, у окуляра, ставят белый картон или белый лист. Диск Солнца проецируется на лист, и затмение могут наблюдать сразу несколько зрителей.'],
      ],
      notes: [
        ['a.c. (anul curent)', 'текущего года'],
        ['de către', 'кем (в пассиве)'],
        ['ba chiar', 'и даже'],
        ['din 5 în 5 minute', 'каждые 5 минут'],
      ],
    },
    { title: 'Cum îmi aleg salteaua? (Как выбрать матрас?)', src: ['ov2', 'Test 2, I B'],
      task: 'Найди формы imperativ на «ты» (asigură-te, gândește-te, nu mai ezita). Что может случиться, если плохо спать?',
      paras: [
        ['Pe oricare saltea poți să dormi, dar nu pe oricare te poți odihni cu adevărat! Salteaua este cea care face diferența între o dimineață în care abia aștepți să iei în piept o nouă zi și una în care simți că încă te apasă cumplit oboseala de ieri.',
          'Спать можно на любом матрасе, но по-настоящему отдохнуть — не на любом! Именно матрас делает разницу между утром, когда ты не можешь дождаться, чтобы встретить новый день, и утром, когда тебя всё ещё давит вчерашняя усталость.'],
        ['Suntem miliarde de oameni pe Pământ și șansele să găsești doi care dorm la fel sunt nule, dar absolut toți avem nevoie de același lucru: un somn odihnitor după fiecare zi obositoare.',
          'Нас на Земле миллиарды, и шансов найти двоих, кто спит одинаково, нет, но абсолютно всем нужно одно и то же: освежающий сон после каждого утомительного дня.'],
        ['Milioane de oameni nu reușesc să se odihnească, iar acest lucru poate duce la apatie, probleme de memorie, neputința de a face anumite lucruri, incapacitate de concentrare sau, în cazuri extreme, chiar și la halucinații.',
          'Миллионы людей не могут отдохнуть, а это может привести к апатии, проблемам с памятью, неспособности что-то делать, неспособности сосредоточиться и в крайних случаях даже к галлюцинациям.'],
      ],
      notes: [
        ['abia aștepți să', 'ты не можешь дождаться, чтобы'],
        ['șansele sunt nule', 'шансы нулевые'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 't1', type: 'choice', title: 'Тест 1: выбери правильную форму',
      help: 'Из учебника (ov2, Test 1, II B); ответы — из ключа книги.',
      items: [
        { q: 'Când am intrat în clasă, profesoara ___ pe tablă cuvintele noi din lecție.', opts: ['scria', 'se scrie', 's-a scris'], a: 'scria' },
        { q: 'În fiecare vacanță ne întâlnim cu ___ prieteni ca să mergem la mare.', opts: ['acești', 'acele', 'acest'], a: 'acești' },
        { q: 'Poți ___ examenul acesta numai dacă ai învățat cu seriozitate.', opts: ['să iei', 'să luăm', 'să ia'], a: 'să iei' },
        { q: '___ sunt studenții care au dat examen ieri la limba română?', opts: ['Cine', 'Pe cine', 'Cui'], a: 'Cine' },
        { q: '___ meu nu poate ajunge azi la Constanța.', opts: ['Fratele', 'Frate', 'Frați'], a: 'Fratele' },
        { q: 'Mariei ___ cel mai mult ciocolata.', opts: ['îi place', 'o plac', 'îi plac'], a: 'îi place' },
        { q: 'Fata, ___ m-am îndrăgostit prima dată, este Maria.', opts: ['de care', 'pe care', 'care'], a: 'de care' },
        { q: 'Hans merge la stomatolog pentru că ___ măselele.', opts: ['îl dor', 'o doare', 'îl doare'], a: 'îl dor' },
        { q: 'Maria și Ioana ___ împreună la facultate anul viitor.', opts: ['o să meargă', 'o să merg', 'merge'], a: 'o să meargă' },
        { q: 'Îmi place să-i ofer flori ___.', opts: ['unei fete frumoase', 'unor fete frumoase', 'la o fată frumoasă'], a: 'unei fete frumoase' },
      ] },
    { id: 't2', type: 'choice', title: 'Тест 2: выбери правильную форму',
      help: 'Из учебника (ov2, Test 2, II B); ответы — из ключа книги.',
      items: [
        { q: 'Ce ție nu-ți place ___ nu-i face.', opts: ['altuia', 'altul', 'altui'], a: 'altuia' },
        { q: 'Nu știa ___ coleg de grupă.', opts: ['niciun', 'nimeni', 'nicio'], a: 'niciun' },
        { q: 'Dacă vrei să rămâi acasă singur este treaba ___.', opts: ['ta', 'tău', 'tale'], a: 'ta' },
        { q: '___ îi dai cursurile de engleză?', opts: ['Cui', 'La cine', 'Ai cui'], a: 'Cui' },
        { q: 'Pentru că nu știa cum ___ la facultate, a luat un taxi.', opts: ['să ajungă', 'a ajunge', 'de ajuns'], a: 'să ajungă' },
        { q: 'Profesoara ___ elevă a fost lăudată este colega mea.', opts: ['a cărei', 'ale cărei', 'ai cărei'], a: 'a cărei' },
        { q: '___ studenții încearcă să ia note mari la examene.', opts: ['Toți', 'Toate', 'Tot'], a: 'Toți' },
      ] },
    { id: 't4', type: 'choice', title: 'Тест 4: выбери правильную форму',
      help: 'Из учебника (ov2, Test 4, II B); ответы — из ключа книги.',
      items: [
        { q: 'Când am sosit eu, el deja ___ și nu l-am mai trezit.', opts: ['se culcase', 's-ar culca', 's-a culcat'], a: 'se culcase' },
        { q: 'Ca să-și construiască o casă, Radu s-a adresat ___ arhitect ca și mine.', opts: ['aceluiași', 'aceleiași', 'același'], a: 'aceluiași' },
        { q: 'Dacă vrei să fii sigur, cere părerea și ___ specialiști în materie.', opts: ['celorlalți', 'celorlalte', 'celuilalt'], a: 'celorlalți' },
        { q: '___ sunt opiniile acestea?', opts: ['Ale cui', 'Al cui', 'Ai cui'], a: 'Ale cui' },
        { q: '___ zile în România au fost foarte dificile.', opts: ['Primele mele', 'Primii mei', 'Prima mea'], a: 'Primele mele' },
        { q: 'Fata ___ geantă a fost furată în Mall, era Maria cea neatentă.', opts: ['a cărei', 'ale cărei', 'ai cărei'], a: 'a cărei' },
        { q: '___ asta de atunci dacă mă întrebai.', opts: ['Ți-aș fi spus', 'Îți spun', 'Ți-am spus'], a: 'Ți-aș fi spus' },
        { q: '___ dintre studenți i se poate acorda premiul pentru cea mai bună lucrare.', opts: ['Oricăruia', 'Oricare', 'Oricine'], a: 'Oricăruia' },
        { q: 'Copiii ___ la aeroport de tatăl lor.', opts: ['au fost așteptați', 'au fost așteptat', 'a fost așteptați'], a: 'au fost așteptați' },
        { q: 'Pe Mihai ___ l-a certat pentru ceea ce a făcut.', opts: ['însuși', 'înseși', 'însăși'], a: 'însuși' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (затмение)',
      help: 'Утверждения из учебника (ov2, Test 2, I A); ответы — из ключа книги.',
      items: [
        { q: 'În România eclipsa nu a fost vizibilă. — ___', a: 'fals' },
        { q: 'Procentul de acoperire a Soarelui a fost situat între 40 și 55%. — ___', a: 'adevărat' },
        { q: 'În România, eclipsa de soare a avut o durată medie de două ore și 20 de minute. — ___', a: 'adevărat' },
        { q: 'Eclipsa a început în jurul orei 10:15 în România și a avut maximul în jurul orei 10:55. — ___', a: 'fals' },
        { q: 'Acoperirea Soarelui de către Lună nu a variat în funcție de locul observației. — ___', a: 'fals' },
        { q: 'Eclipsa totală s-a putut vedea de la Polul Nord și regiunile învecinate. — ___', a: 'adevărat' },
        { q: 'Eclipsa nu poate fi observată fără instrumente astronomice. — ___', a: 'fals' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения из текстов урока (ov2, Test 2).',
      items: [
        { words: ['Ea s-a terminat', 'la 13:05,', 'având', 'o durată medie', 'de două ore.'], a: 'Ea s-a terminat la 13:05, având o durată medie de două ore.' },
        { words: ['Îți petreci', 'o treime', 'din viață', 'în pat.'], a: 'Îți petreci o treime din viață în pat.' },
      ] },
  ],

  sentences: [
    ['Происходит лунное затмение.', 'Are loc o eclipsă de lună.'],
    ['Мне хочется спать.', 'Mi-e somn.'],
    ['Спокойной ночи и сладких снов!', 'Noapte bună și somn ușor!'],
    ['Пора спать.', 'E ora de somn.'],
    ['Том разговаривает во сне.', 'Tom vorbește în somn.'],
    ['Проветри матрас.', 'Aerisește salteaua.'],
    ['Мы стелим простыню на матрас.', 'Noi punem cearșaful peste saltea.'],
  ],
});
