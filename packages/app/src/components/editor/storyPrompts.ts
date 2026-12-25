// AI 故事创作引导提示键名：文案由 editor.importer.prompts.<key> 提供
export const STORY_PROMPT_KEYS = ['p0', 'p1', 'p2', 'p3', 'p4'] as const;
export type StoryPromptKey = (typeof STORY_PROMPT_KEYS)[number];
