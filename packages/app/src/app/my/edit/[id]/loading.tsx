import EditorSkeleton from '@/components/editor/editor-skeleton';

// 服务端渲染期间先给出编辑器骨架，避免移动端读到白屏/空白
export default function EditorLoading() {
  return <EditorSkeleton />;
}
