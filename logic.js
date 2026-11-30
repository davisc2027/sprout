// Pure rules: dates, streaks, review scheduling and lesson-file checking.
// Loaded by the page (window.Logic) and by the tests (require).
(function (root) {
  'use strict';

  // Days until a question comes back after each correct review in a row.
  const INTERVALS = [1, 3, 7, 14, 30, 60];

  function dayString(date) {
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${m}-${d}`;
  }

  function addDays(day, n) {
    const [y, m, d] = day.split('-').map(Number);
    return dayString(new Date(y, m - 1, d + n));
  }

  // First time a question is seen inside a lesson. A miss comes back today.
  function firstAnswer(correct, today) {
    return { box: 0, due: correct ? addDays(today, INTERVALS[0]) : today };
  }

  // An answer during review. Correct moves it further out; a miss starts over.
  function reviewAnswer(item, correct, today) {
    const box = correct ? Math.min(item.box + 1, INTERVALS.length - 1) : 0;
    return { box, due: addDays(today, INTERVALS[box]) };
  }

  function bumpStreak(state, today) {
    if (state.lastDay === today) return { streak: state.streak, lastDay: today };
    const continued = state.lastDay === addDays(today, -1);
    return { streak: continued ? state.streak + 1 : 1, lastDay: today };
  }

  function currentStreak(state, today) {
    const alive = state.lastDay === today || state.lastDay === addDays(today, -1);
    return alive ? state.streak : 0;
  }

  // ---- Checking pasted courses ----

  function fail(where, problem) {
    throw new Error(`${where}: ${problem}`);
  }

  function text(value, where, max) {
    if (typeof value !== 'string' || !value.trim()) fail(where, 'needs some text');
    if (value.length > max) fail(where, `is too long (limit ${max} characters)`);
    return value.trim();
  }

  function list(value, where, min, max) {
    if (!Array.isArray(value) || value.length < min || value.length > max) {
      fail(where, `needs ${min} to ${max} items`);
    }
    return value;
  }

  function number(value, where) {
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
      fail(where, 'needs a number that is 0 or more');
    }
    return value;
  }

  function checkVisual(v, where) {
    if (!v || typeof v !== 'object') fail(where, 'is not a picture description');
    const out = { kind: v.kind };
    if (v.caption !== undefined) out.caption = text(v.caption, `${where} caption`, 200);
    if (v.kind === 'big') {
      out.value = text(v.value, `${where} value`, 12);
      out.label = text(v.label, `${where} label`, 120);
    } else if (v.kind === 'steps' || v.kind === 'cycle') {
      out.items = list(v.items, `${where} items`, 2, 6).map((s) => text(s, `${where} item`, 60));
    } else if (v.kind === 'bars') {
      out.items = list(v.items, `${where} items`, 2, 6).map((b) => ({
        label: text(b && b.label, `${where} bar label`, 40),
        value: number(b.value, `${where} bar value`),
        // Cut to the same limit as typed text, so a saved course passes this check again.
        display: b.display === undefined ? String(b.value).slice(0, 16) : text(b.display, `${where} bar display`, 16),
      }));
    } else if (v.kind === 'compare') {
      for (const side of ['left', 'right']) {
        const s = v[side] || {};
        out[side] = {
          title: text(s.title, `${where} ${side} title`, 40),
          items: list(s.items, `${where} ${side} items`, 1, 5).map((i) => text(i, `${where} ${side} item`, 80)),
        };
      }
    } else {
      fail(where, 'kind must be big, steps, cycle, bars or compare');
    }
    return out;
  }

  function checkCard(c, where) {
    if (!c || typeof c !== 'object') fail(where, 'is not a card');
    if (c.type === 'idea') {
      const out = { type: 'idea', title: text(c.title, `${where} title`, 90), text: text(c.text, `${where} text`, 600) };
      if (c.visual !== undefined) out.visual = checkVisual(c.visual, `${where} picture`);
      return out;
    }
    if (c.type === 'quiz') {
      const options = list(c.options, `${where} options`, 2, 5).map((o) => text(o, `${where} option`, 160));
      if (!Number.isInteger(c.answer) || c.answer < 0 || c.answer >= options.length) {
        fail(where, 'answer must be the position of the right option, counting from 0');
      }
      return {
        type: 'quiz',
        question: text(c.question, `${where} question`, 240),
        options,
        answer: c.answer,
        why: text(c.why, `${where} explanation`, 400),
      };
    }
    return fail(where, 'type must be idea or quiz');
  }

  // Takes the pasted text and returns a clean course, or throws a readable error.
  function parseCourse(raw) {
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    if (start < 0 || end <= start) throw new Error('That does not look like a course. Paste the whole reply.');
    let data;
    try {
      data = JSON.parse(raw.slice(start, end + 1));
    } catch (e) {
      throw new Error('The course text is broken or cut off. Ask the AI to send it again.');
    }
    return {
      title: text(data.title, 'Course title', 60),
      blurb: text(data.blurb, 'Course summary', 160),
      lessons: list(data.lessons, 'Lessons', 1, 20).map((l, i) => ({
        title: text(l && l.title, `Lesson ${i + 1} title`, 80),
        cards: list(l.cards, `Lesson ${i + 1} cards`, 1, 30).map((c, j) => checkCard(c, `Lesson ${i + 1}, card ${j + 1}`)),
      })),
    };
  }

  // ---- Backups ----

  function makeBackup(state, today) {
    return JSON.stringify({ app: 'sprout', version: 1, saved: today, state });
  }

  const isDay = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const isCount = (v) => Number.isInteger(v) && v >= 0;
  const isObject = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);

  // Takes backup text and returns { saved, state }, or throws a readable error.
  function parseBackup(raw) {
    let data;
    try {
      data = JSON.parse(raw.trim());
    } catch (e) {
      throw new Error('That is not a complete Sprout backup.');
    }
    if (!isObject(data) || data.app !== 'sprout') throw new Error('That is not a Sprout backup.');
    if (data.version !== 1) throw new Error('This backup was made by a different version of Sprout.');

    const s = data.state;
    const damaged = () => { throw new Error('This backup is damaged.'); };
    if (!isDay(data.saved) || !isObject(s) || !isObject(s.done) || !isObject(s.reviews)
      || !Array.isArray(s.custom) || !isCount(s.streak) || !(s.lastDay === null || isDay(s.lastDay))) damaged();

    const done = {};
    for (const [key, day] of Object.entries(s.done)) {
      if (!/^[\w-]+\/[\w-]+$/.test(key) || !isDay(day)) damaged();
      done[key] = day;
    }
    const reviews = {};
    for (const [key, item] of Object.entries(s.reviews)) {
      if (!/^[\w-]+\/[\w-]+\/\d+$/.test(key) || !isObject(item) || !isDay(item.due)
        || !isCount(item.box) || item.box >= INTERVALS.length) damaged();
      reviews[key] = { box: item.box, due: item.due };
    }
    const custom = s.custom.map((c) => {
      if (!isObject(c) || !/^my-[a-z0-9]+$/.test(c.id)) damaged();
      const clean = parseCourse(JSON.stringify(c));
      clean.id = c.id;
      clean.lessons.forEach((l, i) => { l.id = `l${i}`; });
      return clean;
    });

    return { saved: data.saved, state: { done, reviews, streak: s.streak, lastDay: s.lastDay, custom } };
  }

  function buildPrompt(topic) {
    return `Write a short visual course about: ${topic}

Reply with only JSON in this exact shape:
{"title":"max 60 characters","blurb":"one sentence","lessons":[{"title":"...","cards":[
{"type":"idea","title":"...","text":"2-3 plain sentences","visual":{...}},
{"type":"quiz","question":"...","options":["...","...","..."],"answer":0,"why":"..."}
]}]}

Rules:
- 3 lessons, each with 5-7 idea cards and 2-3 quiz cards.
- "answer" is the position of the correct option, counting from 0.
- "visual" is optional. Use one of:
  {"kind":"big","value":"72","label":"..."}
  {"kind":"steps","items":["...","..."]}  (2-6 items)
  {"kind":"cycle","items":["...","..."]}  (2-6 items)
  {"kind":"bars","items":[{"label":"...","value":40,"display":"40%"}]}  (2-6 bars)
  {"kind":"compare","left":{"title":"...","items":["..."]},"right":{"title":"...","items":["..."]}}
- Only state facts you are confident of. Do not invent numbers or studies.`;
  }

  const api = {
    INTERVALS, dayString, addDays, firstAnswer, reviewAnswer,
    bumpStreak, currentStreak, parseCourse, buildPrompt, makeBackup, parseBackup,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Logic = api;
})(this);
