import EditorSkeleton from '@/components/editor/editor-skeleton';
import { loadStudioMessages, resolveStudioLocale } from '@/i18n/studio-locale';

// 服务端渲染期间先给出编辑器骨架，避免移动端读到白屏/空白
export default async function EditorLoading() {
  const locale = await resolveStudioLocale();
  const studio = await loadStudioMessages(locale);
  const label = ((studio.editor.skeleton ?? {}) as { loading?: string }).loading;
  return <EditorSkeleton label={label} />;
}
