/**
 * WebDesign 3級・学科専用抽選処理。
 * 元配列は変更しない。ほかの資格の抽選・設問には影響しない。
 */
export const WEB_DESIGN_THEORY_POOL_SIZE = 200;
export const WEB_DESIGN_THEORY_PRACTICE_COUNT = 30;
export const WEB_DESIGN_THEORY_MOCK_TRUE_FALSE_COUNT = 10;
export const WEB_DESIGN_THEORY_MOCK_MULTIPLE_CHOICE_COUNT = 15;

export function assertWebDesignTheoryPool(pool) {
  if (!Array.isArray(pool) || pool.length !== WEB_DESIGN_THEORY_POOL_SIZE) {
    throw new Error(
      `ウェブデザイン学科の問題プールは200問必要です。現在: ${Array.isArray(pool) ? pool.length : '不正なデータ'}問。`
    );
  }

  const seenIds = new Set();
  for (const question of pool) {
    if (!question || typeof question.id !== 'string' || !question.id) {
      throw new Error('ウェブデザイン学科の問題IDに欠損があります。');
    }
    if (seenIds.has(question.id)) {
      throw new Error(`ウェブデザイン学科の問題IDが重複しています: ${question.id}`);
    }
    seenIds.add(question.id);
  }
  return pool;
}

// Fisher–Yates。Array.sort(() => Math.random() - 0.5) の偏りを避ける。
export function shuffleWebDesignTheory(items, random = Math.random) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function pickWebDesignTheoryPractice(
  fullPool,
  { count = WEB_DESIGN_THEORY_PRACTICE_COUNT, category = '全範囲', random = Math.random } = {}
) {
  assertWebDesignTheoryPool(fullPool);
  const candidates = category === '全範囲' || category === 'ALL'
    ? fullPool
    : fullPool.filter((question) => question.category === category);

  if (!Number.isInteger(count) || count <= 0 || candidates.length < count) {
    throw new Error(`ウェブデザイン学科の練習問題数が不足しています（候補${candidates.length}問／要求${count}問）。`);
  }

  return shuffleWebDesignTheory(candidates, random).slice(0, count);
}

export function pickWebDesignTheoryMock(fullPool, random = Math.random) {
  assertWebDesignTheoryPool(fullPool);
  const tf = fullPool.filter((question) => question.questionType === 'true_false');
  const mc = fullPool.filter((question) => question.questionType === 'multiple_choice');

  if (
    tf.length < WEB_DESIGN_THEORY_MOCK_TRUE_FALSE_COUNT ||
    mc.length < WEB_DESIGN_THEORY_MOCK_MULTIPLE_CHOICE_COUNT
  ) {
    throw new Error(
      `学科模試には正誤10問・4択15問が必要です。候補: 正誤${tf.length}問／4択${mc.length}問。`
    );
  }

  // 現行の試験形式を維持：正誤10問、次に4択15問。各グループ内は毎回再抽選。
  return [
    ...shuffleWebDesignTheory(tf, random).slice(0, WEB_DESIGN_THEORY_MOCK_TRUE_FALSE_COUNT),
    ...shuffleWebDesignTheory(mc, random).slice(0, WEB_DESIGN_THEORY_MOCK_MULTIPLE_CHOICE_COUNT)
  ];
}
