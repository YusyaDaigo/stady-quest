import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assertWebDesignTheoryPool,
  pickWebDesignTheoryPractice,
  pickWebDesignTheoryMock,
  shuffleWebDesignTheory,
} from '../../src/exams/webdesign/theorySampling.js';

const fullPool = Array.from({ length: 200 }, (_, index) => ({
  id: `q-${String(index + 1).padStart(3, '0')}`,
  subject: 'webdesign',
  category: index % 2 ? 'HTML・CSS' : 'インターネット・WWW',
  questionType: index % 2 ? 'multiple_choice' : 'true_false',
}));

// 再現可能な擬似乱数を使い、繰り返し抽選の非固定性を検証する。
function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function validateUniqueFromPool(questions, expectedCount) {
  assert.equal(questions.length, expectedCount);
  assert.equal(new Set(questions.map((q) => q.id)).size, expectedCount);
  assert.ok(questions.every((q) => fullPool.includes(q)));
}

test('元配列を破壊せず200問を検証できる', () => {
  assert.equal(assertWebDesignTheoryPool(fullPool).length, 200);
  const original = fullPool.map((q) => q.id);
  const shuffled = shuffleWebDesignTheory(fullPool, seededRandom(1));
  validateUniqueFromPool(shuffled, 200);
  assert.deepEqual(fullPool.map((q) => q.id), original);
});

test('練習は全200問から30問、再実行で抽出結果が変わる', () => {
  const a = pickWebDesignTheoryPractice(fullPool, { random: seededRandom(1) });
  const b = pickWebDesignTheoryPractice(fullPool, { random: seededRandom(2) });
  validateUniqueFromPool(a, 30);
  validateUniqueFromPool(b, 30);
  assert.notDeepEqual(a.map((q) => q.id), b.map((q) => q.id));
  // 旧プール25問より後ろの問題も候補に含まれる。
  assert.ok(a.some((q) => Number(q.id.slice(2)) > 25));
});

test('模試は全200問から正誤10問＋4択15問を再抽選', () => {
  const a = pickWebDesignTheoryMock(fullPool, seededRandom(3));
  const b = pickWebDesignTheoryMock(fullPool, seededRandom(4));
  validateUniqueFromPool(a, 25);
  validateUniqueFromPool(b, 25);
  assert.equal(a.slice(0, 10).filter((q) => q.questionType === 'true_false').length, 10);
  assert.equal(a.slice(10).filter((q) => q.questionType === 'multiple_choice').length, 15);
  assert.notDeepEqual(a.map((q) => q.id), b.map((q) => q.id));
  assert.ok(a.some((q) => Number(q.id.slice(2)) > 25));
});

test('カテゴリ練習は200問を起点に指定カテゴリから10問', () => {
  const questions = pickWebDesignTheoryPractice(fullPool, {
    count: 10,
    category: 'HTML・CSS',
    random: seededRandom(5),
  });
  validateUniqueFromPool(questions, 10);
  assert.ok(questions.every((q) => q.category === 'HTML・CSS'));
});

test('25問のみ・重複ID・型の不足では安全停止する', () => {
  assert.throws(() => pickWebDesignTheoryPractice(fullPool.slice(0, 25)), /200問必要/);
  assert.throws(() => pickWebDesignTheoryMock([...fullPool.slice(0, 199), fullPool[0]]), /重複/);
  assert.throws(() => pickWebDesignTheoryMock(fullPool.map((q) => ({ ...q, questionType: 'true_false' }))), /4択15問/);
});
