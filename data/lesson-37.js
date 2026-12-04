/* Урок 37 · по учебнику ov2 U7 («Rețelele de socializare, păreri pro și contra») + ov2 U2 + descr B2 (уступка, следствие, сравнение; выражение мнения). */
COURSE.lesson({
  id: 'L37',
  num: 37,
  title: 'Уступка, следствие, «как будто»',
  intro: 'Для спора нужны связки: <i>chiar dacă</i> — даже если, <i>cu toate acestea</i> — тем не менее, <i>atât de… încât</i> — так… что, <i>prin urmare</i> — следовательно, <i>de parcă / ca și cum</i> — как будто, <i>pe măsură ce</i> — по мере того как. И формулы мнения: <i>în opinia mea, sunt de acord, pe de o parte… pe de altă parte</i>. Тема — дискуссия «за и против» соцсетей.',

  grammar: `
<h3 class="sub">1. Уступка: хотя, даже если</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>хотя</th><td><b>deși, cu toate că</b> + изъяв.: Deși este bogat, nu este fericit.</td></tr>
    <tr><th>даже если</th><td><b>chiar dacă</b>: Chiar dacă plouă, vom călători.</td></tr>
    <tr><th>тем не менее</th><td><b>totuși, cu toate acestea, însă</b>: Cu toate acestea, creează dependență.</td></tr>
  </tbody>
</table>
<p><i>Chiar dacă</i> + условное — гипотеза: <i>Chiar dacă aș fi interesat, nu am timp.</i></p>

<h3 class="sub">2. Следствие</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>так… что</th><td><b>atât de / așa de</b> + прил. + <b>încât</b>: Erau atât de îngroziți încât nu se puteau mișca.</td></tr>
    <tr><th>так что</th><td><b>astfel încât, așa că</b></td></tr>
    <tr><th>следовательно</th><td><b>deci, prin urmare, în consecință</b>: Prin urmare, el a reușit.</td></tr>
  </tbody>
</table>

<h3 class="sub">3. «Как будто», «по мере того как»</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>как будто</th><td><b>ca și cum / de parcă</b> + условное: Se simțea ca și cum <b>ar fi fost</b> în vis. Se comportă de parcă nu i-<b>ar păsa</b>.</td></tr>
    <tr><th>разг.</th><td><b>de parcă</b> + изъяв.: Tom arăta de parcă urma să leșine.</td></tr>
    <tr><th>по мере того как</th><td><b>pe măsură ce</b>: Pe măsură ce îmbătrânim, pasiunile se estompează.</td></tr>
  </tbody>
</table>

<h3 class="sub">4. Мнение</h3>
<p><i>În opinia mea / după părerea mea / din punctul meu de vedere</i> — по-моему. <i>Sunt de acord (cu tine)</i> — согласен. <i>Nu sunt de acord</i>. <i>Pe de o parte… pe de altă parte</i>. <i>Ce părere ai?</i></p>
`,

  words: [
    { group: 'Дискуссия', items: [
      ['o părere – două păreri', 'мнение', 'Deci, ce părere ai?', 'Ну, что ты думаешь?', 'T8871945'],
      ['o opinie – două opinii', 'мнение'],
      ['un argument – două argumente', 'довод'],
      ['un avantaj – două avantaje', 'преимущество'],
      ['un dezavantaj – două dezavantaje', 'недостаток'],
      ['un efect – două efecte', 'эффект, последствие'],
      ['un risc – două riscuri', 'риск'],
      ['un comportament – două comportamente', 'поведение'],
      ['o anxietate', 'тревожность'],
      ['o depresie – două depresii', 'депрессия'],
      ['o umilință – două umilințe', 'унижение'],
      ['o furie', 'ярость'],
      ['o lipsă – două lipsuri', 'нехватка'],
      ['un cercetător – doi cercetători', 'исследователь'],
      ['un adult – doi adulți', 'взрослый'],
      ['a fi de acord', 'соглашаться', 'Sunt de acord cu evaluarea ta.', 'Согласен с твоей оценкой.', 'T6638298'],
      ['a declanșa (declanșez)', 'вызывать, запускать'],
      ['a afecta (afectez)', 'влиять, вредить'],
      ['a imita (imit)', 'подражать'],
      ['a promova (promovez)', 'продвигать'],
      ['a analiza (analizez)', 'анализировать'],
      ['a limita (limitez)', 'ограничивать'],
      ['a se răzgândi (mă răzgândesc)', 'передумать', 'S-ar putea totuși să se răzgândească.', 'Она всё-таки может передумать.', 'T9263218'],
      ['predispus, predispusă', 'предрасположенный'],
      ['nerealist, nerealistă', 'нереалистичный'],
      ['o dezbatere – două dezbateri', 'дебаты, обсуждение'],
      ['o concluzie – două concluzii', 'вывод'],
    ]},
    { group: 'Связки', items: [
      ['chiar dacă', 'даже если; хотя', 'Chiar dacă plouă, vom călători.', 'Даже если пойдёт дождь, мы поедем.', 'T13596749'],
      ['cu toate acestea', 'тем не менее', 'Cu toate acestea, ea iubea copiii și era mulțumită de munca sa.', 'Тем не менее она любила детей и была довольна работой.', 'T6727144'],
      ['totuși', 'всё же', 'Totuși, este păcat.', 'И всё же жаль.', 'T10745667'],
      ['însă', 'однако', 'Ți-aș da orice însă nu și asta.', 'Я дал бы тебе что угодно, но не это.', 'T769357'],
      ['atât de… încât', 'так… что', 'Mi-e atât de dor de tine încât plâng.', 'Я так по тебе скучаю, что плачу.', 'T13014111'],
      ['prin urmare', 'следовательно', 'Prin urmare, el a reușit.', 'Таким образом, он преуспел.', 'T13603871'],
      ['deci', 'итак, значит', 'Cuget, deci exist.', 'Мыслю, следовательно, существую.', 'T2577806'],
      ['ca și cum', 'как будто', 'Se simțea ca și cum ar fi fost în vis.', 'Ему казалось, будто он во сне.', 'T1136933'],
      ['de parcă', 'как будто', 'Tom se comportă de parcă nu i-ar păsa.', 'Том ведёт себя так, будто ему всё равно.', 'T10167439'],
      ['pe măsură ce', 'по мере того как', 'Rândunelele pleacă pe măsură ce se apropie iarna.', 'Ласточки улетают по мере приближения зимы.', 'T12342341'],
      ['spre deosebire de', 'в отличие от'],
      ['în opinia mea', 'по моему мнению'],
      ['pe de o parte… pe de altă parte', 'с одной стороны… с другой'],
    ]},
  ],

  texts: [
    { title: 'Rețelele de socializare: păreri pro și contra (Соцсети: за и против)', src: ['ov2', 'U7, упр. 1'],
      task: 'Найди связки (spre deosebire de, ceea ce, conform, deoarece). Какие последствия соцсетей названы? Согласен ли ты? Используй chiar dacă, cu toate acestea, în opinia mea.',
      paras: [
        ['Cercetătorii de la Universitatea din Pittsburgh au studiat obiceiurile a circa 1.700 de adulți cu vârste cuprinse între 19 și 32 de ani, cu privire la utilizarea rețelelor de socializare și au descoperit că persoanele care foloseau des rețelele de socializare erau de trei ori mai predispuse la a avea dificultăți în a adormi, spre deosebire de persoanele care nu stau foarte mult timp pe rețelele sociale.',
          'Исследователи из Питтсбургского университета изучили привычки около 1700 взрослых в возрасте от 19 до 32 лет в отношении соцсетей и обнаружили, что те, кто часто пользовался соцсетями, в три раза чаще испытывали трудности с засыпанием, в отличие от тех, кто проводит в соцсетях мало времени.'],
        ['Lipsa somnului poate conduce la alte probleme, cum ar fi: capacitate redusă de concentrare, anxietate și chiar depresie.',
          'Недосыпание может привести к другим проблемам: снижению концентрации, тревожности и даже депрессии.'],
        ['Atunci când oamenii postează poze din vacanțe sau poze cu mașinile, casele și animalele de companie declanșează, uneori, sentimente de invidie în rândul prietenilor lor virtuali. Aceste sentimente pot varia de la furie la umilință, afectând adesea stima de sine.',
          'Когда люди выкладывают фото из отпуска или фото машин, домов и питомцев, это иногда вызывает зависть у их виртуальных друзей. Эти чувства могут варьироваться от злости до унижения и часто бьют по самооценке.'],
        ['Conform psihologului Scott Bea, riscul este mai mare în rândul tinerilor, deoarece persoanele sub 25 de ani sunt mult mai predispuse la a imita comportamentele nesănătoase promovate de prietenii lor în mediul online.',
          'По словам психолога Скотта Би, риск выше среди молодёжи, потому что люди до 25 лет гораздо больше склонны подражать нездоровому поведению, которое продвигают их друзья онлайн.'],
        ['Ce am putea face pentru ca aceste efecte să nu existe? Să controlăm timpul petrecut pe rețelele de socializare! Este important să analizăm obiectiv timpul petrecut zilnic sau săptămânal pe aceste rețele.',
          'Что можно сделать, чтобы этих последствий не было? Контролировать время в соцсетях! Важно объективно оценивать, сколько времени мы проводим в этих сетях каждый день или неделю.'],
      ],
      notes: [
        ['cu vârste cuprinse între', 'в возрасте от… до'],
        ['cum ar fi', 'например, такие как'],
        ['în rândul', 'среди'],
        ['pentru ca… să', 'для того чтобы'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'conc', type: 'choice', title: 'Хотя, даже если, тем не менее',
      help: 'Предложения — Tatoeba и учебник (ov2, U2, «Structuri lexicale»).',
      items: [
        { q: '___ era obosit, lucra.', opts: ['Chiar dacă', 'Prin urmare', 'Pe măsură ce'], a: 'Chiar dacă' },
        { q: 'A citit cartea, ___ nu i-a plăcut.', opts: ['chiar dacă', 'deci', 'încât'], a: 'chiar dacă' },
        { q: '___ pot vorbi chineza, nu o pot citi.', opts: ['Chiar dacă', 'Prin urmare', 'De parcă'], a: 'Chiar dacă' },
        { q: 'Friptura a fost arsă din greșeală, dar ___ a avut un gust spectaculos.', opts: ['cu toate acestea', 'prin urmare', 'pe măsură ce'], a: 'cu toate acestea' },
        { q: 'Deși nu mă simt bine, ___ merg la cursuri azi.', opts: ['tot', 'deci', 'încât'], a: 'tot' },
        { q: '___, mă doare umărul.', opts: ['Totuși', 'Deci', 'Încât'], a: 'Totuși' },
      ] },
    { id: 'cons', type: 'choice', title: 'Следствие',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Erau atât de îngroziți ___ nu se puteau mișca.', opts: ['încât', 'deși', 'de parcă'], a: 'încât' },
        { q: 'Eram așa de bucuros ___ am uitat să le mulțumesc.', opts: ['încât', 'chiar dacă', 'totuși'], a: 'încât' },
        { q: 'Am atât de mult de muncă ___ voi sta încă o oră.', opts: ['încât', 'deși', 'pe măsură ce'], a: 'încât' },
        { q: 'Mașina lui nu e aici, ___ el trebuie să fi plecat.', opts: ['deci', 'deși', 'de parcă'], a: 'deci' },
        { q: 'Linda s-a născut în Anglia. ___, e britanică.', opts: ['Deci', 'Deși', 'Totuși'], a: 'Deci' },
        { q: 'Nu gândesc, ___ nu sunt.', opts: ['prin urmare', 'chiar dacă', 'ca și cum'], a: 'prin urmare' },
      ] },
    { id: 'asif', type: 'choice', title: 'Как будто',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'Se simțea ca și cum ___ în vis.', opts: ['ar fi fost', 'a fost', 'este'], a: 'ar fi fost' },
        { q: 'Tom se comportă de parcă nu i-___ păsa.', opts: ['ar', 'a', 'va'], a: 'ar' },
        { q: 'Nu arătai ca și cum ai fi ___ obosit.', opts: ['fost', 'fi', 'fiind'], a: 'fost' },
        { q: 'El arăta de parcă i-ar fi ___ rău.', opts: ['părut', 'părea', 'pare'], a: 'părut' },
        { q: '___ îmbătrânim, pasiunile se estompează și obiceiurile cresc.', opts: ['Pe măsură ce', 'De parcă', 'Chiar dacă'], a: 'Pe măsură ce' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (соцсети)',
      help: 'По тексту урока (ov2, U7).',
      items: [
        { q: 'Persoanele care folosesc des rețelele de socializare adorm mai ușor. — ___', a: 'fals' },
        { q: 'Lipsa somnului poate conduce la anxietate și depresie. — ___', a: 'adevărat' },
        { q: 'Riscul este mai mare în rândul tinerilor. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Chiar dacă', 'nu-ți place,', 'trebuie', 's-o mănânci.'], a: 'Chiar dacă nu-ți place, trebuie s-o mănânci.' },
        { words: ['Căldura', 'era așa de intensă', 'încât', 'am leșinat.'], a: 'Căldura era așa de intensă încât am leșinat.' },
        { words: ['Tom arăta', 'de parcă', 'urma', 'să leșine.'], a: 'Tom arăta de parcă urma să leșine.' },
      ] },
  ],

  sentences: [
    ['Хотя он устал, он работал.', 'Chiar dacă era obosit, lucra.'],
    ['Я не могу пойти, даже если хочу.', 'Chiar dacă vreau nu mă pot duce.'],
    ['Шарль, я слышу тебя, даже когда ты шепчешь.', 'Carol, te aud chiar dacă șoptești.'],
    ['Даже если бы мне было интересно, у меня нет времени.', 'Chiar dacă aș fi interesat, nu am timp.'],
    ['Даже если тебе не нравится, ты должен это съесть.', 'Chiar dacă nu-ți place, trebuie s-o mănânci.'],
    ['И всё же есть и другие расходы.', 'Totuși, există și alte costuri.'],
    ['Позвони мне всё равно. Ты не мешаешь.', 'Sună-mă totuși. Nu mă deranjezi.'],
    ['Мы довольно незначительны, но всё равно классные.', 'Suntem cam neînsemnați, dar grozavi cu toate acestea.'],
    ['Было так шумно, что мы не могли говорить.', 'Era așa de zgomotos încât n-am putut vorbi.'],
    ['Том был так удивлён, что потерял дар речи.', 'Tom era așa de surprins încât își pierduse glasul.'],
    ['Итак, в чём проблема?', 'Deci, care e problema?'],
    ['Итак, какой следующий ход?', 'Deci, care este următoarea mutare?'],
    ['Похоже, ты впечатлён.', 'Pari ca și cum ai fi impresionat.'],
    ['Похоже, она была впечатлена.', 'Pare de parcă a fost impresionată.'],
    ['Он выглядел так, будто сожалел.', 'El arăta de parcă i-ar fi părut rău.'],
    ['По мере того как мы стареем, страсти угасают, а привычки крепнут.', 'Pe măsură ce îmbătrânim, pasiunile se estompează și obiceiurile cresc.'],
    ['Я согласен.', 'Sunt de acord.'],
    ['Я с тобой не согласен.', 'Nu sunt de acord cu tine.'],
    ['Теперь я с тобой согласен.', 'Acum sunt de acord cu tine.'],
    ['Полностью согласен.', 'Sunt de acord, cu toată inima.'],
    ['Я за то, чтобы поехать на метро.', 'Sunt de acord să luăm metroul.'],
  ],
});
