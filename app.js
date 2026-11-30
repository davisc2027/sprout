(function () {
  'use strict';

  const L = window.Logic;
  const STORE = 'sprout.v1';
  const app = document.getElementById('app');
  const today = () => L.dayString(new Date());

  // ---- Saved progress ----

  const blank = () => ({ done: {}, reviews: {}, streak: 0, lastDay: null, custom: [] });
  let saveFailed = false;

  function load() {
    try {
      return { ...blank(), ...JSON.parse(localStorage.getItem(STORE) || '{}') };
    } catch (e) {
      saveFailed = true;
      return blank();
    }
  }

  let state = load();

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
      saveFailed = false;
    } catch (e) {
      saveFailed = true;
    }
  }

  const allCourses = () => [...window.COURSES, ...state.custom];
  const lessonKey = (course, lesson) => `${course.id}/${lesson.id}`;

  function quizIndex() {
    const index = new Map();
    for (const course of allCourses()) {
      for (const lesson of course.lessons) {
        lesson.cards.forEach((card, i) => {
          if (card.type === 'quiz') index.set(`${lessonKey(course, lesson)}/${i}`, card);
        });
      }
    }
    return index;
  }

  function dueKeys() {
    const index = quizIndex();
    return Object.keys(state.reviews).filter((k) => index.has(k) && state.reviews[k].due <= today());
  }

  // ---- DOM helpers (text is always inserted as text, never as HTML) ----

  function h(tag, props, ...children) {
    const el = document.createElement(tag);
    for (const [name, value] of Object.entries(props || {})) {
      if (name.startsWith('on')) el.addEventListener(name.slice(2), value);
      else if (value !== false && value != null) el.setAttribute(name, value === true ? '' : value);
    }
    el.append(...children.flat().filter((c) => c != null && c !== false));
    return el;
  }

  function show(...nodes) {
    app.replaceChildren(...nodes.filter(Boolean));
    window.scrollTo(0, 0);
  }

  // ---- Pictures ----

  function visual(v) {
    let body;
    if (v.kind === 'big') {
      body = h('div', { class: 'v-big' }, h('strong', null, v.value), h('span', null, v.label));
    } else if (v.kind === 'steps') {
      body = h('ol', { class: 'v-steps' }, v.items.map((item) => h('li', null, item)));
    } else if (v.kind === 'cycle') {
      body = h('div', null,
        h('ol', { class: 'v-steps v-cycle' }, v.items.map((item) => h('li', null, item))),
        h('p', { class: 'v-repeat' }, '↻ and around again'));
    } else if (v.kind === 'bars') {
      // Percentages fill against 100; everything else against the biggest bar.
      // Built-in lessons may leave out the label text; the number is shown instead.
      const items = v.items.map((b) => ({ ...b, display: b.display ?? String(b.value) }));
      const percent = items.every((b) => b.display.endsWith('%') && b.value <= 100);
      const max = percent ? 100 : Math.max(...items.map((b) => b.value)) || 1;
      body = h('div', { class: 'v-bars' }, items.map((b) => {
        const fill = h('div', { class: 'fill' });
        fill.style.width = `${Math.max(2, (b.value / max) * 100)}%`;
        return h('div', { class: 'bar' },
          h('div', { class: 'bar-head' }, h('span', null, b.label), h('b', null, b.display)),
          h('div', { class: 'track' }, fill));
      }));
    } else {
      body = h('div', { class: 'v-compare' }, [v.left, v.right].map((side) =>
        h('div', null, h('h3', null, side.title), h('ul', null, side.items.map((i) => h('li', null, i))))));
    }
    return h('figure', null, body, v.caption && h('figcaption', null, v.caption));
  }

  // ---- Home ----

  const CATEGORIES = ['Faith', 'Philosophy', 'History', 'Culture', 'Mind', 'Body', 'Life'];
  // Remembered while the app is open.
  let filter = 'All';
  const opened = new Set();

  const categoryOf = (course) => (state.custom.includes(course) ? 'Mine' : course.category);

  // The next unfinished lesson, preferring a course that is already under way.
  function upNext(courses) {
    const open = courses.map((course) => ({
      course,
      lesson: course.lessons.find((l) => !state.done[lessonKey(course, l)]),
      started: course.lessons.some((l) => state.done[lessonKey(course, l)]),
    })).filter((c) => c.lesson);
    return open.find((c) => c.started) || open[0];
  }

  function courseBlock(course) {
    const finished = course.lessons.filter((l) => state.done[lessonKey(course, l)]).length;
    const category = categoryOf(course);
    const tone = category === 'Mine' ? 3 : CATEGORIES.indexOf(category) % 4;
    let armed = false;
    const block = h('details', { class: `course tone-${tone}`, open: opened.has(course.id) },
      h('summary', null,
        h('small', null, category),
        h('h2', null, course.title),
        h('p', null, course.blurb),
        h('small', null, `${finished} of ${course.lessons.length} done`)),
      h('ul', null, course.lessons.map((lesson) => {
        const done = Boolean(state.done[lessonKey(course, lesson)]);
        return h('li', null, h('button', { class: 'lesson', onclick: () => playLesson(course, lesson) },
          h('span', { class: done ? 'dot done' : 'dot', 'aria-label': done ? 'Done' : 'Not done' }, done ? '✓' : ''),
          h('span', null, lesson.title),
          h('span', { class: 'count' }, `${lesson.cards.length} cards`)));
      })),
      category === 'Mine' && h('button', {
        class: 'link',
        onclick: (event) => {
          if (!armed) {
            armed = true;
            event.target.textContent = 'Tap again to remove this course';
            return;
          }
          removeCourse(course);
        },
      }, 'Remove course'));
    block.addEventListener('toggle', () => (block.open ? opened.add(course.id) : opened.delete(course.id)));
    return block;
  }

  function home() {
    const due = dueKeys().length;
    const streak = L.currentStreak(state, today());
    const courses = allCourses();
    const filters = ['All', ...CATEGORIES, ...(state.custom.length ? ['Mine'] : [])];
    if (!filters.includes(filter)) filter = 'All';
    const visible = courses.filter((c) => filter === 'All' || categoryOf(c) === filter);
    const lessons = visible.flatMap((c) => c.lessons.map((l) => lessonKey(c, l)));
    const next = upNext(visible);

    show(
      h('header', { class: 'top' },
        h('h1', null, 'Sprout'),
        h('span', { class: 'streak', title: 'Days in a row' }, `🔥 ${streak}`)),
      saveFailed && h('p', { class: 'warn' }, 'Your progress cannot be saved in this browser mode.'),
      h('button', { class: 'review', disabled: due === 0, onclick: playReview },
        h('b', null, due === 0 ? 'Nothing to review' : `Review ${due} question${due === 1 ? '' : 's'}`),
        h('span', null, due === 0 ? 'Questions come back here after you finish lessons.' : 'A quick round to keep it in your head.')),
      next && h('button', { class: 'upnext', onclick: () => playLesson(next.course, next.lesson) },
        h('small', null, `Up next · ${next.course.title}`),
        h('b', null, next.lesson.title)),
      h('nav', { class: 'chips', 'aria-label': 'Categories' }, filters.map((name) =>
        h('button', {
          class: name === filter ? 'chip on' : 'chip',
          'aria-pressed': String(name === filter),
          onclick: () => {
            filter = name;
            const y = window.scrollY;
            home();
            window.scrollTo(0, y);
          },
        }, name))),
      h('p', { class: 'note' }, `${lessons.filter((k) => state.done[k]).length} of ${lessons.length} lessons done`),
      ...visible.map(courseBlock),
      h('button', { class: 'add', onclick: addCourse }, '+ Add your own topic'),
      h('button', { class: 'link', onclick: backupScreen }, 'Back up or restore'),
    );
  }

  function removeCourse(course) {
    state.custom = state.custom.filter((c) => c !== course);
    const prefix = `${course.id}/`;
    for (const bucket of [state.done, state.reviews]) {
      for (const key of Object.keys(bucket)) if (key.startsWith(prefix)) delete bucket[key];
    }
    save();
    home();
  }

  // ---- Card player, shared by lessons and review ----

  function shuffled(n) {
    const order = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  function play({ label, cards, onAnswer, onFinish }) {
    let at = 0;
    const picked = new Map();
    const orders = cards.map((c) => (c.type === 'quiz' ? shuffled(c.options.length) : null));

    function draw() {
      const card = cards[at];
      const answered = picked.has(at);
      const waiting = card.type === 'quiz' && !answered;

      const progress = h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': cards.length, 'aria-valuenow': at + 1 },
        cards.map((_, i) => h('i', { class: i <= at ? 'on' : '' })));

      let body;
      if (card.type === 'idea') {
        body = h('article', { class: 'card' }, h('h2', null, card.title), card.visual && visual(card.visual), h('p', null, card.text));
      } else {
        const choice = picked.get(at);
        body = h('article', { class: 'card' },
          h('small', null, 'Quick check'),
          h('h2', null, card.question),
          h('div', { class: 'options' }, orders[at].map((i) => {
            let mark = '';
            if (answered && i === card.answer) mark = 'right';
            else if (answered && i === choice) mark = 'wrong';
            return h('button', {
              class: `option ${mark}`,
              disabled: answered,
              onclick: () => {
                picked.set(at, i);
                onAnswer(at, i === card.answer);
                draw();
              },
            }, mark === 'right' ? '✓ ' : mark === 'wrong' ? '✗ ' : '', card.options[i]);
          })),
          answered && h('p', { class: 'why', role: 'status' }, h('b', null, choice === card.answer ? 'Right. ' : 'Not quite. '), card.why));
      }

      show(
        h('header', { class: 'player-top' },
          h('button', { class: 'close', 'aria-label': 'Close', onclick: home }, '✕'),
          progress),
        h('p', { class: 'label' }, label),
        body,
        h('footer', null,
          h('button', { class: 'back', disabled: at === 0, onclick: () => { at--; draw(); } }, 'Back'),
          h('button', {
            class: 'next',
            disabled: waiting,
            onclick: () => {
              if (at < cards.length - 1) { at++; draw(); } else onFinish(picked);
            },
          }, at === cards.length - 1 ? 'Finish' : 'Continue')),
      );
    }
    draw();
  }

  function finishScreen(title, cards, picked) {
    Object.assign(state, L.bumpStreak(state, today()));
    save();
    const quizzes = cards.map((c, i) => [c, i]).filter(([c]) => c.type === 'quiz');
    const right = quizzes.filter(([c, i]) => picked.get(i) === c.answer).length;
    show(h('div', { class: 'finish' },
      h('div', { class: 'big-emoji', 'aria-hidden': 'true' }, '🌱'),
      h('h2', null, title),
      quizzes.length ? h('p', null, `You got ${right} of ${quizzes.length} right.`) : null,
      h('p', null, `Streak: ${state.streak} day${state.streak === 1 ? '' : 's'}`),
      h('button', { class: 'next', onclick: home }, 'Done')));
  }

  function playLesson(course, lesson) {
    const key = lessonKey(course, lesson);
    play({
      label: `${course.title} · ${lesson.title}`,
      cards: lesson.cards,
      onAnswer: (i, correct) => {
        const id = `${key}/${i}`;
        // Replaying a lesson must not reset a question's review schedule.
        if (!state.reviews[id]) state.reviews[id] = L.firstAnswer(correct, today());
        save();
      },
      onFinish: (picked) => {
        state.done[key] = today();
        finishScreen('Lesson complete', lesson.cards, picked);
      },
    });
  }

  function playReview() {
    const index = quizIndex();
    const keys = dueKeys().slice(0, 10);
    if (!keys.length) return home();
    const cards = keys.map((k) => index.get(k));
    play({
      label: 'Review',
      cards,
      onAnswer: (i, correct) => {
        state.reviews[keys[i]] = L.reviewAnswer(state.reviews[keys[i]], correct, today());
        save();
      },
      onFinish: (picked) => finishScreen('Review complete', cards, picked),
    });
  }

  // ---- Add a topic ----

  function addCourse() {
    const topic = h('input', { id: 'topic', type: 'text', placeholder: 'e.g. how vaccines work', maxlength: 200 });
    const promptBox = h('textarea', { class: 'prompt', rows: 6, readonly: true, hidden: true, 'aria-label': 'Prompt to copy' });
    const copyNote = h('p', { class: 'note', role: 'status' });
    const paste = h('textarea', { id: 'paste', rows: 8, placeholder: 'Paste the AI’s whole reply here' });
    const error = h('p', { class: 'warn', role: 'alert', hidden: true });

    async function copyPrompt() {
      if (!topic.value.trim()) {
        copyNote.textContent = 'Type a topic first.';
        return;
      }
      promptBox.value = L.buildPrompt(topic.value.trim());
      try {
        await navigator.clipboard.writeText(promptBox.value);
        copyNote.textContent = 'Copied. Paste it into Claude or another AI chat.';
      } catch (e) {
        promptBox.hidden = false;
        promptBox.select();
        copyNote.textContent = 'Select the text below and copy it.';
      }
    }

    function importCourse() {
      try {
        const course = L.parseCourse(paste.value);
        course.id = `my-${Date.now().toString(36)}`;
        course.lessons.forEach((l, i) => { l.id = `l${i}`; });
        state.custom.push(course);
        save();
        home();
      } catch (e) {
        error.textContent = e.message;
        error.hidden = false;
      }
    }

    show(
      h('header', { class: 'player-top' },
        h('button', { class: 'close', 'aria-label': 'Close', onclick: home }, '✕'),
        h('h1', null, 'New topic')),
      h('div', { class: 'form' },
        h('label', { for: 'topic' }, '1. What do you want to learn?'),
        topic,
        h('button', { class: 'next', onclick: copyPrompt }, 'Copy prompt'),
        copyNote,
        promptBox,
        h('label', { for: 'paste' }, '2. Bring the reply back'),
        paste,
        error,
        h('button', { class: 'next', onclick: importCourse }, 'Add course'),
        h('p', { class: 'note' }, 'AI can get facts wrong, so check anything that matters.')),
    );
  }

  // ---- Backup and restore ----

  function backupScreen() {
    const backup = () => L.makeBackup(state, today());
    const saveNote = h('p', { class: 'note', role: 'status' });
    const backupBox = h('textarea', { class: 'backup-text', rows: 6, readonly: true, hidden: true, 'aria-label': 'Backup text' });
    const file = h('input', { id: 'file', type: 'file', accept: '.txt,.json,text/plain,application/json' });
    const paste = h('textarea', { id: 'restore-text', rows: 5, placeholder: 'Or paste the backup text here' });
    const error = h('p', { class: 'warn', role: 'alert', hidden: true });
    const found = h('p', { class: 'note', role: 'status' });
    const confirm = h('button', { class: 'next', hidden: true, onclick: restore }, 'Replace my progress');
    let pending = null;

    // iPhone: the share sheet offers "Save to Files". Elsewhere: a normal download.
    async function saveFile() {
      const name = `sprout-backup-${today()}.txt`;
      const data = new File([backup()], name, { type: 'text/plain' });
      if (navigator.canShare && navigator.canShare({ files: [data] })) {
        try {
          await navigator.share({ files: [data] });
          saveNote.textContent = 'Backup shared. Check that it was saved where you chose.';
          return;
        } catch (e) {
          if (e.name === 'AbortError') {
            saveNote.textContent = 'Cancelled. Nothing was saved.';
            return;
          }
        }
      }
      const link = h('a', { href: URL.createObjectURL(data), download: name });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      saveNote.textContent = `Download started: ${name}`;
    }

    async function copyText() {
      const value = backup();
      try {
        await navigator.clipboard.writeText(value);
        saveNote.textContent = 'Copied. Paste it into a note and keep it.';
      } catch (e) {
        backupBox.value = value;
        backupBox.hidden = false;
        backupBox.select();
        saveNote.textContent = 'Select the text below and copy it.';
      }
    }

    // Reading a backup only describes it. Nothing changes until it is confirmed.
    function check(raw) {
      pending = null;
      confirm.hidden = true;
      error.hidden = true;
      found.textContent = '';
      if (!raw.trim()) return;
      try {
        pending = L.parseBackup(raw);
      } catch (e) {
        error.textContent = e.message;
        error.hidden = false;
        return;
      }
      const lessons = Object.keys(pending.state.done).length;
      const topics = pending.state.custom.length;
      found.textContent = `Backup from ${pending.saved}: ${lessons} lesson${lessons === 1 ? '' : 's'} done, `
        + `${topics} added topic${topics === 1 ? '' : 's'}. Restoring replaces everything in Sprout on this device.`;
      confirm.hidden = false;
    }

    function restore() {
      if (!pending) return;
      state = pending.state;
      save();
      home();
    }

    file.addEventListener('change', async () => {
      const chosen = file.files[0];
      if (!chosen) return;
      paste.value = '';
      try {
        check(await chosen.text());
      } catch (e) {
        error.textContent = 'That file could not be read.';
        error.hidden = false;
      }
    });
    paste.addEventListener('input', () => {
      file.value = '';
      check(paste.value);
    });

    show(
      h('header', { class: 'player-top' },
        h('button', { class: 'close', 'aria-label': 'Close', onclick: home }, '✕'),
        h('h1', null, 'Backup')),
      h('div', { class: 'form' },
        h('h2', null, 'Save a backup'),
        h('p', { class: 'note' }, 'Includes your progress, streak and added topics.'),
        h('button', { class: 'next', onclick: saveFile }, 'Save backup file'),
        h('button', { class: 'back', onclick: copyText }, 'Copy as text'),
        saveNote,
        backupBox,
        h('h2', null, 'Restore'),
        h('label', { for: 'file' }, 'Choose a backup file'),
        file,
        paste,
        error,
        found,
        confirm),
    );
  }

  // Refresh the home screen if the app was left open overnight.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && app.querySelector('.review')) home();
  });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  home();
})();
