/*
 * Shared core for every page: the data registry, conjugation, cards and speech.
 *
 * Data files call COURSE.lesson({...}) (data/lesson-NN.js), COURSE.plan([...]) (data/curriculum.js)
 * and COURSE.verbs([...]) (data/verbs.js, generated from Wiktionary by tools/verbs.py).
 * Card sources:
 *   lessons  L00…L40 — words (w) and sentences (s);
 *   conjugation sections c-pres, c-pc, … — one card per person, ONLY for verbs the learner
 *   has marked as learned on conj.html (the table is studied first, then cards).
 */
window.COURSE = (() => {
  const lessons = [];
  const verbList = [];
  const curriculum = [];
  const LS = 'ro-course:';

  const KINDS = [['w', 'Слова'], ['s', 'Предложения']];
  const KIND_NAMES = { w: 'Слова', s: 'Предложения', c: 'Спряжение' };

  const PERSONS = ['eu', 'tu', 'el/ea', 'noi', 'voi', 'ei/ele'];
  const PERSONS_RU = ['я', 'ты', 'он/она', 'мы', 'вы', 'они'];

  /* tenses in the order the lessons introduce them; `from` = lesson number */
  const TENSES = [
    ['pres', 'Prezent', 'настоящее время', 5, 'lucrez, lucrezi, lucrează…'],
    ['pc', 'Perfect compus', 'прошедшее: am + причастие', 10, 'am lucrat, ai lucrat, a lucrat…'],
    ['subj', 'Conjunctiv prezent', 'să + форма: хочу, чтобы…', 9, 'să lucrez, să lucrezi, să lucreze…'],
    ['fut', 'Viitor', 'будущее: voi + инфинитив', 12, 'voi lucra, vei lucra, va lucra…'],
    ['futp', 'Viitor popular', 'будущее разговорное: o să + конъюнктив', 12, 'o să lucrez, o să lucrezi…'],
    ['imp', 'Imperativ', 'повелительное: ты / вы', 23, 'lucrează! lucrați! nu lucra!'],
    ['impf', 'Imperfect', 'прошедшее длительное', 21, 'lucram, lucrai, lucra…'],
    ['cond', 'Condițional prezent', 'сослагательное: aș + инфинитив', 22, 'aș lucra, ai lucra, ar lucra…'],
    ['mmcp', 'Mai mult ca perfect', 'предпрошедшее', 31, 'lucrasem, lucraseși, lucrase…'],
    ['condp', 'Condițional perfect', 'сослагательное прошедшее', 32, 'aș fi lucrat, ai fi lucrat…'],
  ];
  const SECTIONS = TENSES.map(([id, name, ru, from, ex]) => ['c-' + id, name, `${ru} · с урока ${from} · ${ex}`]);

  const PC_AUX = ['am', 'ai', 'a', 'am', 'ați', 'au'];
  const FUT_AUX = ['voi', 'vei', 'va', 'vom', 'veți', 'vor'];
  const COND_AUX = ['aș', 'ai', 'ar', 'am', 'ați', 'ar'];
  const bare = (inf) => inf.replace(/^a (se )?/, '');
  /* reflexive verbs (a se trezi): the pronoun goes before the verb, joined with a hyphen before am/ai/a/aș… */
  const REFL = ['mă', 'te', 'se', 'ne', 'vă', 'se'];
  const REFL_PC = ['m-am', 'te-ai', 's-a', 'ne-am', 'v-ați', 's-au'];
  const REFL_COND = ['m-aș', 'te-ai', 's-ar', 'ne-am', 'v-ați', 's-ar'];
  function reflexive(v, t, forms) {
    if (!forms) return forms;
    const inf = bare(v.inf);
    switch (t) {
      case 'pres': case 'impf': case 'mmcp': case 'fut': return forms.map((f, i) => `${REFL[i]} ${f}`);
      case 'subj': return forms.map((f, i) => `să ${REFL[i]} ${noSa(f)}`);
      case 'futp': return v.subj.map((f, i) => `o să ${REFL[i]} ${noSa(f)}`);
      case 'pc': return REFL_PC.map((a) => `${a} ${v.part}`);
      case 'cond': return REFL_COND.map((a) => `${a} ${inf}`);
      case 'condp': return REFL_COND.map((a) => `${a} fi ${v.part}`);
      case 'imp': return [`${v.imp[0]}-te`, `${v.imp[1]}-vă`, `nu te ${inf}`, `nu vă ${v.imp[1]}`];
      default: return forms;
    }
  }
  const noSa = (f) => f.replace(/^să /, '');

  /* every tense as six forms (imperative: two + negative) — derived from the Wiktionary data */
  function conjugate(v, t) {
    const f = conjugate0(v, t);
    return v.refl ? reflexive(v, t, f) : f;
  }
  function conjugate0(v, t) {
    const inf = bare(v.inf);
    switch (t) {
      case 'pres': return v.pres;
      case 'subj': return v.subj;
      case 'impf': return v.impf;
      case 'mmcp': return v.plup;
      case 'pc': return PC_AUX.map((a) => `${a} ${v.part}`);
      case 'fut': return FUT_AUX.map((a) => `${a} ${inf}`);
      case 'futp': return v.subj && v.subj.map((f) => `o să ${noSa(f)}`);
      case 'cond': return COND_AUX.map((a) => `${a} ${inf}`);
      case 'condp': return COND_AUX.map((a) => `${a} fi ${v.part}`);
      case 'imp': return v.imp && [v.imp[0], v.imp[1], `nu ${inf}`, `nu ${v.imp[1]}`];
      default: return null;
    }
  }
  const IMP_LABELS = [['tu', 'ты (сделай!)'], ['voi', 'вы (сделайте!)'], ['tu, nu', 'ты (не делай!)'], ['voi, nu', 'вы (не делайте!)']];
  const personLabels = (t) => (t === 'imp' ? IMP_LABELS : PERSONS.map((p, i) => [p, PERSONS_RU[i]]));

  /* learned verbs per tense: { 'pres': ['a lucra', …], … } — set on conj.html */
  function learned() {
    try { return JSON.parse(localStorage.getItem(LS + 'conj:learned')) || {}; } catch { return {}; }
  }
  function setLearned(t, inf, on) {
    const l = learned();
    const s = new Set(l[t] || []);
    on ? s.add(inf) : s.delete(inf);
    l[t] = [...s];
    localStorage.setItem(LS + 'conj:learned', JSON.stringify(l));
  }

  /* Nouns are stored as "un tren – două trenuri" (un/o + doi/două encode the gender; tools/check.py
     verifies them) but shown as "un tren (ср.), мн. trenuri": the numeral "two" is never displayed. */
  const GENDER = { undoi: ['m', 'м.'], odouă: ['f', 'ж.'], undouă: ['n', 'ср.'] };
  function noun(ro) {
    const m = /^(un|o) (.+?) – (doi|două) (.+)$/.exec(ro);
    const g = m && GENDER[m[1] + m[3]];
    return g ? { sg: `${m[1]} ${m[2]}`, pl: m[4], g: g[0], gRu: g[1] } : null;
  }

  function card(o) {
    o.id = o.k + '|' + o.ro + (o.t ? '|' + o.t : '');  /* id keeps the stored form: progress survives */
    const n = o.k === 'w' && noun(o.ro);
    if (n) { o.ro = `${n.sg} (${n.gRu}), мн. ${n.pl}`; o.sayRo = `${n.sg}, ${n.pl}`; }
    o.full = o.ro;
    o.cueRo = o.k === 'c' ? 'перевод?' : '';
    o.cueRu = o.k === 'w' && /^(un|o) /.test(o.ro) ? 'с артиклем и мн. числом'
      : o.k === 'w' && /^a /.test(o.ro) ? 'инфинитив (форма eu)' : o.k === 'c' ? 'форма глагола?' : '';
    o.sayRo = o.sayRo || o.ro;
    return o;
  }

  function lessonCards(L) {
    const out = [];
    for (const g of L.words || []) {
      for (const [ro, ru, ex, exRu] of g.items) out.push(card({ k: 'w', ro, ru, ex, exRu, srcs: [L.id], group: g.group }));
    }
    for (const [ru, ro] of L.sentences || []) out.push(card({ k: 's', ro, ru, srcs: [L.id] }));
    return out;
  }

  /* one card per person: front "я · работать" (+ tense), back "eu lucrez" */
  function conjCards() {
    const l = learned();
    const out = [];
    for (const [t, name] of TENSES) {
      const set = new Set(l[t] || []);
      for (const v of verbList) {
        if (!set.has(v.inf)) continue;
        const forms = conjugate(v, t);
        if (!forms) continue;
        personLabels(t).forEach(([p, pru], i) => {
          const ru = t === 'pres' && v.ruForms ? `${PERSONS_RU[i]} ${v.ruForms[i]}` : `${pru} · ${v.ru}`;
          const ro = t === 'imp' ? `${forms[i]}!` : `${p} ${forms[i]}`;
          out.push(card({ k: 'c', t, ro, ru: `${ru} · ${name}`, ex: `${v.inf} — ${v.ru}`, srcs: ['c-' + t] }));
        });
      }
    }
    return out;
  }

  let all = null;
  function allCards() {
    if (!all) all = [...lessons.flatMap(lessonCards), ...conjCards()];
    return all;
  }

  return {
    KINDS, KIND_NAMES, SECTIONS, VERB_SECTIONS: [], TENSES, PERSONS, PERSONS_RU, LS,
    conjugate, personLabels, learned, noun, setLearned: (t, inf, on) => { setLearned(t, inf, on); all = null; },
    sectionInfo(id) { return SECTIONS.find((s) => s[0] === id); },
    lessons, curriculum, verbList,
    lesson(L) { lessons.push(L); all = null; },
    verbs(list) { verbList.push(...list); all = null; },
    plan(list) { curriculum.push(...list); },
    verb(inf) { return verbList.find((v) => v.inf === inf); },
    /* load data/lesson-NN.js for every planned lesson (missing files are skipped) */
    loadAll(base = '') {
      const files = curriculum.map((c) => `${base}data/lesson-${String(c.n).padStart(2, '0')}.js`);
      return Promise.all(files.map((src) => new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = s.onerror = resolve;
        document.head.append(s);
      }))).then(() => lessons.sort((a, b) => a.num - b.num));
    },
    lessonSources() { return lessons.map((L) => [L.id, String(L.num)]); },
    cards(sources, kinds) {
      const seen = new Set();
      return allCards().filter((c) => {
        const lessonCard = c.k === 'w' || c.k === 's';
        if (!c.srcs.some((s) => sources.has(s)) || (lessonCard && !kinds.has(c.k)) || seen.has(c.id)) return false;
        seen.add(c.id);
        return true;
      });
    },
    section(id) { return allCards().filter((c) => c.srcs.includes(id)); },
  };
})();

