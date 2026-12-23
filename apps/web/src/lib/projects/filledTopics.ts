import type { Localized } from '@portfolio/shared';
import type { Project, ProjectTopic } from '@/types/projects';

export interface TopicText {
  topic: ProjectTopic;
  text: Localized<string>;
}

export function filledTopics(project: Project, topics: readonly ProjectTopic[]): TopicText[] {
  return topics.flatMap((topic) => {
    const text = project[topic];
    return text ? [{ topic, text }] : [];
  });
}
