// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const L = require('./logic.js');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Load the lesson files the same way the page does, in the order index.html lists them.
const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');
const scripts = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
const page = {};
page.window = page;
vm.createContext(page);
for (const file of scripts.filter((f) => f === 'lessons.js' || f.startsWith('packs/'))) {
  vm.runInContext(read(file), page, { filename: file });
}
const courses = page.COURSES;

test('addDays crosses month and year ends', () => {
  assert.strictEqual(L.addDays('2026-12-31', 1), '2027-01-01');
  assert.strictEqual(L.addDays('2028-03-01', -1), '2028-02-29');
});

test('a missed lesson question is due today, a correct one tomorrow', () => {
  assert.strictEqual(L.firstAnswer(false, '2026-11-30').due, '2026-11-30');
  assert.strictEqual(L.firstAnswer(true, '2026-11-30').due, '2026-12-01');
});

test('correct reviews space out and a miss starts over', () => {
  const up = L.reviewAnswer({ box: 0 }, true, '2026-11-30');
  assert.deepStrictEqual(up, { box: 1, due: '2026-12-03' });
  assert.deepStrictEqual(L.reviewAnswer({ box: 4 }, false, '2026-11-30'), { box: 0, due: '2026-12-01' });
  assert.strictEqual(L.reviewAnswer({ box: 5 }, true, '2026-11-30').box, 5);
});

test('streak grows daily, holds within a day and resets after a gap', () => {
  const s = { streak: 3, lastDay: '2026-11-29' };
  assert.strictEqual(L.bumpStreak(s, '2026-11-30').streak, 4);
  assert.strictEqual(L.bumpStreak(s, '2026-11-29').streak, 3);
  assert.strictEqual(L.bumpStreak(s, '2026-12-02').streak, 1);
  assert.strictEqual(L.currentStreak(s, '2026-11-30'), 3);
  assert.strictEqual(L.currentStreak(s, '2026-12-01'), 0);
});

test('every starter course passes the same check as pasted courses', () => {
  for (const course of courses) {
    assert.doesNotThrow(() => L.parseCourse(JSON.stringify(course)), course.title);
  }
});

test('starter ids are unique', () => {
  const keys = courses.flatMap((c) => c.lessons.map((l) => `${c.id}/${l.id}`));
  assert.strictEqual(new Set(keys).size, keys.length);
});

test('every course has a known category and a quiz in each lesson', () => {
  const known = ['Faith', 'Philosophy', 'History', 'Culture', 'Mind', 'Body', 'Life'];
  for (const course of courses) {
    assert.ok(known.includes(course.category), course.title);
    for (const lesson of course.lessons) {
      assert.ok(lesson.cards.some((c) => c.type === 'quiz'), `${course.id}/${lesson.id}`);
    }
  }
});

test('course ids are unique', () => {
  assert.strictEqual(new Set(courses.map((c) => c.id)).size, courses.length);
});

test('every page script is saved for offline use', () => {
  const worker = read('sw.js');
  for (const file of scripts) assert.ok(worker.includes(`'${file}'`), file);
});

test('pasted replies may have text around the course', () => {
  const reply = 'Here you go:\n```json\n' + JSON.stringify(courses[0]) + '\n```';
  assert.strictEqual(L.parseCourse(reply).title, courses[0].title);
});

test('bad courses are rejected with a readable reason', () => {
  assert.throws(() => L.parseCourse('hello'), /does not look like a course/);
  assert.throws(() => L.parseCourse('{"title": '), /does not look like|broken/);
  const bad = {
    title: 'T', blurb: 'B',
    lessons: [{ title: 'L', cards: [{ type: 'quiz', question: 'Q', options: ['a', 'b'], answer: 2, why: 'w' }] }],
  };
  assert.throws(() => L.parseCourse(JSON.stringify(bad)), /card 1: answer/);
});

const sample = () => {
  const course = { ...L.parseCourse(JSON.stringify(courses[0])), id: 'my-abc123' };
  course.lessons.forEach((l, i) => { l.id = `l${i}`; });
  return {
    done: { 'memory/forgetting': '2026-11-30' },
    reviews: { 'my-abc123/l0/2': { box: 2, due: '2026-12-07' } },
    streak: 4,
    lastDay: '2026-11-30',
    custom: [course],
  };
};

test('a backup restores exactly what was saved', () => {
  const restored = L.parseBackup(L.makeBackup(sample(), '2026-11-30'));
  assert.strictEqual(restored.saved, '2026-11-30');
  assert.deepStrictEqual(restored.state, sample());
});

test('a long unlabelled bar value survives a backup', () => {
  const state = sample();
  state.custom = [{
    ...L.parseCourse(JSON.stringify({
      title: 'T', blurb: 'B',
      lessons: [{ title: 'L', cards: [{ type: 'idea', title: 'I', text: 'x', visual: { kind: 'bars', items: [{ label: 'a', value: 0.1 + 0.2 }, { label: 'b', value: 1 }] } }] }],
    })),
    id: 'my-x',
  }];
  state.custom[0].lessons[0].id = 'l0';
  assert.doesNotThrow(() => L.parseBackup(L.makeBackup(state, '2026-11-30')));
});

test('wrong or damaged backups are rejected', () => {
  assert.throws(() => L.parseBackup('hello'), /not a complete/);
  assert.throws(() => L.parseBackup('{"title":"a course"}'), /not a Sprout backup/);
  assert.throws(() => L.parseBackup(L.makeBackup(sample(), '2026-11-30').slice(0, -20)), /not a complete/);
  for (const change of [
    (s) => { s.streak = -1; },
    (s) => { s.reviews['my-abc123/l0/2'].box = 99; },
    (s) => { s.done = []; },
    (s) => { s.custom[0].id = 'memory'; },
  ]) {
    const state = sample();
    change(state);
    assert.throws(() => L.parseBackup(L.makeBackup(state, '2026-11-30')), /damaged/);
  }
});
