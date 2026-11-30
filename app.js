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
      const percent = v.items.every((b) => b.display.endsWith('%') && b.value <= 100);
      const max = percent ? 100 : Math.max(...v.items.map((b) => b.value)) || 1;
      body = h('div', { class: 'v-bars' }, v.items.map((b) => {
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

  function home() {
    const due = dueKeys().length;
    const streak = L.currentStreak(state, today());

    const courseBlocks = allCourses().map((course, n) => {
      const finished = course.lessons.filter((l) => state.done[lessonKey(course, l)]).length;
      const isCustom = state.custom.includes(course);
      let armed = false;
      return h('section', { class: `course tone-${n % 4}` },
        h('header', null,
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
        isCustom && h('button', {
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
    });

    show(
      h('header', { class: 'top' },
        h('h1', null, 'Sprout'),
        h('span', { class: 'streak', title: 'Days in a row' }, `🔥 ${streak}`)),
      saveFailed && h('p', { class: 'warn' }, 'Your progress cannot be saved in this browser mode.'),
      h('button', { class: 'review', disabled: due === 0, onclick: playReview },
        h('b', null, due === 0 ? 'Nothing to review' : `Review ${due} question${due === 1 ? '' : 's'}`),
        h('span', null, due === 0 ? 'Questions come back here after you finish lessons.' : 'A quick round to keep it in your head.')),
      ...courseBlocks,
      h('button', { class: 'add', onclick: addCourse }, '+ Add your own topic'),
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

  // Refresh the home screen if the app was left open overnight.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && app.querySelector('.review')) home();
  });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  home();
})();
