/* Урок 38 · по учебнику umft U5, упр. 20 (типы пациентов: регистр речи) + descr B2 (вежливые и усилительные местоимения). */
COURSE.lesson({
  id: 'L38',
  num: 38,
  title: 'Регистр речи. dumneata, dânsul, însumi',
  intro: 'В румынском три уровня вежливости, а не два: <i>tu</i> — ты, <i>dumneata</i> — полувежливое «вы» (к знакомым старшим, слегка старомодно), <i>dumneavoastră</i> — полное «вы». О третьем лице тоже вежливо: <i>dânsul, dânsa</i> — «он, она» с уважением; <i>dumnealui, dumneaei</i>. Плюс <i>însumi, însăși</i> — «сам, сама». Тема — разговор врача с пациентами: кто говорит вежливо, а кто грубит.',

  grammar: `
<h3 class="sub">1. Вежливое «вы»</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>кто</th><th>кому / чей</th><th>глагол</th></tr></thead>
  <tbody>
    <tr><th>ты</th><td>tu</td><td>ție, -ți; al tău</td><td>2 л. ед.: faci</td></tr>
    <tr><th>полувежл.</th><td>dumneata</td><td>dumitale</td><td>2 л. ед.: faci</td></tr>
    <tr><th>вежливое</th><td>dumneavoastră</td><td>dumneavoastră</td><td>2 л. мн.: faceți</td></tr>
  </tbody>
</table>
<p class="cmp"><i>Dumneavoastră</i> требует глагол во мн. ч., даже если человек один: <i>Dumneavoastră ce <b>credeți</b>?</i> А <i>dumneata</i> — в ед. ч.: <i>Dumneata <b>ești</b> traducător?</i></p>

<h3 class="sub">2. Вежливое «он, она»</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>он</th><td>el → <b>dânsul</b>, <b>dumnealui</b></td></tr>
    <tr><th>она</th><td>ea → <b>dânsa</b>, <b>dumneaei</b>: Îl știi pe tatăl <b>dumneaei</b>?</td></tr>
    <tr><th>они</th><td>ei / ele → <b>dânșii, dânsele</b>, <b>dumnealor</b></td></tr>
  </tbody>
</table>
<p>Обращения: <i>domnule (doctor)</i>, <i>doamnă</i>, <i>domnișoară</i>; в письме — <i>Stimate domnule…, Stimată doamnă…</i></p>

<h3 class="sub">3. Усилительное «сам»</h3>
<table class="rule small conj1">
  <tbody>
    <tr><th>eu</th><td>însumi / însămi</td></tr>
    <tr><th>tu</th><td>însuți / însăți</td></tr>
    <tr><th>el / ea</th><td>însuși / însăși</td></tr>
    <tr><th>noi</th><td>înșine / însene</td></tr>
    <tr><th>voi</th><td>înșivă / însevă</td></tr>
    <tr><th>ei / ele</th><td>înșiși / înseși</td></tr>
  </tbody>
</table>
<p><i>Eu <b>însumi</b> nu mănânc carne.</i> <i>Vorbesc cu mine <b>însumi</b>.</i> <i>El <b>însuși</b> a făcut-o.</i> <i>Doctore, vindecă-te pe tine <b>însuți</b>.</i></p>
`,

  words: [
    { group: 'Вежливость', items: [
      ['dumneata', 'вы (полувежливое, к одному)', 'Dumneata ești traducător?', 'Вы переводчик?', 'T4468502'],
      ['dumneavoastră', 'вы (вежливое)'],
      ['dânsul, dânsa', 'он, она (вежливо)'],
      ['dumnealui, dumneaei', 'он, она; его, её (вежливо)', 'Îl știi pe tatăl dumneaei?', 'Ты знаешь её отца?', 'T986465'],
      ['însumi', 'сам (я)', 'Eu însumi nu mănânc carne.', 'Я сам не ем мясо.', 'T12078474'],
      ['însuți', 'сам (ты)', 'Ai scris tu însuți asta?', 'Ты сам это написал?', 'T12325943'],
      ['însuși', 'сам (он)', 'El însuși a făcut-o.', 'Он сам это сделал.', 'T5138413'],
      ['însăși', 'сама (она)', 'Mary intenționează să facă asta ea însăși.', 'Мэри собирается сделать это сама.', 'T9028779'],
      ['domnule', 'господин (обращение)', 'Va rog să intrați, domnule.', 'Прошу, входите, господин.', 'T8563972'],
      ['doamnă', 'госпожа', 'Poftiți, doamnă, serviți-vă!', 'Пожалуйста, мадам, угощайтесь!', 'T405977'],
      ['domnișoară', 'девушка, барышня (обращение)'],
      ['stimat, stimată', 'уважаемый'],
      ['politicos, politicoasă', 'вежливый'],
      ['nepoliticos, nepoliticoasă', 'невежливый', 'Ea folosește cuvinte nepoliticoase.', 'Она использует грубые слова.', 'T8190683'],
      ['a tutui (tutuiesc)', 'обращаться на «ты»'],
      ['a-și cere scuze', 'извиняться', 'Ți-ai cerut scuze față de doamnă?', 'Ты извинился перед дамой?', 'T14097397'],
    ]},
    { group: 'У врача: типы пациентов', items: [
      ['un tip – două tipuri', 'тип'],
      ['sociabil, sociabilă', 'общительный'],
      ['autoritar, autoritară', 'властный'],
      ['indiferent, indiferentă', 'равнодушный'],
      ['dependent, dependentă', 'зависимый'],
      ['antisocial, antisocială', 'необщительный, асоциальный'],
      ['încrezător, încrezătoare', 'доверчивый, уверенный'],
      ['o carie – două carii', 'кариес'],
      ['un nerv – doi nervi', 'нерв'],
      ['o rădăcină – două rădăcini', 'корень'],
      ['un molar – doi molari', 'коренной зуб'],
      ['o radiografie – două radiografii', 'рентгеновский снимок'],
      ['o încredere', 'доверие'],
      ['o experiență – două experiențe', 'опыт'],
      ['a extrage (extrag)', 'удалять (зуб)'],
      ['a salva (salvez)', 'спасать'],
      ['a se pricepe (mă pricep)', 'разбираться, уметь'],
      ['a scăpa (scap)', 'избавиться; сбежать'],
      ['a anestezia (anesteziez)', 'обезболивать'],
      ['a-i păsa (îmi pasă)', 'волновать, быть небезразличным'],
      ['simpatic, simpatică', 'симпатичный, приятный'],
      ['ceas de ceas', 'каждый час, постоянно'],
      ['a fi la curent cu', 'быть в курсе'],
      ['precis', 'наверняка; точно'],
    ]},
  ],

  texts: [
    { title: 'Pacienții (Пациенты)', src: ['umft', 'U5, упр. 20'],
      task: 'Кто из пациентов говорит врачу «ты», а кто — «вы»? Определи тип каждого: sociabil, autoritar, indiferent, antisocial. Найди формы imperativ на «ты» и на «вы».',
      paras: [
        ['1. Lasă-mă, domnule, în pace cu salvatul! Nici nu pot dormi noaptea, așa de tare mă doare! Nu mai vreau să trăiesc cu durerea ceas de ceas! Scoate-l și gata, am scăpat de grijă! Scoate-l chiar azi și am încheiat! Trebuie să-l scoți acum, imediat!',
          '1. Оставь меня, господин, в покое со своим спасением! Я ночами спать не могу — так болит! Не хочу больше жить с болью каждый час! Вырви его — и всё, избавился от забот! Вырви прямо сегодня, и дело с концом! Ты должен вырвать его сейчас же!'],
        ['3. Nu-mi pasă, doar faceți cumva să nu mă mai doară. Trece ea și asta. Cu cât mai repede, cu atât mai bine.',
          '3. Мне всё равно, только сделайте как-нибудь, чтобы больше не болело. Пройдёт и это. Чем скорее, тем лучше.'],
        ['4. Ce părere să am eu?! Ce, eu sunt doctor?! Oricum, dumneavoastră faceți cum vreți, de unde pot să știu eu ce faceți acolo? Stați, mai bine nu! Ce vârstă aveți? Nu cumva sunteți cam tânăr ca să fiți deja medic? Nu-mi sunteți simpatic. Nu prea cred că vă pricepeți... Mai bine să caut un medic cu experiență. La revedere!',
          '4. Какое у меня может быть мнение?! Я что, врач?! В любом случае делайте как хотите — откуда мне знать, что вы там делаете? Стойте, лучше не надо! Сколько вам лет? Не слишком ли вы молоды, чтобы уже быть врачом? Вы мне не нравитесь. Не очень-то верю, что вы в этом разбираетесь… Лучше поищу опытного врача. До свидания!'],
        ['5. Sunt de acord cu dumneavoastră. Ce bine că e posibil să-l salvați! Cred și eu că un dinte este foarte important și e excelent dacă mă folosesc de el cât mai mult timp. Începem tratamentul endodontic, fac radiografia chiar azi.',
          '5. Я с вами согласен. Как хорошо, что его можно спасти! Я тоже считаю, что зуб — это очень важно, и прекрасно, если я смогу пользоваться им как можно дольше. Начинаем лечение каналов, снимок сделаю прямо сегодня.'],
        ['Și să știți că apreciez că sunteți tânăr, la medicii tineri încă se mai simte pasiunea pentru profesie și interesul pentru pacient. Precis sunteți la curent cu toate noutățile tehnice.',
          'И знайте, я ценю, что вы молоды: у молодых врачей ещё чувствуется страсть к профессии и интерес к пациенту. Наверняка вы в курсе всех технических новинок.'],
      ],
      notes: [
        ['lasă-mă în pace', 'оставь меня в покое'],
        ['și gata / și am încheiat', 'и всё, и дело с концом'],
        ['trece ea și asta', 'пройдёт и это'],
        ['nu cumva…?', 'не… ли? (подозрение)'],
        ['să știți că', 'знайте, что (вежливо)'],
      ],
    },
  ],

  dialogues: [],

  sets: [
    { id: 'type', type: 'choice', opts: ['autoritar', 'indiferent', 'antisocial', 'sociabil'], title: 'Тип пациента',
      help: 'По тексту урока (umft, U5, упр. 20b).',
      items: [
        { q: 'Pacientul 1 (Lasă-mă, domnule, în pace…) este ___.', a: 'autoritar' },
        { q: 'Pacientul 3 (Nu-mi pasă…) este ___.', a: 'indiferent' },
        { q: 'Pacientul 4 (Ce părere să am eu?!) este ___.', a: 'antisocial' },
        { q: 'Pacientul 5 (Sunt de acord cu dumneavoastră…) este ___.', a: 'sociabil' },
      ] },
    { id: 'adj', type: 'choice', title: 'Реплика врача: согласуй прилагательное',
      help: 'Из учебника (umft, U5, упр. 20a).',
      items: [
        { q: 'Această carie este destul de ___.', opts: ['profund', 'profundă', 'profunde'], a: 'profundă' },
        { q: 'Scoatem nervul ___, curățim canalele dentare și apoi obturăm.', opts: ['afectat', 'afectată', 'afectați'], a: 'afectat' },
        { q: 'Veți face o radiografie, să vedem dacă sunt ___ canalele radiculare.', opts: ['drept', 'dreaptă', 'drepte'], a: 'drepte' },
        { q: 'Totuși, în caz ___, dacă nu reușim salvarea, voi extrage molarul.', opts: ['extrem', 'extremă', 'extreme'], a: 'extrem' },
      ] },
    { id: 'reg', type: 'choice', title: 'Ты или вы?',
      help: 'Формы из текста урока и Tatoeba.',
      items: [
        { q: 'Dumneavoastră ce ___? (думать)', opts: ['credeți', 'crezi', 'crede'], a: 'credeți' },
        { q: 'Dumneata ___ traducător?', opts: ['ești', 'sunteți', 'este'], a: 'ești' },
        { q: 'Va rog să ___, domnule.', opts: ['intrați', 'intri', 'intră'], a: 'intrați' },
        { q: 'Poftiți, doamnă, ___!', opts: ['serviți-vă', 'servește-te', 'servește-vă'], a: 'serviți-vă' },
        { q: 'Doctore, vindecă-te pe tine ___.', opts: ['însuți', 'însumi', 'însuși'], a: 'însuți' },
        { q: 'Vorbesc cu mine ___.', opts: ['însumi', 'însuți', 'însăși'], a: 'însumi' },
        { q: 'Mary s-a depășit pe ea ___ de data asta.', opts: ['însăși', 'însuși', 'însumi'], a: 'însăși' },
        { q: 'Bătrânul vorbește câteodată cu el ___.', opts: ['însuși', 'însăși', 'însumi'], a: 'însuși' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Предложения — Tatoeba.',
      items: [
        { words: ['Îl voi duce', 'eu însumi', 'acolo.'], a: 'Îl voi duce eu însumi acolo.' },
        { words: ['Te-ai depășit', 'pe tine', 'însuți.'], a: 'Te-ai depășit pe tine însuți.' },
        { words: ['Îl știi', 'pe tatăl', 'dumneaei?'], a: 'Îl știi pe tatăl dumneaei?' },
      ] },
  ],

  sentences: [
    ['Вы переводчик?', 'Dumneata ești traducător?'],
    ['Ты знаешь её отца?', 'Îl știi pe tatăl dumneaei?'],
    ['Её исследования внесли большой вклад в развитие науки.', 'Studiile dumneaei au contribuit foarte mult la dezvoltarea cercetării științifice.'],
    ['Сейчас, господин.', 'Imediat, domnule.'],
    ['Спасибо, господин.', 'Mulțumesc, domnule.'],
    ['Какая чудесная дама!', 'Ce doamnă minunată!'],
    ['Ты извинился перед дамой?', 'Ți-ai cerut scuze față de doamnă?'],
    ['Я разговариваю сам с собой.', 'Vorbesc cu mine însumi.'],
    ['Я сам не ем мясо.', 'Eu însumi nu mănânc carne.'],
    ['Я сам его туда отведу.', 'Îl voi duce eu însumi acolo.'],
    ['Я сам о ней позабочусь.', 'Mă voi ocupa eu însumi de ea.'],
    ['Ты сам это написал?', 'Ai scris tu însuți asta?'],
    ['Примирись с собой.', 'Împacă-te cu tine însuți.'],
    ['Ты превзошёл себя.', 'Te-ai depășit pe tine însuți.'],
    ['Врачу, исцелися сам.', 'Doctore, vindecă-te pe tine însuți.'],
    ['Он сам не свой.', 'Nu este el însuși.'],
    ['Он сам это сделал.', 'El însuși a făcut-o.'],
    ['Том сказал, что сделает это сам.', 'Tom a spus că va face asta el însuși.'],
    ['Мэри на этот раз превзошла саму себя.', 'Mary s-a depășit pe sine însăși de data asta.'],
    ['Мэри собирается сделать это сама.', 'Mary intenționează să facă asta ea însăși.'],
    ['Она использует грубые слова.', 'Ea folosește cuvinte nepoliticoase.'],
  ],
});
