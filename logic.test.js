// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const L = require('./logic.js');
const courses = require('./lessons.js');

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
