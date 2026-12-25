/**
 * 编辑器加载骨架：服务端首屏、鉴权/数据加载、过期 session 跳转期间共用。
 * 保持零重依赖，既能在 server component（loading.tsx）里渲染，也能被客户端组件复用。
 */
export default function EditorSkeleton({ label = 'Loading editor…' }: { label?: string }) {
  return (
    <div
      className="grow bg-gray-50 flex flex-col"
      aria-busy="true">
      {/* 工具条占位 */}
      <div className="flex items-center justify-between gap-3 border-b bg-white px-3 sm:px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="size-6 rounded bg-gray-100" />
          <div className="hidden md:block h-4 w-28 rounded bg-gray-100" />
          <div className="ml-2 h-8 w-40 rounded-md bg-gray-100" />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-8 rounded border border-gray-200 bg-gray-100" />
          <div className="h-9 w-16 rounded bg-orange-200/70" />
        </div>
      </div>

      <div className="flex flex-1 min-h-0 items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span
            aria-hidden="true"
            className="size-6 animate-spin rounded-full border-2 border-orange-500 border-t-transparent"
          />
          <p
            role="status"
            aria-live="polite"
            className="text-sm text-gray-500">
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}
