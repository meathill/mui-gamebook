# TESTING

## 测试框架

- [Vitest](https://vitest.dev/) 4.x，`jsdom` 环境
- 配置统一放在仓库根目录：
  - `vitest.config.ts` — 管理整个 monorepo 的测试，`include` 覆盖 `packages/*/tests/**/*.{test,spec}.{ts,tsx}`
  - `vitest.setup.ts` — 全局 setup，mock `localStorage`、引入 `@testing-library/jest-dom`
- `packages/app` 额外有自己的 `vitest.config.ts`（需要 `@` → `src` 的别名和 jsdom 插件），可以在包内单独跑测试；其余包/站点都依赖根配置
## 运行测试

作者资料专项执行 `pnpm exec vitest run packages/app/tests/lib/authors.test.ts packages/app/tests/api/author.test.ts packages/app/tests/components/author-profile.test.tsx packages/app/tests/components/TitleScreen.test.tsx packages/app/tests/lib/public-cache.test.ts`。使用本地 Miniflare，需要允许本机回环监听。浏览器验收覆盖经典和沉浸、普通和全屏标题、公开和授权预览、手机和桌面，共 16 个场景。检查标题署名、评论前的名片及作品总数，确保最后一部作品下架后主页不可见。

站方素材协助专项：`pnpm exec vitest run packages/app/tests/lib/media-assistance packages/app/tests/components/media-assistance-setting.test.tsx`。
该组使用 Wrangler 配套 Miniflare 的本地 D1/R2，运行真实迁移、唯一约束、并发领取、版本冲突及文件恢复；不读取 `.env`，不连接生产数据库。包含「20 张图改 1 张，其余 19 张不重做」及真实 Worker 流式上传超过 8 MB 的回归。

```bash
pnpm test          # 跑全部测试（必须在仓库根目录执行）
pnpm test:ui       # 带 UI 界面
npx vitest run <path>   # 只跑某个文件，同样要在仓库根目录执行
```

不要在子包目录里直接跑 `pnpm test`——多数子包没有自己的 `test` 脚本（`packages/app` 除外），统一由根目录的 vitest 通过 `include` 规则发现所有测试文件。

## 类型检查

```bash
pnpm run typecheck   # 聚合跑所有 workspace 包各自的 tsc --noEmit
```

也可以单独跑某个包：`pnpm --filter <package-name> run typecheck`。

**`packages/app` 的 typecheck 依赖 `cloudflare-env.d.ts`**（wrangler 生成的 Cloudflare 绑定类型声明）。这个文件按约定不提交到仓库、也不由 CI 管理，需要时在 `packages/app` 目录下本地生成：

```bash
pnpm run cf-typegen
```

没生成过这个文件时，`packages/app` 的 typecheck 会报出大量 `Property 'DB'/'ASSETS_BUCKET'/... does not exist on type 'CloudflareEnv'` 之类的错误——这不是真实的类型问题，只是绑定类型还没生成。

typecheck 目前**没有接入 CI**，只作为本地开发工具使用。

## 编写测试的约定

- 测试文件与源码文件同名，加 `.test.ts` / `.test.tsx` 后缀
- `packages/*` 下测试放在包内的 `tests/` 目录，实际约定并不统一：`tests/lib/**` 镜像 `src/lib/**`（或 `lib/**`）的子目录结构（如 `tests/lib/editor/extensions/`）；但 `tests/components/**`、`tests/hooks/**`、`tests/api/**` 是**打平存放**——不管源文件在 `src/components/` 下哪个子目录，测试文件一律直接放这三个目录下一层（例：`src/components/editor/SceneMetadataBlock.tsx` 的测试是 `tests/components/SceneMetadataBlock.test.tsx`，没有 `editor/` 子目录）。写新测试前先看这三个目录下现有文件的实际摆放方式，不要凭直觉镜像 `src/` 结构
- Hook 测试用 `@testing-library/react` 的 `renderHook`/`act`；组件测试用 `render`/`screen`/`fireEvent`
- 涉及 React state 的 hook 测试要注意：传给 hook 的引用类型参数（比如 `game` 对象）必须在 `renderHook` 回调之外构造成稳定引用，如果每次渲染都重新构造，可能因为 effect 依赖数组识别为"变化"而导致无限渲染循环
- jsdom 没有实现的浏览器 API 需要手动 mock，仓库里已有可参考的例子：
  - `Element.scrollTo` / `window.scrollTo`
  - `AudioContext`（`useSfx`/`useAudioPlayer` 相关测试）
  - 打字机效果的 `setTimeout` 时序，配合 `vi.useFakeTimers()`

## 覆盖现状（如实记录，不是目标）

2026-07 完成了一轮大规模测试覆盖补齐（Phase 7，按认证/计费/链上 > 核心业务逻辑 > UI 组件 > 边缘代码的优先级分批推进，过程记录已从 `WIP.md` 清空）。目前覆盖较完整的部分：

- DSL 解析器（`packages/parser`）
- `site-common` 的游戏播放核心 hooks（`use-game-player`/`use-save-system`/`use-route-map`/`use-game-controls`/`use-game-settings`/`use-sfx`）
- 四个 AI provider（`claude`/`mimo`/`openai`/`google`）均有专属测试
- 认证与计费核心 lib（`usage-limit.ts`/`ai-usage.ts`/`auth-server.ts`/`auth-config.ts`）
- `packages/app/src/app/api/**/route.ts` 绝大部分 route（AI 生成计费闭环、Story Protocol 注册、其余 CRUD/代理类 route）
- 编辑器核心业务逻辑 `packages/app/src/lib/editor/handlers/`，以及编辑器 UI 组件（`RichEditor`/`VisualEditor`/`Inspector`/`ChatPanel` 等）
- `packages/app/src/components/admin/`、`game-player/`

2026-09 新增：Stripe 计费闭环（`tests/api/stripe-billing.test.ts`）、游戏评分与评价（`tests/lib/game-ratings.test.ts`/`tests/api/cms-game-ratings.test.ts`）、MCP 端点与鉴权（`tests/api/mcp.test.ts`/`tests/lib/mcp-auth.test.ts`）、后台列表排序筛选（`list-query` 等）。

2026-10 新增：WebMCP 只读工具与工具清单（`packages/webmcp/tests/`）、编辑器工作副本执行引擎与整批回滚（`tests/lib/editor/chatFunctionHandlers.test.ts`、`tests/lib/editor/handlers/*`）、chatbot 多轮工具闭环（`tests/components/editor/useChatbot.test.ts`、`tests/lib/editor/chat-images.test.ts`、`tests/api/cms-games-chat.test.ts`）、in-page WebMCP 注册与注销（`tests/lib/editor/useWebMcpTools.test.ts`）、三家 Provider 的 tool call/result 消息映射（`packages/core/tests/*-provider.test.ts`）。

2026-11 ~ 2026-12 新增：OTP 登录、用户封禁与 NSFW 发布审查（`tests/lib/content-moderation.test.ts`、`tests/api/admin-users.test.ts`、`tests/api/admin-games-moderate.test.ts`）、有声书 v3 数据格式与独立听书页（`packages/core/tests/audiobook/*`、`tests/api/*audiobook*`、`tests/components/AudiobookListener.test.tsx`）、三语词条对齐与硬编码中文门禁（`tests/i18n/*`、`tests/lib/blog-post-metadata.test.ts`）、作者主页与固定短码（`tests/lib/authors.test.ts`、`tests/api/author.test.ts`）、场景 BGM 淡入淡出控制器、前端错误上报、同源评论模块加载与导航进度条（`tests/components/bgm-controller.test.ts`、`tests/components/error-reporter.test.tsx`、`tests/lib/comment-vendor.test.ts`、`tests/components/navigation-progress.test.tsx`）。

明确不测的部分（结构性障碍或纯展示，非遗漏）：
- Next.js `page.tsx`/`layout.tsx` 里用 `async function` 声明的 Server Component——React DOM 的客户端渲染器不支持 async 函数组件，`@testing-library/react` 的 `render()` 无法调用，需要真实浏览器/RSC 渲染管线才能测
- `MiniGamePlayer.tsx` 通过 Blob + 动态 `import(blobUrl)` 加载小游戏模块，Node/jsdom 的模块加载器不支持 `blob:` scheme，"加载成功"和"游戏完成"分支在单测环境中不可达
- `story-protocol.ts` 的 `createStoryClient`/`getIpInfo` 在函数体内直接 `new` 出 viem/Story Protocol SDK 对象且依赖真实网络请求；上线前仍需在测试网跑一次真实注册，测试无法替代
- 纯静态展示组件（无 props、无条件渲染、无状态），如 `components/home/*`
- 已确认零引用的死代码一律直接清理出库（如早期的 `packages/app/src/lib/auth.ts` 与 `packages/app/src/components/editor/GameSettings.tsx`，均已删除）

## DSL 快速工具回归

手动创作验收：用未发布草稿从导入器打开新手教程，在 `start` 连续添加两个选项，分别新建并连接不同结局。把光标移到结局正文，确认「添加到场景」跟随光标，再改选其他场景插入并撤销。修改标题后切回故事保存，刷新并分别试玩两个结局。另测仅改配置后等待 20 秒自动保存、网址重名和双标签页版本冲突，两种冲突应给出不同的修改建议。

片段与事务测试位于 `packages/app/tests/lib/editor/dsl-*.test.ts`，真实 TipTap + dialog 交互测试位于 `packages/app/tests/components/dsl-tool-dialog.test.tsx`；表达式往返覆盖在 `packages/parser/tests/expression-stringify.test.ts`，文本原样保存覆盖在 `packages/app/tests/lib/editor/useEditorData.test.ts`。

验收需覆盖：工具栏创建后再次点击编辑、手动改文本后回填、取消/撤销/重做、中文输入法、弹窗期间外部修改、嵌套条件，以及语音/静态媒体/未知字段经保存与流程图往返的保留。

长正文滚动回归：在实际编辑页载入足以超过三屏的剧本，在桌面和窄屏下将“故事正文”滚动到中部、底部及顶部。剧情工具栏的顶部位置应保持不变，正文滚动不应转为整个页面滚动；滚动后仍能打开插入表单，并通过大纲或目标场景定位到对应标题。jsdom 不计算布局，这项需用真实浏览器验收。
