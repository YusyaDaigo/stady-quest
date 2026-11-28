import { createServer } from 'vite';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { assertWebDesignTheoryPool, pickWebDesignTheoryPractice, pickWebDesignTheoryMock } from '../../src/exams/webdesign/theorySampling.js';

const vite = await createServer({
  root: process.cwd(),
  configFile: false,
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});

try {
  const { theoryQuestions } = await vite.ssrLoadModule('/src/exams/webdesign/questions/index.js');
  const { getWebDesignQuestionPool } = await vite.ssrLoadModule('/src/exams/questionPools.js');
  const pool = getWebDesignQuestionPool();
  assertWebDesignTheoryPool(pool);
  assert.equal(theoryQuestions.length, 200);
  assert.deepEqual(new Set(theoryQuestions.map((q) => q.id)), new Set(pool.map((q) => q.id)));
  const practice = pickWebDesignTheoryPractice(pool);
  const mock = pickWebDesignTheoryMock(pool);
  assert.equal(practice.length, 30);
  assert.equal(mock.length, 25);
  assert.equal(new Set(practice.map((q) => q.id)).size, 30);
  assert.equal(new Set(mock.map((q) => q.id)).size, 25);
  const menu = await readFile('src/exams/webdesign/WebDesignMenu.jsx', 'utf8');
  assert.ok(menu.includes('theoryQuestions.length') || menu.includes('getWebDesignQuestionPool'), 'メニューの学科件数参照を要確認');
  const app = await readFile('src/App.jsx', 'utf8');
  assert.ok(app.includes('pickWebDesignTheoryPractice(') && app.includes('pickWebDesignTheoryMock('));
  const statuses = Object.entries(pool.reduce((acc, q) => {
    const key = q.reviewStatus ?? '(unset)';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {}));
  console.log('PASS: WebDesign runtime pool = 200 unique IDs');
  console.log('PASS: practice = 30 / mock = 25 (TF 10 + MC 15)');
  console.log('INFO: review statuses =', JSON.stringify(Object.fromEntries(statuses)));
  console.log('NOTICE: 本検証は公開・審査承認を意味しません');
} finally {
  await vite.close();
}