/* ---------- speech: Romanian and Russian voices of the browser ---------- */
window.Speech = (() => {
  const ok = 'speechSynthesis' in window;
  let voices = [];
  const load = () => { voices = speechSynthesis.getVoices(); };
  if (ok) {
    load();
    speechSynthesis.addEventListener('voiceschanged', load);
  }
  const norm = (l) => l.replace('_', '-').toLowerCase();
  const GOOD = /google|natural|online|enhanced|premium|neural/i;

  function pick(lang) {
    const want = norm(lang);
    const same = voices.filter((v) => norm(v.lang).startsWith(want.slice(0, 2)));
    const exact = same.filter((v) => norm(v.lang) === want);
    const pool = exact.length ? exact : same;
    const pref = localStorage.getItem('ro-course:voice:' + want.slice(0, 2));
    return pool.find((v) => v.name === pref) || pool.find((v) => GOOD.test(v.name)) || pool[0] || null;
  }

  const clean = (t) => String(t)
    .replace(/<[^>]+>/g, '')
    .replace(/\((m|f|n|pl)\.?\)/g, '')
    .replace(/\p{Extended_Pictographic}|️|‍/gu, '')
    .replace(/[·—↔→]/g, ',')
    .replace(/_+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  let gen = 0;  /* bumped by cancel() and each speakSeq() */

  /* Resolves when the utterance ends (or fails); a timer guards against a missing 'end'. */
  function speak(text, lang = 'ro-RO', rate = 0.9) {
    return new Promise((resolve) => {
      if (!ok || !text) return resolve();
      const u = new SpeechSynthesisUtterance(clean(text));
      u.lang = lang;
      u.rate = rate;
      const v = pick(lang);
      if (v) u.voice = v;
      let done = false;
      const fin = () => { if (!done) { done = true; clearTimeout(t); resolve(); } };
      const t = setTimeout(fin, 2500 + (clean(text).length * 110) / rate);
      u.onend = fin;
      u.onerror = fin;
      speechSynthesis.speak(u);
    });
  }

  return {
    ok,
    speak,
    cancel() { gen++; if (ok) speechSynthesis.cancel(); },
    /* several parts with a real pause between them (word … example); a later cancel() stops the rest */
    async speakSeq(parts, lang = 'ro-RO', gap = 900) {
      const my = ++gen;
      for (const [i, t] of parts.filter(Boolean).entries()) {
        if (my !== gen) return;
        if (i) { await new Promise((r) => setTimeout(r, gap)); if (my !== gen) return; }
        await speak(t, lang);
      }
    },
    has(lang) { return !!pick(lang); },
    voices(lang) { return voices.filter((v) => norm(v.lang).startsWith(lang)); },
    setVoice(lang, name) { localStorage.setItem('ro-course:voice:' + lang, name); },
  };
})();
