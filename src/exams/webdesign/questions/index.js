export {
  CATEGORIES
} from "./categories";

import { theoryQuestions as originalTheoryQuestions } from "./theory";
import { advancedTheoryQuestions } from "./theoryAdvancedBatch01";
import { advancedTheoryQuestionsBatch02 } from "./theoryAdvancedBatch02";

// EDITORIAL REVIEW REQUIRED: new questions remain pending_review. Do not publish without clearance.
export const theoryQuestions = [
  ...originalTheoryQuestions,
  ...advancedTheoryQuestions,
  ...advancedTheoryQuestionsBatch02,
];
