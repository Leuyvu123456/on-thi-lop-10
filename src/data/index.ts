import {
  filterTopics,
  getDisplayGroup,
  getExamFocusTopics,
  getTopicById,
  mergeWithVerifiedContent,
  normalizeRawTopic,
  stripVietnameseTones,
  type TopicDisplayGroup,
  type TopicFilterOptions,
} from '../utils/adapter';
import { TOAN_CATALOG } from './toan';
import { VAN_CATALOG } from './van';
import { ENGLISH_CATALOG } from './english';
import { KHTN_CATALOG } from './khtn';

export * from './subjects';
export { TOAN_CATALOG } from './toan';
export { VAN_CATALOG } from './van';
export { ENGLISH_CATALOG } from './english';
export { KHTN_CATALOG } from './khtn';

export {
  filterTopics,
  getDisplayGroup,
  getExamFocusTopics,
  getTopicById,
  normalizeRawTopic,
  stripVietnameseTones,
  type TopicDisplayGroup,
  type TopicFilterOptions,
};

export const FULL_SGK_CATALOG = [
  ...TOAN_CATALOG,
  ...VAN_CATALOG,
  ...ENGLISH_CATALOG,
  ...KHTN_CATALOG,
];

export function loadKnowledgeBase() {
  return mergeWithVerifiedContent(FULL_SGK_CATALOG);
}
