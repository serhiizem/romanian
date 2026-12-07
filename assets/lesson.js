/*
 * Lesson page engine. lesson.html sets <body data-lesson="L01">, injects the lesson's grammar
 * and loads data/lesson-01.js before this script.
 * Renders: words, reading text, dialogues, exercises, and the translation drill. Progress → localStorage.
 */
(() => {
  const T = COURSE.lessons.find((l) => l.id === document.body.dataset.lesson);
  const KEY = 'ro-course:' + T.id;
  let state = load();

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  const $ = (s, r = document) => r.querySelector(s);
  function h(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) n.append(k.nodeType ? k : String(k));
    return n;
  }

  /* ---------- speech ---------- */
  const say = (text, lang = 'ro-RO') => {
    Speech.cancel();
    Array.isArray(text) ? Speech.speakSeq(text, lang) : Speech.speak(text, lang);
  };
  const speakBtn = (text, lang) =>
    h('button', { class: 'say', type: 'button', title: 'Послушать', 'aria-label': 'Послушать', onclick: () => say(text, lang) }, '🔊');

  document.querySelectorAll('.ex').forEach((p) => {
    const ro = p.dataset.say || (p.querySelector('.ro') || p).textContent;
    p.prepend(speakBtn(ro));
  });

  /* ---------- answers: case and punctuation don't matter; diacritics DO (casa ≠ casă) ---------- */
  const answers = (item) => (Array.isArray(item.a) ? item.a : [item.a]);
  const norm = (s) => s.toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/ş/g, 'ș').replace(/ţ/g, 'ț')
    .replace(/[.?!,;:„”“"«»–—]/g, ' ')
    .replace(/\s+/g, ' ').trim();
  const isRight = (v, item) => answers(item).some((a) => norm(a) === norm(v));
  const hasBlank = (item) => !!item.q && item.q.includes('___');

  /* ---------- diacritic keys under the focused input ---------- */
  const keys = h('div', { class: 'umlauts hidden' });
  let focused = null;
  for (const ch of ['ă', 'â', 'î', 'ș', 'ț', 'Ă', 'Â', 'Î', 'Ș', 'Ț']) {
    keys.append(h('button', { type: 'button', tabindex: '-1', onmousedown: (e) => e.preventDefault(), onclick: () => {
      if (!focused) return;
      const { selectionStart: a, selectionEnd: b, value } = focused;
      focused.value = value.slice(0, a) + ch + value.slice(b);
      focused.setSelectionRange(a + 1, a + 1);
      focused.dispatchEvent(new Event('input'));
    } }, ch));
  }
  document.body.append(keys);
  document.addEventListener('focusin', (e) => {
    if (e.target.matches('input.blank-input, input.line-input') && !e.target.readOnly) {
      focused = e.target;
      keys.classList.remove('hidden');
    }
  });
  document.addEventListener('focusout', () => setTimeout(() => {
    if (!document.activeElement || !document.activeElement.matches('input')) { keys.classList.add('hidden'); focused = null; }
  }, 100));

  /* ---------- links to cards and the audio trainer ---------- */
  document.querySelectorAll('[data-cards]').forEach((a) => {
    a.href = `cards.html?src=${T.id}&k=${a.dataset.cards}`;
  });
  document.querySelectorAll('[data-drive]').forEach((a) => {
    a.href = `drive.html?src=${T.id}&k=${a.dataset.drive}`;
  });

  /* ---------- sources: every text says where it comes from ---------- */
  function srcNote(src) {
    if (!src) return null;
    const [key, where] = Array.isArray(src) ? src : [src, ''];
    if (/^T\d+$/.test(key)) {
      return h('a', { class: 'src', href: 'https://tatoeba.org/ru/sentences/show/' + key.slice(1), target: '_blank', rel: 'noopener', title: 'Предложение из Tatoeba' }, 'T');
    }
    const S = (COURSE.SOURCES || {})[key];
    if (!S) return h('p', { class: 'srcline' }, 'Источник: ' + key + (where ? ', ' + where : ''));
    return h('p', { class: 'srcline' }, 'Источник: ',
      S.url ? h('a', { href: S.url, target: '_blank', rel: 'noopener' }, S.title) : S.title,
      where ? ', ' + where : '');
  }

  /* ---------- vocabulary ---------- */
  function renderWords() {
    const root = $('#words-list');
    if (!root || !T.words) return;
    let n = 0;
    for (const g of T.words) {
      root.append(h('h3', { class: 'group' }, g.group));
      const list = h('div', { class: 'wlist' });
      for (const [ro, ru, ex, exRu, exSrc] of g.items) {
        n++;
        const nn = COURSE.noun(ro);
        const say = nn ? `${nn.sg}, ${nn.pl}` : ro;
        const head = nn
          ? [h('span', null, nn.sg), h('span', { class: 'gtag g-' + nn.g, title: 'род' }, nn.gRu),
             h('span', { class: 'pl' }, h('small', null, 'мн.'), nn.pl)]
          : [h('span', null, ro)];
        list.append(h('div', { class: 'wrow' },
          h('div', { class: 'wde' }, speakBtn(ex ? [say, ex] : say), ...head),
          h('div', { class: 'wru' }, ru),
          ex ? h('div', { class: 'wex' }, h('span', { class: 'ro' }, ex), exRu ? h('span', { class: 'ru' }, ' — ' + exRu) : null, ' ', srcNote(exSrc)) : null,
        ));
      }
      root.append(list);
    }
    const cnt = $('#words-count');
    if (cnt) cnt.textContent = `${n} слов`;
  }

  /* ---------- reading texts (several per lesson) ---------- */
  function readerBox(t, cls) {
    const box = h('div', { class: cls + ' ru-hidden' });
    const toggle = h('button', { class: 'link', type: 'button' }, 'Показать перевод');
    toggle.onclick = () => {
      box.classList.toggle('ru-hidden');
      toggle.textContent = box.classList.contains('ru-hidden') ? 'Показать перевод' : 'Скрыть перевод';
    };
    return { box, toggle };
  }

  function renderText() {
    const root = $('#text-list');
    const texts = [...(T.text ? [T.text] : []), ...(T.texts || [])];
    if (!root || !texts.length) return;
    for (const t of texts) {
      const { box, toggle } = readerBox(t, 'reader');
      const playAll = h('button', { class: 'btn', type: 'button', onclick: () => {
        Speech.cancel();
        for (const [ro] of t.paras) Speech.speak(ro);
      } }, '▶ Слушать');
      box.append(h('div', { class: 'dialogue-head' }, h('h3', null, t.title), h('div', null, toggle, ' ', playAll)));
      if (t.task) box.append(h('p', { class: 'help', html: t.task }));
      for (const [ro, ru] of t.paras) {
        box.append(h('div', { class: 'para' },
          h('p', { class: 'pde' }, speakBtn(ro), ro),
          h('p', { class: 'pru' }, ru)));
      }
      box.append(srcNote(t.src));
      root.append(box);
      if (t.notes) {
        const ul = h('ul', { class: 'notes' });
        for (const [ro, ru] of t.notes) ul.append(h('li', null, h('b', null, ro), ' — ', ru));
        root.append(h('h3', { class: 'group' }, 'Пояснения к тексту'), ul);
      }
    }
  }

  /* ---------- dialogues ---------- */
  function renderDialogues() {
    const root = $('#dialogue-list');
    if (!root || !T.dialogues) return;
    for (const d of T.dialogues) {
      const { box, toggle } = readerBox(d, 'dialogue');
      const speakers = [...new Set(d.lines.map((l) => l[0]))];
      const playAll = h('button', { class: 'btn', type: 'button', onclick: () => {
        Speech.cancel();
        d.lines.forEach(([, ro]) => Speech.speak(ro));
      } }, '▶ Слушать диалог');
      box.append(h('div', { class: 'dialogue-head' }, h('h3', null, d.title), h('div', null, toggle, ' ', playAll)));
      const bubbles = h('div', { class: 'bubbles' });
      for (const [who, ro, ru] of d.lines) {
        bubbles.append(h('div', { class: 'bubble' + (speakers.indexOf(who) % 2 ? ' right' : '') },
          h('div', { class: 'who' }, who, speakBtn(ro)),
          h('span', null, ro),
          ru && h('span', { class: 'ru' }, ru)));
      }
      box.append(bubbles, srcNote(d.src));
      root.append(box);
    }
  }

  /* ---------- exercises ---------- */
  const letter = (i) => String.fromCharCode(65 + i);

  function sentence(q, slot, hint) {
    const p = h('p', { class: 'q' });
    const [before, after] = q.split('___');
    p.append(before);
    if (after !== undefined) p.append(slot, after);
    if (hint) p.append(h('span', { class: 'hint' }, hint));
    return p;
  }

  function miss(c) {
    c.li.classList.add('miss');
    c.li.classList.remove('shake');
    void c.li.offsetWidth;
    c.li.classList.add('shake');
    if (c.fb) c.fb.textContent = 'Не совсем. Попробуй ещё раз.';
    if (c.showBtn) c.showBtn.classList.remove('hidden');
  }

  function finish(c, status, persist = true) {
    const { item, li, type } = c;
    const ans = answers(item)[0];
    li.classList.add('done', status);
    li.classList.remove('miss');
    if (type === 'choice') {
      c.opts.querySelectorAll('.opt').forEach((b) => {
        b.disabled = true;
        if (isRight(b.dataset.val, item)) b.classList.add('right');
      });
      c.blank.textContent = ans;
    }
    if (type === 'type') {
      c.input.value = ans;
      c.input.readOnly = true;
      c.controls.remove();
    }
    if (type === 'order') {
      c.line.replaceChildren(h('span', { class: 'built' }, ans));
      c.bank.remove();
      c.controls.remove();
    }
    if (type === 'say') {
      c.answer.classList.remove('hidden');
      c.controls.remove();
    }
    const text = item.say || (hasBlank(item) ? item.q.replace('___', ans) : ans);
    li.append(speakBtn(text));
    if (status === 'shown') li.append(h('span', { class: 'badge' }, type === 'say' ? 'повторить' : 'ответ показан'));
    if (item.note) li.querySelector('.item-body').append(h('p', { class: 'note', html: item.note }));
    if (persist) {
      state[c.id] = status;
      save();
      updateScore();
      if (type !== 'say') say(text);
    }
  }

  function controls(c, extra) {
    c.fb = h('span', { class: 'fb' });
    c.showBtn = h('button', { class: 'link hidden', type: 'button', onclick: () => finish(c, 'shown') }, 'Показать ответ');
    c.controls = h('div', { class: 'controls' }, extra, c.fb, c.showBtn);
    c.body.append(c.controls);
  }

  function renderChoice(c) {
    const { item, set } = c;
    c.blank = h('span', { class: 'blank' }, ' ');
    c.body.append(sentence(item.q, c.blank, item.hint));
    c.opts = h('div', { class: 'opts' });
    for (const o of item.opts || set.opts) {
      const b = h('button', { class: 'opt', type: 'button' }, o);
      b.dataset.val = o;
      b.onclick = () => {
        if (c.li.classList.contains('done')) return;
        if (isRight(o, item)) finish(c, 'ok');
        else { b.classList.add('wrong'); b.disabled = true; miss(c); }
      };
      c.opts.append(b);
    }
    c.body.append(c.opts);
  }

  function renderType(c) {
    const { item } = c;
    const ans = answers(item)[0];
    const inline = hasBlank(item);
    const input = h('input', {
      class: inline ? 'blank-input' : 'line-input', type: 'text', autocomplete: 'off',
      autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Ответ',
      placeholder: inline ? '' : 'Напиши по-румынски…',
    });
    if (inline) input.style.width = Math.max(5, ans.length + 2) + 'ch';
    c.input = input;
    c.body.append(sentence(item.q, inline ? input : null, item.hint));
    if (!inline) c.body.append(input);
    const check = () => {
      const v = input.value.trim();
      if (!v || c.li.classList.contains('done')) return;
      if (isRight(v, item)) finish(c, 'ok');
      else { miss(c); input.select(); }
    };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    input.addEventListener('input', () => { c.li.classList.remove('miss'); c.fb.textContent = ''; });
    controls(c, h('button', { class: 'btn', type: 'button', onclick: check }, 'Проверить'));
  }

  function shuffled(words, item) {
    let w = words.slice();
    for (let tries = 0; tries < 10; tries++) {
      for (let i = w.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [w[i], w[j]] = [w[j], w[i]];
      }
      if (!isRight(w.join(' '), item)) break;
    }
    return w;
  }

  /* With distractors (item.extra) the bank never empties, so there is a check button. */
  function renderOrder(c) {
    const { item } = c;
    if (item.q) c.body.append(sentence(item.q, null, item.hint));
    c.line = h('div', { class: 'line', 'data-empty': 'Нажимай на части в правильном порядке' });
    c.bank = h('div', { class: 'bank' });
    const extra = item.extra || [];
    const check = () => {
      const v = [...c.line.children].map((x) => x.textContent).join(' ');
      if (isRight(v, item)) finish(c, 'ok'); else miss(c);
    };
    for (const w of shuffled([...item.words, ...extra], item)) {
      const chip = h('button', { class: 'chip', type: 'button' }, w);
      chip.onclick = () => {
        if (c.li.classList.contains('done')) return;
        (chip.parentNode === c.bank ? c.line : c.bank).append(chip);
        c.li.classList.remove('miss');
        c.fb.textContent = '';
        if (!extra.length && !c.bank.children.length) check();
      };
      c.bank.append(chip);
    }
    c.body.append(c.line, c.bank);
    controls(c, extra.length ? h('button', { class: 'btn', type: 'button', onclick: check }, 'Проверить') : null);
  }

  /* ---------- sentence → word blocks with grammatical traps ---------- */
  const FAMILIES = [
    ['un', 'o'], ['unui', 'unei'],
    ['meu', 'mea', 'mei', 'mele'], ['tău', 'ta', 'tăi', 'tale'], ['său', 'sa', 'săi', 'sale'],
    ['nostru', 'noastră', 'noștri', 'noastre'], ['vostru', 'voastră', 'voștri', 'voastre'],
    ['acest', 'această', 'acești', 'aceste'], ['acesta', 'aceasta', 'aceștia', 'acestea'],
    ['acel', 'acea', 'acei', 'acele'], ['acela', 'aceea', 'aceia', 'acelea'],
    ['îl', 'o', 'îi', 'le'], ['îmi', 'mă'], ['îți', 'te'], ['mi-e', 'îmi'],
    ['sunt', 'este', 'ești', 'suntem', 'sunteți'],
    ['am', 'ai', 'are', 'avem', 'aveți', 'au'],
    ['vreau', 'vrei', 'vrea', 'vrem', 'vreți', 'vor'],
    ['pot', 'poți', 'poate', 'putem', 'puteți'],
    ['care', 'cine'], ['că', 'să'], ['al', 'a', 'ai', 'ale'], ['cel', 'cea', 'cei', 'cele'],
    ['lui', 'ei', 'lor'], ['voi', 'vei', 'va', 'vom', 'veți', 'vor'], ['aș', 'ar', 'ați'],
  ];
  function blocks(ro) {
    // keep a trailing comma/period attached to its word, drop final punctuation
    const words = ro.replace(/[.!?]$/, '').split(/\s+/);
    const extra = [];
    const lower = words.map((w) => w.toLowerCase().replace(/[,]/g, ''));
    for (let i = 0; i < words.length && extra.length < 2; i++) {
      const fam = FAMILIES.find((f) => f.includes(lower[i]));
      if (!fam) continue;
      const opts = fam.filter((x) => x !== lower[i] && !lower.includes(x) && !extra.includes(x));
      if (!opts.length) continue;
      let pick = opts[Math.floor(Math.random() * opts.length)];
      if (words[i][0] === words[i][0].toUpperCase()) pick = pick[0].toUpperCase() + pick.slice(1);
      extra.push(pick);
    }
    return { words, extra };
  }

  /* translate in your head or aloud, reveal, grade yourself — no typing */
  function renderSay(c) {
    const { item } = c;
    c.body.append(h('p', { class: 'q' }, item.q));
    c.answer = h('p', { class: 'answer hidden' }, answers(item)[0]);
    c.body.append(c.answer);
    const know = h('button', { class: 'btn ok hidden', type: 'button', onclick: () => finish(c, 'ok') }, '✓ Сказал верно');
    const again = h('button', { class: 'btn soft hidden', type: 'button', onclick: () => finish(c, 'shown') }, '✗ Ошибся');
    const reveal = h('button', { class: 'btn', type: 'button', onclick: () => {
      c.answer.classList.remove('hidden');
      reveal.remove();
      know.classList.remove('hidden');
      again.classList.remove('hidden');
      say(answers(item)[0]);
    } }, 'Показать ответ');
    c.controls = h('div', { class: 'controls' }, reveal, know, again);
    c.body.append(c.controls);
  }

  const renderers = { choice: renderChoice, type: renderType, order: renderOrder, say: renderSay };

  function renderItem(set, item, id) {
    const type = item.type || set.type;
    const li = h('li', { class: 'item' });
    const body = h('div', { class: 'item-body' });
    li.append(body);
    const c = { set, item, id, li, body, type };
    renderers[type](c);
    if (state[id]) finish(c, state[id], false);
    return li;
  }

  /* sets are keyed by their id (or index) so adding a set later keeps old progress */
  const setKey = (set, si) => set.id || String(si);

  function renderSet(set, si) {
    const sk = setKey(set, si);
    const sec = h('section', { class: 'set', id: 'set-' + si });
    sec.append(h('div', { class: 'set-head' },
      h('h3', null, `${letter(si)}. ${set.title}`),
      h('span', { class: 'set-count' }),
      h('button', { class: 'link', type: 'button', onclick: () => resetSet(si) }, '↺ Заново')));
    if (set.help) sec.append(h('p', { class: 'help', html: set.help }));
    const list = h('ol', { class: 'items' });
    set.items.forEach((item, ii) => list.append(renderItem(set, item, `${sk}-${ii}`)));
    sec.append(list);
    return sec;
  }

  function resetSet(si) {
    const sk = setKey(sets[si], si);
    for (const k of Object.keys(state)) if (k.startsWith(sk + '-')) delete state[k];
    save();
    $('#set-' + si).replaceWith(renderSet(sets[si], si));
    updateScore();
  }

  function updateScore() {
    let total = 0, ok = 0, done = 0;
    sets.forEach((set, si) => {
      const sk = setKey(set, si);
      let sDone = 0;
      set.items.forEach((_, ii) => {
        const st = state[`${sk}-${ii}`];
        if (st) sDone++;
        if (st === 'ok') ok++;
      });
      total += set.items.length; done += sDone;
      const cnt = $(`#set-${si} .set-count`);
      if (cnt) {
        cnt.textContent = `${sDone} / ${set.items.length}`;
        cnt.classList.toggle('full', sDone === set.items.length);
      }
    });
    $('#score').textContent = `✔ ${ok} / ${total}`;
    $('#bar').style.width = (total ? (done / total) * 100 : 0) + '%';
    localStorage.setItem(KEY + ':total', total);
    const cel = $('#celebrate');
    if (cel) {
      cel.classList.toggle('hidden', done < total);
      cel.textContent = `🎉 Урок пройден. Самостоятельно верно: ${ok} из ${total}.`;
    }
  }

  /* the two translation drills are built from the lesson's sentence list */
  const sets = [...(T.sets || [])];
  if (T.sentences && T.sentences.length) {
    sets.push({
      id: 'build', type: 'order', title: 'Перевод: собери предложение из блоков',
      help: 'Среди блоков есть 1–2 лишних (не тот род, форма глагола, местоимение) — их не используй.',
      items: T.sentences.map(([ru, ro]) => ({ q: ru, a: ro, ...blocks(ro) })),
    });
    sets.push({
      id: 'tr', type: 'say', title: 'Перевод предложений (устно)',
      help: 'Переведи вслух, потом открой ответ и честно отметь результат. ' +
        'Эти же предложения есть в <a data-drive="s">аудио-тренажёре</a> — для машины.',
      items: T.sentences.map(([ru, ro]) => ({ q: ru, a: ro })),
    });
  }

  function renderPractice() {
    const root = $('#practice-list');
    if (!root) return;
    sets.forEach((set, si) => root.append(renderSet(set, si)));
    root.after(h('div', { id: 'celebrate', class: 'celebrate hidden' }));
    root.querySelectorAll('[data-drive]').forEach((a) => { a.href = `drive.html?src=${T.id}&k=${a.dataset.drive}`; });
    const resetAll = $('#reset-all');
    if (resetAll) resetAll.onclick = () => {
      if (!confirm('Сбросить все ответы на этой странице?')) return;
      state = {};
      save();
      root.replaceChildren();
      sets.forEach((set, si) => root.append(renderSet(set, si)));
      updateScore();
    };
    updateScore();
  }

  renderWords();
  renderText();
  renderDialogues();
  renderPractice();
})();
