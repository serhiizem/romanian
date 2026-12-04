/* Урок 14 · по учебнику md1 9.3–9.4 «La farmacie», «Tratamente naturiste» (местоимения в дательном). */
COURSE.lesson({
  id: 'L14',
  num: 14,
  title: 'Дательный падеж местоимений',
  intro: '«Мне», «тебе», «ему» — <i>îmi, îți, îi…</i> Ты их уже знаешь по <i>îmi place</i> (урок 6). Теперь — со всеми глаголами «давать, говорить, советовать, показывать»: <i>Îi dau numărul meu. Mi-a spus secretul.</i> И состояния: <i>mi-e foame, mi-e frig, mi-e dor de tine</i>. Тема — аптека и домашнее лечение.',

  grammar: `
<h3 class="sub">1. Кому? — короткие формы</h3>
<table class="rule small conj1">
  <thead><tr><th></th><th>настоящее</th><th>прошедшее / перед e</th><th>полная</th></tr></thead>
  <tbody>
    <tr><th>мне</th><td><b>îmi</b> dă</td><td><b>mi-</b>a dat · mi-e</td><td>mie</td></tr>
    <tr><th>тебе</th><td><b>îți</b> dă</td><td><b>ți-</b>a dat · ți-e</td><td>ție</td></tr>
    <tr><th>ему / ей</th><td><b>îi</b> dă</td><td><b>i-</b>a dat · i-e</td><td>lui / ei</td></tr>
    <tr><th>нам</th><td><b>ne</b> dă</td><td><b>ne-</b>a dat · ne e</td><td>nouă</td></tr>
    <tr><th>вам</th><td><b>vă</b> dă</td><td><b>v-</b>a dat · vă e</td><td>vouă</td></tr>
    <tr><th>им</th><td><b>le</b> dă</td><td><b>le-</b>a dat · le e</td><td>lor</td></tr>
  </tbody>
</table>
<ul>
  <li>Короткая форма — перед глаголом: <i>Îmi dai sarea, te rog? Îi scriu această scrisoare.</i></li>
  <li>В прошедшем сливается: <i>Mi-a dat niște cărți. I-am spus. Ți-am mâncat lămâia.</i></li>
  <li>В повелительном — после глагола через дефис: <i>Dă-mi! Spune-mi! Arată-mi!</i></li>
  <li>С именем — краткая форма <b>повторяется</b>: <i>Îi recomand <b>Danielei</b> un sirop. <b>Lui Tom</b> i-am dat bicicleta.</i></li>
</ul>
<p class="cmp">Не путай <i>îi</i> «ему/ей» (дательный) и <i>îi</i> «их» (винительный, урок 13): <i>Îi dau cartea</i> — даю ему книгу; <i>Îi văd</i> — вижу их.</p>

<h3 class="sub">2. Состояния: mi-e foame</h3>
<p>Где по-русски «мне холодно», по-румынски — «мне есть холод»:</p>
<table class="rule small conj1">
  <tbody>
    <tr><th>mi-e foame</th><td>я голоден</td></tr>
    <tr><th>mi-e sete</th><td>хочу пить</td></tr>
    <tr><th>mi-e frig / cald</th><td>мне холодно / жарко</td></tr>
    <tr><th>mi-e somn</th><td>хочу спать</td></tr>
    <tr><th>mi-e rău</th><td>мне плохо</td></tr>
    <tr><th>mi-e frică / teamă</th><td>мне страшно</td></tr>
    <tr><th>mi-e dor de…</th><td>скучаю по…</td></tr>
  </tbody>
</table>
<p>Полностью: <i>îmi este frig</i>; кратко: <i>mi-e frig, ți-e frig?</i></p>
`,

  words: [
    { group: 'В аптеке', items: [
      ['o farmacie – două farmacii', 'аптека'],
      ['un farmacist – doi farmaciști', 'фармацевт (ж. farmacistă)'],
      ['o pastilă – două pastile', 'таблетка', 'Ce fel de pastile sunt acelea?', 'Что это за таблетки?', 'T9400542'],
      ['o tabletă – două tablete', 'таблетка', 'Luați o tabletă la 3 ore.', 'Принимайте по таблетке каждые 3 часа.'],
      ['un sirop – două siropuri', 'сироп', 'Dă-mi siropul.', 'Дай мне сироп.', 'T13626748'],
      ['o tuse', 'кашель; sirop de tuse — сироп от кашля'],
      ['o vitamină – două vitamine', 'витамин', 'Este plin de vitamine.', 'Он полон витаминов.', 'T13626579'],
      ['un plasture – doi plasturi', 'пластырь'],
      ['un bandaj – două bandaje', 'бинт, повязка', 'Cum aplic un bandaj?', 'Как наложить повязку?', 'T12401436'],
      ['un termometru – două termometre', 'градусник'],
      ['o picătură – două picături', 'капля; picături de nas — капли в нос'],
      ['o răceală – două răceli', 'простуда', 'Am prins o răceală.', 'Я простудился.', 'T9007355'],
      ['o gripă', 'грипп', 'Mary a avut gripă.', 'У Мэри был грипп.', 'T6732303'],
      ['un os – două oase', 'кость', 'Există multe oase în corpul tău.', 'В твоём теле много костей.', 'T9952609'],
      ['o sănătate', 'здоровье; Sănătate! — Будь здоров!', 'Sănătate!', 'Будь здоров!', 'T3159544'],
      ['un sfat – două sfaturi', 'совет', 'Vă sunt foarte recunoscător pentru sfat.', 'Я вам очень благодарен за совет.', 'T2704951'],
    ]},
    { group: 'Домашнее лечение', items: [
      ['o miere', 'мёд', 'Fac un ceai cu miere.', 'Я делаю чай с мёдом.', 'T13554767'],
      ['o lămâie – două lămâi', 'лимон', 'Ți-am mâncat lămâia.', 'Я съел твой лимон.', 'T12169713'],
      ['un usturoi', 'чеснок', 'Ai mâncat usturoi?', 'Ты ел чеснок?', 'T8773580'],
      ['o ceapă – două cepe', 'лук', 'După adăugați o ceapă.', 'Потом добавьте луковицу.', 'T14126090'],
      ['un fruct – două fructe', 'фрукт', 'Nu mănânc fructe.', 'Я не ем фрукты.', 'T8427948'],
      ['o legumă – două legume', 'овощ', 'Mănâncă multe legume.', 'Ешь много овощей.', 'T5156198'],
    ]},
    { group: 'Глаголы', items: [
      ['a recomanda (recomand)', 'советовать, рекомендовать', 'Poți recomanda un dicționar bun?', 'Можешь посоветовать хороший словарь?', 'T5210445'],
      ['a da (dau)', 'давать', 'Îmi dai sarea, te rog?', 'Передашь мне соль, пожалуйста?', 'T11759678'],
      ['a spune (spun)', 'говорить, сказать', 'El mi-a spus secretul.', 'Он рассказал мне свой секрет.', 'T10270832'],
      ['a arăta (arăt)', 'показывать; выглядеть', 'Aș putea să vă arăt orașul.', 'Я мог бы показать вам город.', 'T10784964'],
      ['a scrie (scriu)', 'писать', 'Îi scriu această scrisoare.', 'Я пишу ей это письмо.', 'T10747609'],
      ['a lipsi (lipsesc)', 'отсутствовать; îmi lipsești — мне тебя не хватает', 'Îmi vei lipsi.', 'Я буду по тебе скучать.', 'T2705311'],
      ['a se simți (mă simt)', 'чувствовать себя', 'Cum te simți?', 'Как самочувствие?', 'T5908810'],
      ['a se îmbolnăvi (mă îmbolnăvesc)', 'заболеть', 'Ne-am îmbolnăvit.', 'Мы заболели.', 'T9632364'],
      ['a se trata (mă tratez)', 'лечиться'],
      ['a costa (costă)', 'стоить', 'Cât costă aceste medicamente?', 'Сколько стоят эти лекарства?'],
    ]},
    { group: 'Мне холодно', items: [
      ['îmi, îți, îi, ne, vă, le', 'мне, тебе, ему/ей, нам, вам, им', 'Îi dau numărul meu de telefon.', 'Я даю ему свой номер телефона.', 'T12386610'],
      ['mi-e foame', 'я голоден', 'Mi-e foame.', 'Я голоден.', 'T1142939'],
      ['mi-e sete', 'хочу пить', 'Mi-e sete.', 'Я хочу пить.', 'T2536749'],
      ['mi-e frig', 'мне холодно', 'Ți-e frig?', 'Тебе холодно?', 'T12416688'],
      ['mi-e somn', 'хочу спать', 'Mi-e somn.', 'Я хочу спать.', 'T584773'],
      ['mi-e rău', 'мне плохо', 'Ți-e rău?', 'Тебе плохо?', 'T6555435'],
      ['mi-e frică', 'мне страшно', 'Mi-e frică.', 'Мне страшно.', 'T3507222'],
      ['mi-e dor de', 'скучаю по', 'Mi-e dor de tine.', 'Я скучаю по тебе.', 'T699683'],
    ]},
  ],

  texts: [
    { title: 'Tratamente naturiste pentru boli de sezon (Народные средства от сезонных болезней)', src: ['md1', 'урок 9.4, упр. 1'],
      task: 'Что болит у Мирчи? Чем он лечится?',
      paras: [
        ['A început sezonul rece. Mircea nu a mers azi la facultate. S-a trezit dimineața și a simțit că are o stare de slăbiciune, tuse uscată, nas înfundat, frisoane. Îl dor mâinile și picioarele, are dureri de cap. Febră mare – 38,5°C. Ochii lăcrimează și gâtul este roșu. El a înțeles că e răcit.',
          'Начался холодный сезон. Мирча сегодня не пошёл в университет. Он проснулся утром и почувствовал слабость, сухой кашель, заложенный нос, озноб. У него болят руки и ноги, болит голова. Высокая температура — 38,5°. Глаза слезятся, горло красное. Он понял, что простужен.'],
        ['Pentru a se trata mai repede, el bea ceaiuri cu lămâie și zmeură. Mănâncă alimente fierte și supe calde. Consumă fructe și legume bogate în vitaminele A și C (portocale, mandarine, grepfrut, kiwi, morcovi, varză), dar și ceapă, și usturoi. Tradiția spune că usturoiul este un antibiotic natural.',
          'Чтобы быстрее вылечиться, он пьёт чай с лимоном и малиной. Ест варёную пищу и горячие супы. Употребляет фрукты и овощи, богатые витаминами A и C (апельсины, мандарины, грейпфрут, киви, морковь, капусту), а также лук и чеснок. Народная традиция говорит, что чеснок — натуральный антибиотик.'],
      ],
      notes: [
        ['nas înfundat', 'заложенный нос'],
        ['frisoane', 'озноб'],
        ['ochii lăcrimează', 'глаза слезятся'],
        ['zmeură', 'малина'],
      ],
    },
  ],

  dialogues: [
    { title: 'La farmacie', src: ['md1', 'урок 9.3, упр. 1'], lines: [
      ['Daniela', 'Bună ziua, doamnă!', 'Добрый день!'],
      ['Farmacista', 'Bună ziua! Cu ce vă pot ajuta?', 'Добрый день! Чем могу помочь?'],
      ['Daniela', 'Am răcit, am febră, mă doare capul și mă dor oasele foarte tare.', 'Я простудилась, у меня температура, болит голова и сильно ломит кости.'],
      ['Farmacista', 'E o viroză respiratorie. Vă recomand: un antigripal, o tabletă la 8 ore, pentru febră și dureri de cap. Un sirop de tuse și vitamina C pentru imunitate.', 'Это ОРВИ. Рекомендую вам: противогриппозное, по таблетке каждые 8 часов, от температуры и головной боли. Сироп от кашля и витамин C для иммунитета.'],
      ['Daniela', 'Am înțeles, și pentru durerile de oase ce pot lua?', 'Поняла. А от боли в костях что можно принять?'],
      ['Farmacista', 'Pentru oase vă recomand un analgezic. Beți lichide multe, în special ceai, pentru hidratarea corpului. Mâncați mai multe fructe și legume.', 'Для костей советую обезболивающее. Пейте много жидкости, особенно чай. Ешьте больше фруктов и овощей.'],
      ['Daniela', 'Cât costă aceste medicamente?', 'Сколько стоят эти лекарства?'],
      ['Farmacista', 'Achitați 257 de lei pentru tot.', 'С вас 257 леев за всё.'],
      ['Daniela', 'Vă mulțumesc, doamnă!', 'Спасибо!'],
      ['Farmacista', 'Sănătate!', 'Будьте здоровы!'],
    ]},
    { title: 'Un sfat', src: ['md1', 'урок 9.4, упр. 5'], lines: [
      ['Sandu', 'Bună, Mircea! Văd că ești răcit.', 'Привет, Мирча! Вижу, ты простыл.'],
      ['Mircea', 'Bună, Sandu! Da, sunt răcit și am febră.', 'Привет, Санду! Да, простыл, и у меня температура.'],
      ['Sandu', 'Bea ceai cu lămâie și cu o lingură de miere.', 'Пей чай с лимоном и ложкой мёда.'],
      ['Mircea', 'Mulțumesc pentru sfat!', 'Спасибо за совет!'],
    ]},
  ],

  sets: [
    { id: 'dat', type: 'choice', opts: ['îmi', 'îți', 'îi', 'ne', 'vă', 'le'], title: 'îmi, îți, îi…',
      help: 'Подставь краткую форму. Предложения — Tatoeba и учебник (md1, урок 9.3, упр. 2).',
      items: [
        { q: '___ dai sarea, te rog? (мне)', a: 'Îmi' },
        { q: '___ place iarna? (тебе)', a: 'Îți' },
        { q: '___ dau numărul meu de telefon. (ему)', a: 'Îi' },
        { q: '___ place asta. (им)', a: 'Le' },
        { q: 'Ce ___ recomandă farmacista Danielei?', a: 'îi' },
        { q: 'Farmacista: — ___ recomand un analgezic. (вам)', a: 'Vă' },
        { q: 'De ce ___ spui toate astea? (мне)', a: 'îmi' },
      ] },
    { id: 'pc', type: 'choice', opts: ['mi-a', 'ți-am', 'i-am', 'i-a'], title: 'В прошедшем: mi-a, i-am…',
      help: 'Предложения — Tatoeba.',
      items: [
        { q: 'El ___ dat adresa lui. (мне)', a: 'mi-a' },
        { q: 'Deja ___ spus. (я — ей)', a: 'i-am' },
        { q: '___ mâncat lămâia. (я — тебе)', a: 'Ți-am' },
        { q: 'Lui Tom ___ dat vechea mea bicicletă. (я)', a: 'i-am' },
        { q: 'Tom nu ___ spus nimic. (мне)', a: 'mi-a' },
        { q: 'Mama lui Tom ___ spus lui că ar trebui să o invite pe Mary la cină.', a: 'i-a' },
      ] },
    { id: 'acc', type: 'choice', title: 'Кого или кому?',
      help: 'Винительный (урок 13) или дательный. Предложения — Tatoeba.',
      items: [
        { q: '___ cunosc. (её)', opts: ['O', 'Îi'], a: 'O' },
        { q: '___ scriu această scrisoare. (ей)', opts: ['Îi', 'O'], a: 'Îi' },
        { q: '___ aștept pe Tom.', opts: ['Îl', 'Îi'], a: 'Îl' },
        { q: '___ dau numărul meu. (ему)', opts: ['Îi', 'Îl'], a: 'Îi' },
        { q: '___ doare capul? (тебя)', opts: ['Te', 'Îți'], a: 'Te' },
        { q: '___ place sushi? (тебе)', opts: ['Îți', 'Te'], a: 'Îți' },
      ] },
    { id: 'mie', type: 'choice', opts: ['foame', 'sete', 'frig', 'somn', 'frică', 'dor'], title: 'Mi-e…',
      help: 'Выбери по переводу. Предложения — Tatoeba.',
      items: [
        { q: 'Mi-e ___. (хочу спать)', a: 'somn' },
        { q: 'Mi-e ___. (хочу пить)', a: 'sete' },
        { q: 'Ți-e ___? (холодно)', a: 'frig' },
        { q: 'Mi-e ___. (голоден)', a: 'foame' },
        { q: 'Mi-e ___ de tine. (скучаю)', a: 'dor' },
        { q: 'Mi-e ___. (страшно)', a: 'frică' },
      ] },
    { id: 'tf', type: 'choice', opts: ['adevărat', 'fals'], title: 'Правда или ложь? (Мирча)',
      help: 'Утверждения из учебника (md1, урок 9.4, упр. 2).',
      items: [
        { q: 'A început sezonul cald. — ___', a: 'fals' },
        { q: 'Mircea este bolnav și a mers la serviciu. — ___', a: 'fals' },
        { q: 'Pe Mircea îl dor mâinile și picioarele. — ___', a: 'adevărat' },
        { q: 'Mircea a înțeles că este răcit. — ___', a: 'adevărat' },
        { q: 'Pentru a se trata, Mircea bea alcool și fumează. — ___', a: 'fals' },
        { q: 'Usturoiul este un antibiotic natural. — ___', a: 'adevărat' },
      ] },
    { id: 'order', type: 'order', title: 'Собери предложение',
      help: 'Из учебника (md1, урок 9.3, упр. 8) и Tatoeba.',
      items: [
        { words: ['Tu', 'dezinfectezi', 'rana', 'cu', 'iod.'], a: 'Tu dezinfectezi rana cu iod.' },
        { words: ['Vă', 'doare', 'capul', 'și', 'luați', 'niște antinevralgice.'], a: 'Vă doare capul și luați niște antinevralgice.' },
        { words: ['Mi-a', 'dat', 'niște', 'cărți.'], a: 'Mi-a dat niște cărți.' },
        { words: ['Îmi', 'dai', 'niște suc,', 'te rog?'], a: 'Îmi dai niște suc, te rog?' },
        { words: ['Mi-e', 'dor', 'de', 'tine.'], a: 'Mi-e dor de tine.' },
      ] },
  ],

  sentences: [
    ['Скажи мне.', 'Spune-mi.'],
    ['Покажи мне.', 'Arată-mi.'],
    ['Дай мне книгу.', 'Dă-mi cartea.'],
    ['Передашь мне соль, пожалуйста?', 'Îmi dai sarea, te rog?'],
    ['Он дал мне несколько книг.', 'Mi-a dat niște cărți.'],
    ['Он рассказал мне свой секрет.', 'El mi-a spus secretul.'],
    ['Я ему сказал.', 'I-am spus.'],
    ['Я пишу ей это письмо.', 'Îi scriu această scrisoare.'],
    ['Им это нравится.', 'Le place asta.'],
    ['Я буду по тебе скучать.', 'Îmi vei lipsi.'],
    ['Я скучаю по тебе.', 'Mi-e dor de tine.'],
    ['Я голоден.', 'Mi-e foame.'],
    ['Я хочу пить.', 'Mi-e sete.'],
    ['Тебе холодно?', 'Ți-e frig?'],
    ['Тебе плохо?', 'Ți-e rău?'],
    ['Мне холодно.', 'Îmi este frig.'],
    ['Как самочувствие?', 'Cum te simți?'],
    ['Мы заболели.', 'Ne-am îmbolnăvit.'],
    ['Я простудился.', 'Am prins o răceală.'],
    ['Скорейшего выздоровления!', 'Însănătoșire grabnică!'],
    ['Можешь посоветовать хороший ресторан?', 'Poți să recomanzi un restaurant bun?'],
  ],
});
