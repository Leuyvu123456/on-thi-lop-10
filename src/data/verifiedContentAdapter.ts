import {
  filterTopics,
  getExamFocusTopics,
  getTopicById,
  mergeWithVerifiedContent,
  normalizeRawTopic,
  type TopicFilterOptions,
} from '../utils/adapter';
import { SAMPLE_TOPICS } from './sampleTopics';

export {
  filterTopics,
  getExamFocusTopics,
  getTopicById,
  normalizeRawTopic,
  type TopicFilterOptions,
};

export function loadKnowledgeBase() {
  return mergeWithVerifiedContent(SAMPLE_TOPICS);
}
