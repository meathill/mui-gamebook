开发笔记
====

## 架构演进与技术决策

### 站方 AI 素材协助（2026-10）

- 作者授权保存在 Games 中，不进入 DSL；历史作品默认关闭。仅站方管理员 MCP（专用端点 `/api/mcp/media-assistance`）可领取，生成发生在本地，不计入作者站内额度。调用和每日任务说明见 [media-assistance.md](docs/media-assistance.md)。
- **站方代开与一键撤回**（migration `0013_media_assistance_system_enroll.sql`）：队列无作者主动开启作品时，自动领取已发布、未封禁且作者未主动关闭（`media_assistance_opted_out_at IS NULL`）的作品代为开启（`enrolled_by='system'`），同时推进正文 `revision` 防止作者手头旧快照误把开关写回关闭。首次完成且有已应用素材时经 Sendflare 发送通知邮件（支持 `MEDIA_ASSISTANCE_REPLY_TO`），附 60 天有效期的 HMAC-SHA256 一键撤回链接 `/media-assistance/revert`（GET 确认页防邮件客户端预取误触发、POST 仅清除仍等于 `applied_url` 的槽位并记 `opted_out_at`）。
- 素材位置与生成请求分离：位置保存删除排除记录，生成请求按 `(gameId, SHA-256(最终输入))` 唯一。冻结最终 prompt，hash 不带作品版本、slug、序号或上传 URL。场景通过 `extra.media_assistance_id` 保持重命名后的身份；朗读按文本/说话人指纹及相同文本出现次数定位。`PLACEHOLDER_COVER` 视为缺失封面，仅含占位封面的已完成作品可重新领取并把封面重置回 `pending`。
- 生成、上传、应用分别落库，过期任务进入待核实状态，不能自动重复生成。`GameContent.revision` 由迁移中的触发器覆盖既有正文写入；条件批事务通过 `write_token` 关联后续更新，CAS 失败时后续写入均不执行。站方回填不更新 Games.updated_at，保留作者更新时间的排序语义。
- **Workers 流式上传 R2 踩坑**：`/api/agent/media-assistance/upload` 接收大文件二进制流直传 R2 时，Workers 运行时的 `bucket.put()` 要求流具备已知字节长度，直接传 `req.body` 会在生产环境报 500；必须按 `Content-Length` 用 `new FixedLengthStream(byteLength)` 包装后再写入 R2。
- 当前 DSL 每场景仅一个图片、视频及环境音频槽位。协助计划必须遵循此限制，不能通过增加同类节点实现多素材，以免序列化丢失。

### coss ui 组件体系（2026-10）

- 基础组件统一迁移到 coss ui（shadcn/ui 新域名）风格：组件源码手写移植到 `packages/app/src/components/ui/`（kebab-case），未用 CLI 脚手架；`components.json` 已配置，后续可用 `pnpm dlx shadcn@latest add` 增补。图标适配为 phosphor、`cn` 复用 `@/lib`。
- Token 是语义角色制不是色板，定义在 `globals.css` 经 `@theme inline` 映射：`--primary` 品牌橙（orange-600，白字对比度达标）、`--destructive` 红、`--violet` 第二品牌色（自定义 token + 自定义变体，shadcn 标准扩展方式，不占用 secondary）；secondary/muted/accent 为中性灰阶，secondary 用于取消等非强调操作。
- 动画依赖 `tw-animate-css`（Tailwind v4 必需）。此前代码里的 `animate-in` 系列类一直是无效的（没装动画库），引入后才真正生效。
- select 一律用 `ui/native-select`（样式化原生控件，保留 IME/移动端行为），不上 radix Select；布局类（flex-1、定宽）传 `wrapperClassName`。EditorSettingsTab 的发布开关保留原生 checkbox + `peer` 方案（开关外观靠 `:checked` 伪类驱动，radix Checkbox 渲染为 button 不兼容）。
- `useDialog()` 命令式弹窗 API 不变（17 个调用方零改动），内部已换 ui/dialog；决策不引入 toast，success/error 仍为阻塞弹窗。
- 踩坑：phosphor 的箭头图标叫 `Caret*` 不叫 `Chevron*`；radix 组件的 dismiss 监听在 `setTimeout(0)` 宏任务后才挂载，jsdom 测试模拟「点遮罩关闭」要先 `await act` 一个宏任务，再对 `document.body` 依次触发 `pointerDown + click`；Escape 则对 `document.body` 触发 `keyDown`。

### 整体架构

**Monorepo + pnpm workspace**
- 决策原因：项目包含 DSL 解析器、AI 提供者核心、WebMCP 工具集、主站 Web 应用、本地 CLI 与批量素材生成器等多个子系统，共享类型定义和核心逻辑
- 结构：`packages/` 存放全部工作区包（`parser`、`core`、`webmcp`、`site-common`、`app`、`cli`、`asset-generator`）；早期独立读者子站（`sites/`）已随主站统一（#25）全部下线清理

**Next.js + Cloudflare Workers（OpenNext）**
- 最初使用标准 Next.js，后迁移到 OpenNext 以部署到 Cloudflare Workers
- 决策原因：Cloudflare 的边缘计算成本低、冷启动快，适合全球分发
- 踩坑：Next.js 版本升级可能破坏 Cloudflare Workers 兼容性，曾降级 Next.js 解决（详见提交 #32）

**D1 数据库（SQLite）+ Drizzle ORM**
- 决策原因：与 Cloudflare Workers 原生集成，零配置、免运维
- 配合 Drizzle ORM 做 schema 管理和迁移
- 限制：无法直接做复杂的关联查询，需要应用层处理

**better-auth 认证**
- 决策原因：轻量、支持邀请制注册，与 Next.js App Router 集成良好
- 当前为邀请制（非开放注册）
- Cookie 跨域通过 `COOKIE_DOMAIN` 环境变量控制

### DSL 设计决策

**Markdown-like 语法**
- 决策原因：降低创作者门槛，Markdown 语法广泛认知
- 基于 Remark/Unified 生态构建解析器，可复用社区插件
- YAML frontmatter 存储元数据

**DSL 演进关键节点**：
1. 初始版本：基本场景、选项、变量
2. 新增 cover prompt 支持（封面图 AI 生成提示词）
3. 简化 parser/stringifier（减少自定义语法，更贴近标准 Markdown）
4. 支持小游戏代码块嵌入

**数据隔离（toPlayableGame）**
- AI 相关字段（prompt、description、style 配置）仅编辑器可见
- 玩家端只看到最终生成的资源 URL 和内容
- 保护创作者的 prompt 不被泄露

### AI 架构决策

**多 Provider 统一抽象**
- 统一 `AiProvider` 接口，支持 Google Gemini 和 OpenAI
- 决策原因：避免供应商锁定，不同任务可选用最优模型
- 工厂函数 `createAiProvider()` 按配置自动选择

**异步操作系统**
- 视频生成等耗时操作使用 `pending://` 占位符
- 前端每 10 秒轮询检查状态
- 决策原因：Cloudflare Workers 有执行时间限制，长任务必须异步

**AI 用量记实际服务的模型（issue #23）**
- Result 上的 `model` 可选。Provider 用 `servedModel(响应里的模型, 本次请求的模型)`：响应优先（Gemini 是 `modelVersion`，OpenAI/Claude/MiMo/OpenCode 是 `model`），没有再退回请求名。
- `recordAiUsage` 再退回配置名，所以旧 mock 不回填时账面不变。空串不算有效模型 ID。
- 视频状态轮询只有响应带了模型才写入，避免没有模型的失败结果多出一个空字段。

**每日 AI 用量限制**
- 基于用户维度的每日配额
- 不同操作类型（文本、图片、音频、视频）分别计量
- 每日用量曾经是 KV 里单独维护的一份"读-改-写"计数器，并发请求下会丢计数（2026-07 维护周期修复）。
  修复方向：`recordAiUsage` 本来就会把每次用量当一行写进 D1 `AiUsage` 表，`getUserDailyUsage`
  直接对这张表按用户 + 当日范围做实时 SUM 聚合即可，不需要另外维护一份计数器——只有 INSERT、
  没有共享可变状态可读改写，天然没有竞态问题。代价是每次检查配额都要跑一次聚合查询，
  已加 `(user_id, created_at)` 复合索引兜住。

### 状态管理演进

**SWR → TanStack Query**
- 迁移原因：TanStack Query 的缓存策略更灵活，mutation 支持更好
- 编辑器场景需要频繁的乐观更新，TanStack Query 的 mutation + invalidation 模式更适合

**Zustand + Zundo**
- 引入原因：编辑器需要全局状态管理（当前选中场景、编辑状态等）
- Zundo 提供撤销/重做能力，对编辑器是核心需求

### 部署与运维经验

**Next.js + Cloudflare Workers 兼容性**
- OpenNext 桥接 Next.js 到 Cloudflare Workers 运行时
- 部分 Next.js 功能在 Workers 中不可用，需要关注 OpenNext 文档
- 依赖升级后务必测试 Workers 部署

**SEO 实践**
- robots.txt 和 sitemap 需要特殊处理（预渲染）
- **作品统一主站（2026-10，issue #25）**：子站已停用，移除编辑器站点模版/二级域名入口及播放页的子站跳转。历史 `site_template` / `subdomain` 仅保留 DSL 往返兼容，绑定不能代替发布标志；播放、canonical、分享地址和 sitemap 全部使用本站 `/play/[slug]`。sitemap 直接复用公开目录，不因历史绑定排除作品，也不额外逐部抓取详情。
- IndexNow 主动推送给搜索引擎（共用 `packages/app/src/lib/indexnow.ts`，内嵌与 `public/<key>.txt` 一致的公开 key、`api.indexnow.org` 失败自动回退 `yandex.com/indexnow`；`packages/app/scripts/index-now.ts` 支持 `--all` / `--dry-run` 手动批量提交且会校验公钥文件；`revalidatePublicCatalog` 已在 Workers `ctx.waitUntil` 延迟边缘 purge 后自动对公开作品变更异步推送）
- 域名验证文件放在 public 目录

**Ahrefs Site Audit 体检与修复（2026-07-25，muistory.com Health Score 38→待复测）**
- 起因：当时 `curl http://muistory.com` 直接 200、不跳转 https，导致 sitemap.xml 同时以两个协议被抓到、站内几乎每个页面都有 http/https 两份"重复页面"。**2026-08-15 复核（issue #13）**：apex / www / sitemap / 小鸟说 / 55 的 HTTP 入口均已 301 到 HTTPS，sitemap `<loc>`、canonical、robots 也全是 HTTPS。HTTP→HTTPS 仍只在 Cloudflare zone 层做，应用不写重定向。应用侧用 `getPublicSiteUrl()` 把 `NEXT_PUBLIC_SITE_URL` 收成 https origin（localhost 除外），避免环境变量写成 http 或带尾斜杠时再把 HTTP URL 写进 sitemap/JSON-LD。sitemap 静态条目不再写请求时刻 `lastmod`。
- **`/play/[slug]`（核心阅读页）曾经对爬虫是空壳**：`GamePlayer.tsx`/`GamePlayerImmersive.tsx` 用一个 `isLoaded`（`use-game-player.ts` 里只在 `useEffect` 读完 `localStorage` 存档后才置 true）挡在标题页前面，SSR 阶段 effect 不跑，导致服务端渲染出来的内容永远只是"加载中"四个字，标题、简介、封面全部拿不到。修复：直接不挡这层——`isGameStarted` 默认也是 `false`，去掉 `if (!isLoaded)` 分支后会自然落到标题页分支，新访客（含爬虫）SSR 首屏即可看到完整标题页；有存档的老用户水合后从标题页闪切到续读场景，是可接受的短暂闪烁，不是回归。**教训**：任何"先展示 loading，effect 跑完再展示正文"的模式，只要正文所需数据其实已经通过 props 同步可用（不依赖必须客户端才能读到的东西如 localStorage），就该让正文本身作为默认/首屏分支，只用 loading 兜底真正需要异步等待的部分——不然 SSR 输出的是空壳，SEO 和首屏体验双输。
- 顺手发现的模式性 bug，日后新加页面时留意：根布局 `title.template` 会自动加一次站点名（文案在 `SITE_TITLE_SUFFIX`），子路由的 title 不要再自己拼一遍站点名（曾经出现"标题 - 姆伊游戏书 | 姆伊游戏书"）；`layout.tsx` 的 `<head>` 不要手写 `<meta charSet>`/`<meta viewport>`，Next.js Metadata API 会自动注入，手写会重复两份；子路由一旦自己定义 `openGraph`，会整体覆盖（不是深合并）根布局的 `openGraph`，如果没带上 `images` 就会丢失默认分享图。
- **Bing 标题/描述过短（2026-10-14，issue #24）**：书名和简介是 UGC，不逐部改写。播放页只在 meta 上补齐（`lib/search-snippet.ts`）：标题片段不够时追加「互动小说在线玩」一类后缀，有短题材就写成「互动小说在线玩（题材）」；简介不足 120 字时，作者原文后面补题材、场景数和平台说明，够长就原样输出。阈值：完整标题（含 ` | 姆伊游戏书`）字符数 ≥25 且显示宽度 ≤65（中文和全角算 2），描述 ≥120 字符。静态页直接改我们自己的文案。标题页 `backgroundStory` 的 Markdown `#` 降成 h2，避免和书名抢唯一的 h1，不改作品正文。**以后不要为「某一本书标题或简介太短」再开 issue**，要改的是这套模板和静态文案；单部 UGC 的字数不进待办。
- 游戏卡片（`components/home/GameCard.tsx`）原本只渲染前 3 个标签的可点击 chip，标签数超过 3 的游戏会让第 4 个及以后的标签永远没有任何入站链接（对应 Ahrefs 的 orphan tag page）；已去掉这个截断，改为渲染全部标签。
- **Ahrefs 超大图 + 孤儿页（2026-09-14）**：8 张封面以 `width=3840` 被抓、单张 1–3.5MB。主因是 `GameCard` 用 `fill` 没写 `sizes`，浏览器按默认 `100vw` 取 srcSet 最大档（Next 默认 `deviceSizes` 最大 3840），~400px 的卡片请求 4K 全图。修复三件套：① `GameCard` 补 `sizes="(max-width:640px)100vw,(max-width:1024px)50vw,400px"`；② `image-loader.ts` 的 `normalizeWidth` 上限 1920（`MAX_IMAGE_WIDTH`）、`normalizeQuality` 缺省 75（`DEFAULT_IMAGE_QUALITY`，原来 undefined 时不拼 quality 参数）；③ `next.config.ts` 收窄 `deviceSizes` 到 1920 封顶，漏写 `sizes` 也不再出现 3840。**新加 `fill` 图必须写 `sizes`**，按实际渲染宽度写。`/open` 在 sitemap 但全站零内链被判 orphan：页脚加 `footer.open` 链接（`prefetch={false}`，遵守 #20 低意向链接约定）+ 首页 `HighlightsSection` 的 `openDev` 卡片 + 关于页 CTA 各加一条 `/open` 内链，中英 i18n 同步。
- **构建期 bake 空目录（2026-09-14，同轮 Ahrefs 修复线上验证时发现）**：部署后 `/`、`/games`、`/sitemap.xml` 显示空目录，sitemap 只有静态条目，但 `/api/games`、`/games/p/2`、`/play/*` 数据正常。根因：`opennextjs-cloudflare build` 先跑标准 `next build`，在纯 Node 里预渲染 ISR 页，此时无请求上下文、`getCloudflareContext()` 必抛错 → `lib/games` 的 catch 吃掉返回 `[]` → 空结果随 `deploy` 的 `populateCache` 原样上传 R2（它只搬运构建产物，不会用线上 bindings 重渲染）。中招三条件：ISR 预渲染 + 静默空值兜底 + 缓存跨部署保留；`generateStaticParams=[]` 的路由（play、`p/2`）和 dynamic API 构建期不执行，所以没事。修复：`lib/games` 无 D1 binding 时回退抓线上公开 `/api/games`（dynamic、直读生产 D1，无循环依赖；`getAllTags`/`getFeaturedGames`/`count` 从同一快照内存推导；抓不到仍返回空，不 fail loud）；`GET /api/games` 补 `limit/offset` 分页（默认全量，保持兼容）。minigames 无公开 API，sitemap 相关条目继续靠重验证自愈。教训：fail silent 是最贵的失败模式——当初 catch 里抛错的话构建直接挂掉，反而上不了线。
- **minigames 公开面下线（2026-09-14）**：可玩性差，不再公开。删 `app/minigames/` 全目录（列表/分页/详情）、`MiniGameCard`、`StandaloneMiniGamePlayer`（仅详情页用）、`lib/minigames.ts`（已无调用方）；sitemap 去静态 `/minigames` 与动态条目；Header 导航、middleware matcher、`catalog-path`、`public-cache` 联动清理。保留：DB 表与 `/api/cms|agent/minigames`（创作链路）、游戏内 `MiniGamePlayer`（走 API 取码，不受影响）、i18n 里 `minigames`/`header.minigames` 死 key（无运行时影响）。旧 `/minigames/*` URL 直接 404，随重爬从索引脱落。
- **noindex-in-sitemap（2026-09-14）**：16 个 `/play/*` 在 sitemap 里，打开却是"游戏未找到"+noindex，还返回 200。双根因：① sitemap 入口条件只是 `published=1`，播放页却要求有正文+解析成功，内容缺失的 spam/下架行落在裂缝里；② 缺失分支 return 200 div 从不 `notFound()`，标准软 404。修复：目录/置顶/tag/推荐/计数查询统一加 `GameContent 非空 EXISTS`（count 与列表同过滤，分页不断）；`getGameBySlug` 三态——真缺失 null→404、D1 故障 throw→500（不进 ISR 缓存）、构建期抓线上 `/api/games/[slug]`（经 `toPlayableGame` 过滤，不泄露 prompt）；`PlayPage` 缺失改 `notFound()`；`getGamesByTag`/`getRelatedGames` 构建回退从快照推导。旧死链进 404 分组属正常脱落。
- **构建失败教训（2026-09-14，承接上条）**：三态里的"查询抛错即 throw"把构建干挂了——我假设构建期 `getCloudflareContext()` 一定抛错，错。CI 日志证明构建期有两种形态：纯 Node 无上下文（抛错，走线上回退，正常）+ 连上一个**空表 D1**（`no such table`，查询期才爆）。后者撞上 throw，直接 `Export encountered an error … exiting the build`。修复：`NEXT_PHASE=phase-production-build` 时查询失败也走线上回退（再抓不到才 null，保证构建通过）；运行时保持 throw 走 500。结论：任何"运行时抛错"的改动，必须先回答"构建期这行代码跑在哪种形态下"。
- **标题页模版 + 图片链路收敛（2026-09-26）**：新增 `title_layout: classic | fullscreen`（DSL frontmatter → parser 四件套 → 编辑器选项 → `TitleScreen` 分支），缺省 classic 零迁移；fullscreen 只管标题态，游玩态 classic 播放器自带白卡（`GamePlayer` 用 `contents` 包装零侵入，禁止嵌套定义组件，会反复 remount）。沉浸标题页补齐作者行/面包屑/评论/推荐（评论放页面正常流，进游戏被 fixed 层盖住 + 锁滚动，天然不可达）。图片三件事：① CF 压缩本来就是通的（实测 2.78MB PNG → 180KB AVIF，`cf-resized: ok`），慢的主因是沉浸零预加载 + 预加载预了原图 URL（与显示的变换 URL 缓存 key 不同，白预）——`usePreload` 改预 `width=1280` 变换 URL 并接入沉浸模式，另收 `redirect` 指向；② 切场景旧图滞留是 `ImmersiveBackground` 的 prevUrl crossfade 写死的，改黑屏 + 新图 onLoad 后淡入；③ `deviceSizes` 收敛到 3 档 `[768, 1280, 1920]`（`imageSizes: []` 合法，全站 `next/image` 都有 `sizes`），opennext howto 的 custom loader 路径保持不动，不迁 `IMAGES` binding（变换已验证 + 避免 Images 产品计费）。页脚 9 链接挤单行的修法：容器 `flex-wrap` + 链接 `whitespace-nowrap`。
- **页脚改多列 + 沉浸页 extras 折叠（2026-09-26，承接上条）**：单行换行只是止血，链接一多还是乱，照 dyqr.me 改成品牌列 + 读故事/创作/支持三分组 + 底部版权栏（`Footer.tsx`，新增 `footer.tagline/groups` 中英 key）。另修上条埋的坑：沉浸分支的评论/推荐放在页面正常流里，进游戏后 `fixed inset-0` 全屏层没有 z-index，定位元素（评论 widget、推荐卡片）按 DOM 顺序盖到游戏画面上。修法不是加 z-index，而是进游戏直接折叠：标题态附加块统一挂 `play-extras` 类，`globals.css` 里 `html[data-immersive="true"] .play-extras { display: none }`——开关与 header/footer 共用同一个 `data-immersive` 判据，评论的 IntersectionObserver 在 display:none 下不会触发，外部脚本也不加载。教训：fixed overlay 无 z-index 时，后续兄弟里的定位元素一定会浮上来；"进游戏隐藏"这类需求优先用已有的模式开关做 CSS 折叠，别指望覆盖顺序。
- **Cloudflare Image Resizing 跨域与自有 CDN 缩放加速（2026-09-29）**：`image-loader.ts` 之前对所有图片无条件套 `/cdn-cgi/image/...` 缩放前缀。Cloudflare Image Resizing 默认仅能缩放同 Zone 资源（`muistory.com` 及其子域），对跨 Zone 外域直接报 `HTTP 403 Forbidden` (`cf-not-resized`)。经探测，`i.muicv.com` 自身同样接入了 Cloudflare 且已开启 Image Resizing。修复升级为两层：① `image-loader.ts` 配置 `SELF_RESIZING_HOSTS`，对 `i.muicv.com` 资源直接拼装 `https://i.muicv.com/cdn-cgi/image/...` 由该 CDN 自身的边缘节点处理 WebP/AVIF 转换与尺寸缩放（实测封面图由 542KB 骤降至 19.9KB，降幅 96.3%），避免跨 Zone 403 的同时最大化提升性能；② 导出 `buildOptimizedImageUrl` 并接入博客详情页的 `ReactMarkdown`，为正文 Markdown 图片提供 1280 宽缩放与 `loading="lazy"` 懒加载，正文 6 张大配图由 4MB 降至约 600KB 且按需加载。
- **标签目录 0 剧本与数据源统一（2026-11-10，issue #30）**：线上 `/tags/哈利波特`、`/tags/穿越` 在 `sitemap.xml` 和作品页均可见，但标签页显示「共 0 个剧本」。根因：`GameTags` 表自 `22b401f` 建表起从未接入任何写路径（CMS/Editor/Admin/Agent/MCP 保存均只写 `Games.tags` JSON 列），而 `getGamesByTag`/`getRelatedGames` 优先 `INNER JOIN GameTags` 且仅在 SQL 抛错（无表）时才降级 `Games.tags`；生产库表存在但缺行，导致合法返回 0 结果且不触发降级。修复：① 移除对未维护表 `GameTags` 的查询，`getAllTags`、`getGamesByTag`、`getRelatedGames` 统一以 `Games.tags` 为唯一事实来源并共用 `normalizeTagList`（trim、去空、单作品去重）与 `filterGamesByTag`/`rankRelatedGames`；② `generateTagMetadata` 通过 `React.cache` 复用查询，对真实 0 结果标签页或越界分页输出 `robots: { index: false, follow: true }`，有公开作品的有效目录保持正常索引。

### 播放页视图状态放进 URL hash（2026-07-28）

- 起因三连：immersive 作品的标题页滚不动、开始游戏后再也回不到标题页、游戏内面板状态无法通过 URL 表达。三件事同一个根子：**`isGameStarted` 一个布尔值同时承担了「有没有存档」和「该显示哪一屏」两种语义**，而 UI 状态完全不进 URL。
- 滚动 bug 的具体成因：`GamePlayerImmersive` 在函数体第一行无条件调 `useImmersiveMode()`，早于 `if (!isGameStarted) return <TitleScreen/>` 的提前 return，于是标题页阶段 `<html data-immersive="true">` 就已经生效，`globals.css` 的 `body { overflow: hidden }` 把整页锁死。**hook 里带副作用又跑在提前 return 之前，是这类 bug 的通用形态**——副作用的开关条件必须和渲染分支用同一个判据。
- 现在的语义：`isGameStarted` 只表示「有没有进行中的存档」（两个播放器解构时直接改名 `hasSave` 提醒自己），显示哪一屏由 hash 决定。`use-game-player.ts` 行为一行没改，55 零影响。
- **hash 词表**（`components/game-player/hooks/useGameHashRoute.ts`）：无 hash = intro（唯一 canonical 落点），`#play` = 游戏中，其余注册过的 token = 叠在视图上的面板（当前 `#settings`/`#comments`）。认不出来的 hash 一律当 intro，不猜。
- **导航规则**：视图 = 页面语义，切换用 push；面板 = 模态语义，打开 push、**关闭走 `history.back()`**，这样 X 按钮和 Android 返回键完全等价（绝不 push 一条"已关闭"记录，否则返回键会把面板重新打开）。面板互切用 replace，栈里最多一条面板记录。冷启动直接落在面板 hash 上时没有可退的历史，改用 `replaceState`（`didPushPanelRef` 守卫，防止 back 把用户弹出站外）。
- **加新面板的 checklist**：① `GamePanel` union 加成员 ② `PANEL_BASE` 加一行声明冷启动 base 视图 ③ 组件里按 `route.panel` 渲染 ④ 确认页面上没有同名 DOM id（`Comment.tsx` 有 `id="comment"`，和 `#comments` 只差一个字母）。
- **为什么是 hash 不是 query**：`useSearchParams()` 会让路由进入 CSR bailout，Next 要求外面套 `<Suspense>`，而全仓库一个都没有——用 query 会把刚修好 SSR 首屏的页面重新推回空壳。hash 完全不进服务端：canonical / sitemap / JSON-LD / OpenNext 边缘缓存键全不受影响，也不会缓存分裂。
- **代价与硬约束**：服务端永远拿不到 fragment，所以 **hook 首帧必须硬编码 intro，绝不能在 render 里读 `location`**，否则水合 mismatch。连带结果是带 `#play` 刷新必闪一帧标题页——这比改之前好（原先是所有有存档用户都闪），是保住 SSR h1 的必要代价。写 URL 一律用 `history.pushState/replaceState`，不给 `location.hash` 赋值（赋值会触发浏览器锚点滚动，且去不掉裸 `#`）。
- **埋点口径变了**：原先有存档用户一打开页面就自动进游戏、立刻 `trackScene`；现在必须点「继续冒险」才上报。`/admin/stats` 的场景访问数会掉一截，是口径变化不是故障；好处是「打开 → 开始」的转化率第一次有意义。
- 顺带：三处 `shareUrl` 从 `location.href` 改成 `origin + pathname`，否则分享出去的链接会带上 `#settings`，别人一打开就是菜单展开态。classic 播放器 header 上的「退出」（清档）改成「返回标题」（保留存档），销毁进度的入口收敛为标题页的「重新开始」和结局页的「再玩一次」，两者都带确认。

### 匿名 /my 访问与导航反馈（2026-11-30，issue #31）

- 现象：Clarity 回放里「开始创作」「AI 技能」点击后数秒无响应、用户连点 2–3 次，被判死点击。原始推断「水合前点击被 React 吞掉」经复核**不成立**：公开 CTA 全是 App Router `Link`，SSR 输出带 href 的 `<a>`，水合前也会原生跳转；全站没有遮挡层或 `pointer-events` 拦截。「水合被吞」只在 JS-only 按钮（pricing、play 标题页）上成立。
- 真实机制：匿名点「开始创作」→ `/my/dashboard`（force-dynamic、不进 Workers HTML 缓存）→ `(my)/my/layout.tsx` 的客户端 `useSession` 守卫先渲染「加载中...」→ 请求 session → 客户端 `router.push('/sign-in?redirect=…')`；慢网络下 2–3 个 RTT 且页面无任何变化。`/skills` 等页脚/导航链接 `prefetch={false}` 且全站没有 `loading.tsx`，RSC 响应回来前旧页面完全静止。
- 修法：① `/my/*` 无 session cookie 时由 `src/lib/my-auth-guard.ts` + `middleware.ts` 在边缘直接 307 到登录页（带 redirect 回跳）。cookie 只做**存在性**判断，真正的鉴权仍归 API 与 `(my)/my/layout.tsx`，名称失配只退回原客户端跳转（fail-open）；② `components/navigation-progress.tsx` 全局监听站内链接点击，顶部 2px 进度条直到 pathname 变化，兜底 10s 超时；③ CTA 加 `active:` 态，水合前后都有按压反馈。
- 教训：**客户端 auth 门禁会把静态落地页的主 CTA 变成多 RTT 的「假死」**。凡是「公开页面 → 需要登录的页面」的跳转，优先在 middleware/服务端判断并 307，不要依赖客户端 `useEffect` + router。静态展示控件（进度条/属性条）按约定保持只读，Clarity 对它们的 dead click 属误判，不要为指标给它加交互。

### 移动端编辑器布局与死点击（2026-11-30，issue #38）

- 现象：Clarity 在 `/my/edit/[id]` 记录 77 点击 / 9 死点击（12%），另有「9 分钟 0 点击」会话（后判定为挂后台）。
- 根因不是水合：编辑器根本没有移动端布局——左侧栏固定 288px + AI 面板固定 320px，二者默认打开，390px 手机上编辑区被压到 0 宽；ChatPanel 没有关闭按钮（`onClose` 从未使用）；`StoryImporter`（新建作品后自动打开）遮罩点击不关闭；工具栏图标按钮只有 26–30px；流程图容器高度为 0（`.game-editor` 只在 story tab 是 flex column，flowchart 的 `flex-1` 拿不到高度，桌面端同样只剩 ~52px）。
- 修法：① `useIsMobile`（CSS 断点 768px，`useSyncExternalStore`），小屏初始化强制两个面板关闭且**不写回 localStorage**，面板改为覆盖式抽屉 + `md:hidden` 关闭按钮 + 全屏遮罩；桌面端布局不变。② `.editor-sidebar` 的 static/height 覆盖规则收进 `@media (min-width: 768px)`，否则会盖掉抽屉的 `fixed`。③ story 与 flowchart 共用「固定列高 + flex column + footer 隐藏」规则，flowchart 画布恢复满高。④ 工具栏/DSL 工具条/对话框关闭按钮移动端 ≥40px，并补 `aria-label`（移动端隐藏文字后 tab 会失去可访问名称）。⑤ `StoryImporter` 支持点遮罩关闭。
- 加载反馈：`editor-skeleton.tsx` 零依赖骨架，`VisualEditor` 的鉴权/数据加载态与服务端 `loading.tsx` 共用；过期 cookie 也先渲染骨架再跳登录页，不再返回空白 `null`。客户端跳转补上 `window.location.search`。
- 首屏包体积：`/my/edit/[id]` 原先 13 个 chunk ≈2.65MB（单 chunk 2.13MB，含 `@uiw/react-md-editor`）。把 `EditorSettingsTab`（MDEditor 唯一使用方）、`StoryImporter`、`ChatPanel` 改为 `next/dynamic(ssr:false)` 后，路由初始 chunk 降到 16 个 ≈1.69MB，最大块 1.04MB；MDEditor（921KB）与聊天/导入器只在需要时加载。TipTap 与 React Flow 仍在首屏（story/flowchart 都是常用视图），视图级拆分需要把 nodes/edges 迁进 store，列入 TODO。
- 测量：`pnpm --filter @mui-gamebook/app run build` 后用 `.next/server/app/my/edit/[id]/page_client-reference-manifest.js` 汇总 chunk 大小；移动端用浏览器 390×844 实测（编辑区满宽、抽屉 320px、按钮 40×40、流程图画布 390×716）。
- footer 底部行在 390px 下会横向溢出（First Look 文案 + 220px badge + 语言按钮），补 `flex-wrap` 后归零；编辑器 settings tab 曾因此出现横向滚动。
- 验收（2026-12-14）：线上匿名 307 TTFB 1.1–1.2s、无效 cookie 200 + SSR 骨架；12-13 #32 的编辑器 CSS 拆离保留了全部规则。Clarity 14 天（146 会话）**零 `/my/edit` 访问**（heatmaps 全量页面清单无该页），既无编辑器死点击也无 0 点击超长会话——结构验收通过并关闭 #38，但死点击改善无法用真实样本验证，再现编辑器会话时按 `docs/clarity-inspection.md` 的判定模式复核。Web 编辑器近期无作者使用，推广创作前应先补创作漏斗埋点。

### 登录后跳转与默认落地页（2026-11-30，issue #35）

- **认证状态变化后用整页跳转，不要 `router.push` + `router.refresh`**。better-auth 登录成功后把 session 信号 `setTimeout(…, 10)` 延迟投递，共享 session atom 在那一瞬间仍是匿名态；同 tick 再调 `refresh()` 刷新的是推送前的路由。两者叠加会让 `(my)/my/layout` 的客户端守卫拿着旧 atom 把人推回登录页。`sign-in/page.tsx` 现在统一走 `redirectAfterSignIn()`（`lib/sign-in-redirect.ts`，内部 `window.location.replace`）：新文档才会重新拉 session，且登录页不留在历史里。
- `/sign-in` 没有 `redirect` 参数时默认落到 `/my/dashboard`（`DEFAULT_SIGN_IN_REDIRECT`）。Header「登录」和 Pricing 免费档都是裸 `/sign-in`，回退首页会让「登录完发现什么都没发生」；回跳参数只接受站内相对路径，且必须拒绝含 `\` 的值（`/\evil.com` 会被浏览器归一化成 `//evil.com`）。
- 排查这类问题时先分清两件事：**回跳参数丢没丢**（确定性，看登录入口的 href）和**session 读没读到**（竞态，看 atom 与 cookie）。#31 的中间件只在「完全没有 cookie」时 307，cookie 存在但 session 拉取失败仍是客户端守卫的职责。

### UI 框架演进

**Radix UI 引入**
- 时机：编辑器功能复杂化后，需要更可靠的无障碍组件
- 使用 Radix Themes 作为基础 UI 库
- 图标最初统一使用 lucide-react，2026-06-28 起改为统一使用 @phosphor-icons/react（packages/app 已全量迁移，全仓库不再有 lucide-react 依赖）

**Radix Themes 移除（2026-07-17，issue #5）**
- 全站实际只用到 Theme/Button/IconButton/DropdownMenu 四种组件，却为此全量加载 812KB（未压缩）styles.css，是 PSI「unused CSS 71KiB」与首页渲染阻塞的主因
- 决策：彻底移除 @radix-ui/themes，按钮统一走 `src/components/Button.tsx`（solid/soft/ghost × 六色 × sm/md/lg，含 iconOnly）；下拉/弹窗/手风琴继续用 @radix-ui/react-* primitives + Tailwind
- 移除后线上 Lighthouse：桌面 56→95、移动 73→96、unused CSS 归零。**不要再引入组件级 CSS 框架**，新按钮场景优先复用共享 Button
- 附带约定：@phosphor-icons/react 已列入 next.config 的 `experimental.optimizePackageImports`（不在 Next 默认清单内）

**爬虫默认语言 = 中文（2026-07-17，issue #5；2026-08-15 issue #15 再收紧）**
- next-intl 的 locale 解析原本在「无 cookie 且无 Accept-Language」时 fallback 英文，导致 Bingbot 抓到英文正文、与中文 meta/关键词不一致
- issue #5 先改成该场景回落 `defaultLocale`（zh）
- issue #15：`request.ts` 不再读 cookie / Accept-Language，服务端始终中文。根布局读 `cookies()` 会把整站钉成 `private, no-cache`，公开目录无法 ISR。语言切换改纯客户端（写 cookie + 换 messages，不再 `router.refresh()`）。英文用户公开页会先闪一帧中文 chrome。

**三语（zh / en / ja）URL 前缀多语言架构与 Games.language（2026-12）**
- 公开页升级为 `next-intl` v4 URL 前缀路由：`zh` 无前缀 `/`（`/zh/*` 307 回 `/*`），新增 `/en/...` 与 `/ja/...`，彻底告别「服务端中文 + 客户端局部替换」和首屏闪烁。
- **保留边缘缓存的关键配置**：`i18n/routing.ts` 显式设置 `localePrefix: 'as-needed'`、`localeDetection: false`、`localeCookie: false`、`alternateLinks: false`（`next-intl` v4 仅关 `localeDetection` 仍会下发 `Set-Cookie: NEXT_LOCALE=...`，必须同时设 `localeCookie: false` 才不会击穿 `workers-cache.ts` 的边缘 HTML 缓存）。`NEXT_LOCALE` 仅由页脚切换语言时在客户端写入，供 `(studio)/layout.tsx` 读取；URL 是公开页唯一语言事实来源。
- **多根布局隔离**：拆为 `app/[locale]/layout.tsx`（公开页与 `/sign-in`，`setRequestLocale` 静态/ISR，`<html lang="zh-CN|en|ja">`）和 `app/(studio)/layout.tsx`（`/my/*`、`/admin/*`、`/preview/*`，保持 `force-dynamic` 与无前缀 URL，从 `NEXT_LOCALE` cookie 读取壳语言）。公共 HTML 壳抽在 `components/AppShell.tsx`。
- **链接约定**：公开页站内链接用 `@/i18n/navigation` 的 `Link`；指向 `/my/*`、`/admin/*`、`/preview/*` 的链接必须继续用 `next/link`，以免误拼语言前缀。
- **客户端包体保护**：`client-messages.ts` 维持原有 6 个轻量 namespace（`< 25%` 体积约束，三语均通过单测）；`PricingClient` 文案由服务端 `pricing/page.tsx` 通过 props 下发。
- **作品语言 `Games.language`**：新增 `0019_game_language.sql`（`language TEXT NOT NULL DEFAULT 'zh'` + `games_language_idx`），打通 `@roudanio/parser` 四件套、编辑器 `EditorSettingsTab`（`NativeSelect`）、CMS/Admin/Agent/MCP 全部写入路径。公开目录默认按当前语言稳定置前排序（`CASE WHEN language = ? THEN 0 ELSE 1 END, updated_at DESC`），`/games` 顶部提供独立 ISR 筛选路径 `/games/l/[lang]`（及 `/p/[page]`），跨语言作品在卡片和播放页展示轻提示。
- **上线顺序**：生产发布前**必须先执行** `pnpm --filter @mui-gamebook/app run db:migrate:remote` 应用 `0019_game_language.sql`，再部署新 Worker 代码。
- **博客 CMS locale 映射与动态 hreflang（issue #43）**：`zh → 'zh-CN'`、`en → 'en'`、`ja → 'ja'`。与全站壳路由及 `/play/[slug]`（跨语言均 200 并展示语言提示）不同，博客文章按 `(site, slug, locale)` 独立发布在 Payload CMS，未发布语言路由返回 404；因此 `/[locale]/blog/[slug]` 与 `sitemap.ts` 必须通过 CMS 实际已发布语言集合（`getPostAvailableLocales` + `buildLocaleAlternates(..., availableLocales)`）动态生成 `hreflang`、`x-default`（按 `zh → en → 首个可用语言` 回退）与 `openGraph.alternateLocale`，过滤本站未路由的 CMS 语言，严禁硬编码全量三语导致 hreflang 指向 404。
- **日文字体栈**：`globals.css` 对 `html:lang(ja)` 指定日文优先系统无衬线字体，避免汉字落到中文字体。

**多站点 ISR / 缓存（2026-08-15，issue #15；2026-09-05 issue #20 关闭 cache interception）**
- 配方：`createRevalidatingOpenNextConfig()` = R2 incremental cache + `withRegionalCache({ mode: 'long-lived' })`，`enableCacheInterception: false`。主站 / 55 共用，headless 部署跟主站同一份 `open-next.config.ts`。
- #20 背景：Next 16.3 + OpenNext 出现可见 `<Link>` 目标循环发 `_rsc` 预取、两天烧掉 ~10M Worker 请求的线上事故（freeaiapi），只关 `optimisticRouting` 拦不住，关掉 cache interception 才停。上游：opennextjs-cloudflare#1348、opennextjs-aws#1212。本仓库当时在 Next `~16.2.9`，趁升级 16.3.4 前先关，避免多站复现。
- 页脚 / 次级导航 / 低意向链接统一 `prefetch={false}`（Footer、Pagination、AdminNav/MyNav、tag 链接、分类过滤、翻页、回退链接等），主导航和正文卡片保持默认预取。
- 55 会从主站 API 拉剧本，不是纯 SSG，不上 Static Assets incremental cache。
- 公开目录 / 博客 / sitemap / 播放页 `revalidate = 3600`；发布、下架、删除走 `revalidatePublicCatalog()`（`revalidatePath`，不另建 tag cache）。
- 列表分页不能用 `?page=`：await searchParams 会把整页钉成 `private, no-cache`。已改成 `/games/p/2`、`/blog/c/update` 这类路径，旧 query 由 middleware 308 过去。详情页补 `generateStaticParams`（失败则空数组 + `dynamicParams`）才能按需 ISR。
- `/admin` `/sign-in` `/my` 必须 `force-dynamic`。去掉根布局 cookies 后它们会变成一年静态壳。
- 播放页不再给作者预览未发布作品（会读 session，页面无法缓存）。作者/管理员预览走 `/preview/[slug]`。
- `/_next/static/*` 一年 immutable：主站原有 `public/_headers`，55 补齐。
- `packages/cms`（Payload）未上线，已移除，博客迁移至统一的 MuiCV CMS。

**公开页 HTML private,no-store → ISR + Workers Cache（2026-09-29，issue #22）**
- 现象：`/`、`/games`、`/play/*`、`/tags/*` 发 `private, no-store`；`/how-to-play`、`/blog`、`/games/p/2` 已是 s-maxage。
- 根因三件套：① `games-live-fallback` 用 `cache: 'no-store'`，构建/回退路径会把整页钉成动态；② `/play`、`/tags` 的 `generateStaticParams` 调 D1（对比 `/games/p` 空数组则 ISR 正常）；③ 按需 ISR 缺 `withStoredRevalidate`，长尾常 STALE/`s-maxage=2`。
- 修复：回退改 `next: { revalidate: 3600 }`；play/tags `generateStaticParams=[]`；首页 HEADLESS 改读 `process.env`；`createRevalidatingOpenNextConfig` 包 `withStoredRevalidate`（查 tag 用真实 lastModified）；自定义 `worker.ts` + `cache.enabled` 做 Workers Cache 边缘 HTML，发布时 `revalidatePublicCatalog` 延迟 purge。
- 验证：`curl -sI https://muistory.com/` 应见 `x-nextjs-cache` + `s-maxage`（或边缘 `cf-cache-status: HIT` / `x-edge-cache: cache`）；`/sign-in`、`/admin` 仍 private。

**ISR 必须配 queue，否则缓存过期即整站 500（2026-09-02，issue #18）**
- 现象：8-15 上线 ISR 配方后，所有走 ISR 的路由在缓存条目过期需要后台重验证时返回**纯文本** `Internal Server Error`（Workers 运行时对未捕获异常的默认响应），静态页正常。Ahrefs 记 87/95 个 5XX，Health Score 33。
- 根因：OpenNext 的 `revalidate` 是 time-based 时**必须配置 queue**（官方 caching 文档明说）。未配置时落到 dummy queue，`send()` 直接 `throw FatalError("Dummy queue is not implemented")`，从 cacheInterceptor / Next server 的 ISR 重验证路径逃出 Next 错误边界，error.tsx 兜不住。
- 修复：`createRevalidatingOpenNextConfig()` 加 `queue: memoryQueue`（`@opennextjs/cloudflare/overrides/queue/memory-queue`）。它只依赖项目已有的 `WORKER_SELF_REFERENCE` service binding（向自身发 HEAD 触发重验证），内部自带容错与 isolate 级去重，零新增基础设施。
- 按需失效：同轮启用 D1 tag cache（`tagCache: d1NextTagCache`，binding `NEXT_TAG_CACHE_D1` 复用各自主库），`revalidatePath` 真正生效；`revalidations` 表由 deploy 时的 populateCache 自动创建，无需手写 migration。配置函数参数化（`{ tagCache?: boolean }`）：无 D1 的 55 读者站不开启，否则它们部署时 populateCache 会因缺绑定抛错；binding 缺失时运行时也会自动禁用（安全 no-op）。
- 升级路径：流量上来后可换 `do-queue`（持久 + 重试 + 跨请求去重），需给每个 wrangler 配置加 `NEXT_CACHE_DO_QUEUE` durable object binding 和 `new_sqlite_classes` migration。
- 遗留：regional cache（Cache API）在按需失效后最长 1 小时仍返回旧条目；要彻底即时需配 cache purge（`CACHE_PURGE_API_TOKEN` + `CACHE_PURGE_ZONE_ID` secrets），涉及账号级操作，另行安排。
- 排查工具：`npx wrangler tail mui-gamebook` 抓实时异常栈（5 分钟定位根因）；`pnpm run audit-sitemap` 全量审计 sitemap URL 状态码（5XX 时退出码 1）。
- 教训：① OpenNext 启用 ISR 要对照官方 caching 文档检查 queue / tag cache 前置条件，不能只配 incremental cache；② 「纯文本 500」= 异常在 Next 错误边界之外，先 `wrangler tail` 再读代码，别靠静态分析猜。

## 异步操作系统

视频生成等耗时较长的操作使用异步处理模式：

1. **发起请求**：用户发起视频生成请求，系统返回一个占位符 URL（格式：`pending://123`）
2. **操作记录**：在 `PendingOperations` 表中存储操作信息，包括 Google API 的 operation name
3. **前端轮询**：Inspector 组件每 10 秒检查一次占位符状态
4. **完成处理**：当检测到操作完成时，下载视频并上传到 R2，更新数据库，替换占位符为最终 URL

相关文件：
- `/packages/app/migrations/0004_pending_operations.sql` - 数据库迁移
- `/packages/app/src/lib/pending-operations.ts` - 操作管理服务
- `/packages/app/src/app/api/cms/assets/generate-async/route.ts` - 异步生成 API
- `/packages/app/src/app/api/cms/operations/route.ts` - 状态查询 API
- `/packages/app/src/hooks/useAsyncOperation.ts` - 前端轮询 Hook

## 数据隔离

游戏发布后，玩家看到的数据会经过过滤处理（`toPlayableGame` 函数），以下信息不会暴露给玩家：

- 角色的 AI 相关设置（`description`、`image_prompt`）
- 场景中 AI 生成资源的提示词（`prompt`）
- AI 风格配置（`ai.style`）
- 小游戏的生成 prompt 和变量描述

玩家可见的信息：
- 基本元数据（标题、描述、封面、标签）
- 场景内容和选项
- 角色名称和已生成的头像 URL
- 已生成的媒体资源 URL
- 小游戏的 URL 和变量名列表（不含描述）

## 小游戏系统

平台支持在场景中嵌入 AI 生成的小游戏：

1. **生成流程**：作者输入 prompt 描述小游戏规则，AI 生成 JavaScript 代码
2. **存储方式**：生成的代码存储在 `MiniGames` 表中，通过 API 提供
3. **变量交互**：小游戏可以读取和修改指定的游戏变量
4. **场景跳转**：通过选项的条件判断实现根据小游戏结果跳转

相关文件：
- `/packages/app/migrations/0005_mini_games.sql` - 数据库迁移
- `/packages/app/src/app/api/cms/minigames/` - 小游戏 API
- `/packages/app/src/components/game-player/MiniGamePlayer.tsx` - 小游戏播放器
- `/packages/core/lib/ai.ts` - `generateMiniGame` 函数
- `/packages/parser/tests/minigame.test.ts` - DSL 解析测试

### 小游戏 API 规范

```typescript
interface MiniGameAPI {
  init(container: HTMLElement, variables: Record<string, number | string | boolean>): void;
  onComplete(callback: (variables: Record<string, number | string | boolean>) => void): void;
  destroy(): void;
}
```

### 支持的小游戏类型

- 点击类：点击目标、打地鼠
- 记忆类：翻牌配对、记忆序列
- 反应类：快速反应测试
- 收集类：限时收集物品

### `minigame.variables` 的 YAML 形态归一化

DSL 作者（尤其 AI 生成）会把 `变量名: 说明` 的映射误写成列表形式（`- 变量名: 说明`），
两种写法在 `yaml.load` 后分别产出 `Record<string, string>` 和 `Array<Record<string, string>>`，
后者会让下游 `Object.keys()` 拿到数组下标而不是变量名（`toPlayableGame` → `MiniGamePlayer` 传给
小游戏的初始变量因此静默变空对象）。已在 `packages/parser/src/index.ts` 的
`normalizeMiniGameVariables` 统一收敛为 `Record<string, string>`——parser 是唯一数据入口，
下游（`utils.ts`、`MiniGamePlayer.tsx`、`validate-game-script.ts`）不需要也不应该再做防御性判断。

## API 数据格式规范

### CMS 公开 API

CMS 对外提供的 API 遵循以下格式：

| 端点 | 响应格式 |
|------|---------|
| `GET /api/games` | `Game[]` (直接数组) |
| `GET /api/games/:slug` | `Game` (单个对象) |
| `GET /api/games/:slug/play` | `PlayableGame` (单个对象) |

## AI 上下文自动合并

在编辑器中生成 AI 资源（图片、音频、视频）时，系统会自动将 `ai.style` 和 `ai.characters` 合并到用户 prompt 中：

1. **图片/视频生成**：自动添加 `ai.style.image` + 引用角色的 `image_prompt`
2. **音频生成**：自动添加 `ai.style.audio`

相关文件：
- `/packages/app/src/lib/ai-prompt-builder.ts` - prompt 组装工具
- `/packages/app/tests/lib/ai-prompt-builder.test.ts` - 单元测试

## TTS 语音生成

平台支持为场景文本和选项生成语音：

1. **场景语音**：在 Inspector 中点击"生成语音"按钮
2. **选项语音**：为每个选项单独生成语音

技术实现：
- Google TTS 使用 `gemini-2.5-flash-preview-tts` 模型
- OpenAI TTS 使用 `gpt-4o-mini-tts` 模型
- 音频存储在 R2，Google 输出 WAV，OpenAI 输出 MP3

### 文件扩展名自动修正

`generateAndUploadTTS` 和 `generateAndUploadImage` 函数会根据实际 mimeType 自动修正文件扩展名：

| 来源 mimeType | 输出扩展名 |
|--------------|-----------|
| `audio/pcm` → `audio/wav` | `.wav` |
| `audio/mpeg` | `.mp3` |
| `image/png` | `.png` |
| `image/jpeg` | `.jpg` |
| `image/webp` | `.webp` |

测试文件：`/packages/app/tests/lib/file-extension.test.ts`

### 统一音色配置

所有音色配置集中在 `@mui-gamebook/core/lib/voice-config.ts`：

```typescript
import { GOOGLE_VOICES, OPENAI_VOICES } from '@mui-gamebook/core/lib/voice-config';
```

- **Google**: 30 种音色（默认 `Aoede`）
- **OpenAI**: 13 种音色（默认 `marin`）
- **MiMo（小米）**: 9 种中文预置音色（默认 `mimo_default`，另有冰糖/茉莉/苏打/白桦等用于有声书确定性角色分配）

编辑器支持在 `CharacterForm.tsx` 中调用 `/api/cms/games/[id]/generate-voice-preview` 为角色生成语音试听。

相关文件：
- `/packages/core/lib/voice-config.ts` - 统一音色配置（App 包经 `/packages/app/src/lib/voice-config.ts` re-export）
- `/packages/app/src/lib/ai-service.ts` - `generateAndUploadTTS` 函数
- `/packages/app/src/app/api/cms/assets/generate-tts/route.ts` - TTS API

### 批量生成与编辑器音色是两套独立配置

- 命令行批量生成（`asset-generator` 的 `remote`/`local` 命令）通过环境变量 `DEFAULT_TTS_VOICE` 覆盖默认音色，仅支持 Google/Gemini 音色名（`Aoede` 温和女声-默认、`Kore` 活泼女声、`Puck` 活泼男声、`Leda` 温柔女声、`Charon` 沉稳男声）；未设置时用按 provider 的官方默认音色。
- 编辑器手动生成在每个角色表单里单独选 TTS provider（`mimo`/`google`/`openai`，默认 `mimo`）和音色，随角色数据保存，与 `DEFAULT_TTS_VOICE` 无关。

### 创作侧小贴士

- 创建游戏前先配好 `ai.style` 和 `ai.characters`，后续生成的所有素材会自动合并这些配置，保持风格一致（见上文「AI 上下文自动合并」）。
- 编辑器中输入 `@` 会弹出角色选择列表，插入后显示高亮的角色名称标签（类似聊天软件的 @ 提及，`CharacterMentionTextarea` 组件）。

## 管理员 API

提供管理员级别的 API，用于批量操作剧本：

| 端点 | 方法 | 功能 |
|-----|------|------|
| `/api/admin/games/[slug]` | GET | 获取剧本 Markdown 内容 |
| `/api/admin/games/[slug]` | PUT | 更新剧本内容 |

认证方式：`Authorization: Bearer ADMIN_PASSWORD`

相关文件：
- `/packages/app/src/app/api/admin/games/[slug]/route.ts`

## 批量生成工具

`packages/asset-generator` 提供批量生成脚本，用于为剧本批量生成 TTS 语音等资源：

**使用方式：**
```bash
cd packages/asset-generator
pnpm batch --config ./configs/your-config.json [--force]
```

**命令行选项：**
| 选项 | 说明 |
|-----|------|
| `--config` | 配置文件路径（必需） |
| `--force` | 强制重新生成所有素材（忽略已有 URL） |
| `--dry-run` | 只生成和上传，不更新数据库（测试用） |

**配置文件格式：**
```json
{
  "apiUrl": "https://cms.example.com",
  "adminSecret": "xxx",
  "gameSlug": "my-story",
  "tts": {
    "sceneText": true,
    "choices": true
  },
  "format": {
    "audio": "mp3"
  }
}
```

**功能特性：**
- **本地缓存**：生成的素材保存到 `cache/` 目录，避免重复生成
- **跳过已生成**：剧本中已有 URL 的素材跳过
- **格式转换**：远端素材格式不符时自动下载、转换、重新上传
- 支持 WAV 转 MP3（需要系统安装 ffmpeg）
- `ai.style.tts`（语气/语速/情感）目前未被任何 TTS 调用实际读取，是个死配置，尚未修复

相关文件：
- `/packages/asset-generator/src/batch-generate.ts` - 批量生成入口
- `/packages/asset-generator/src/lib/cache.ts` - 本地缓存
- `/packages/asset-generator/src/lib/converter.ts` - 格式转换
- `/packages/asset-generator/configs/example.json` - 配置示例

### 有声书生成：`audiobook` / `audiobook-local`（2026-07）

批量给整本书生成**分角色语音**的有声书，按章节产出 mp3 + 逐句时间戳，动机是 MiMo
TTS 目前免费/促销价，先趁这个窗口批量把存量内容都配好音，同时满足"视觉小说配套有声书、
支持视听同步高亮"这个具体目标（参考 https://muistory.com/play/amulet 这类标题）。
跟上面的 `batch`/`remote`/`local` 命令是并列的独立命令，不是同一套东西：

```bash
pnpm generate audiobook-local demo/little_red_riding_hood.md --segments-only --verbose  # 先零成本预览分段
pnpm generate audiobook my-game-slug                                                     # 确认没问题后正式生成
```

**为什么是独立命令，而不是给 `remote`/`local` 加参数**：这两个命令从头到尾都是"只读"
的——不会调用 `updateGameContent`/写回本地文件。原因是分段/音频结果**不能**写回 DSL 的
节点结构：可视化编辑器（`gameToFlow`/`flowToGame`）会把一个场景的所有文本节点合并成一个
节点保存，如果往节点结构里塞这些数据，下次作者在编辑器里打开保存就会被这个合并逻辑悄悄
冲掉。所以分段/音色/音频全部作为独立于 DSL 的旁路产物，存成一个 manifest JSON
（`audiobook/<slug>/manifest.json`）。

**章节粒度 = 场景（scene），不是更大的分组**：数据模型里没有"章节"概念，只有分支图状的
"场景"。因为剧情会分支，跨多个场景的"章节"分组没有简洁解法（一个分支该算哪一章？），而
"场景"天然对应现有阅读界面"一屏一场景"的渲染方式，所以直接拿场景当章节：每个场景对应
一个完整的 mp3（`audiobook/<slug>/chapters/<sceneId>.mp3`），没有可朗读内容（纯图片、
或整场都是 `{{变量}}` 动态文本）的场景不出现在 manifest 里。

**怎么知道"这句话是谁说的"**：正文里旁白和角色对白只是普通 prose 混在一起（引号 +
"XX说"这类归属短语），没有任何结构化 speaker 字段，只能靠 LLM 阅读理解分段
（`lib/audiobook/segmentation.ts`），不是字符串匹配问题——尤其是角色互相假扮/冒充身份
说话的场景（比如反派冒充另一个角色），必须结合前情提要才能判断真正的说话人。
`manifest-generator.ts` 维护一个 800 字的滚动上下文缓冲区（跨场景累积，仅供参考）来
帮助这类判断，但这只是个启发式兜底，不是图正确性保证——`--segments-only --verbose`
人工抽查分段结果仍然是必要的一道检查。

**分段之后还要按句切分**：说话人分段的粒度是"整段话"，一个旁白段落可能有好几句话。
为了支持"视觉/听觉同步"（音频播放到某一句时前端能高亮对应文字），`sentence-split.ts`
在分段基础上再按中文句末标点做一次纯规则切分（不调用 LLM），每句话独立生成 TTS、
独立记录 cue 时间——这也意味着比只按说话人分段时多出好几倍的 TTS 调用量，是为了拿到
逐句 hook 主动付出的代价，不是 bug。

**章节音频的拼接与计时**：一个场景内所有句子的 wav 片段，按朗读顺序用 ffmpeg 的
concat filter 拼接成一个 wav（`audio-concat.ts` 的 `concatenateWavFiles`，用 filter
而非 concat demuxer 的 `-c copy`，容忍不同音色输出间可能存在的编码参数差异），再转
MP3（复用 `converter.ts` 的 `wavToMp3`）。每句话的精确起止时间来自 `getWavDurationMs`
直接解析各自 WAV 头算出的时长，累加得到 cue 的 `startMs`/`endMs`——没有用 ffprobe（一
章节几十句话没必要每句起一个子进程）。

**两级独立缓存，容易忘记的细节**：分段结果（文本 → `{speaker, text}[]`）按 `content`
的哈希单独缓存，跟逐句音频生成（`句子文本|音色` → wav 字节）的缓存是两回事——改分段
prompt 之后，**音频缓存不会自动失效**，因为它的 key 里根本不含 prompt 版本号。如果
以后改了分段逻辑想让所有书重新分段，只清分段缓存（`cache/<slug>/*-segments-*.json`）
就够了；如果连音色/文本内容也变了，两级缓存都要清（或者直接 `--force`）。**章节级的
拼接/转码/上传每次运行都无条件重做**（不额外维护"整章是否变化"的缓存）——这是本地 CPU
工作 + 一次上传，不是付费/限流资源，为了省这个而加一层缓存不划算。

**音色分配**：旁白固定用 `mimo_default`（或 `game.ai.characters.narrator.voice_name`
覆盖）；角色有显式 `voice_name` 就用，否则按角色 ID 哈希从冰糖/茉莉/苏打/白桦这 4 个
中文预置音色里确定性挑一个（不会用到英文音色，也不会真随机——同一个角色 ID 每次都落
到同一个音色，重跑不会串音色）。

**玩家选项（choice）也配音**：跟屏幕上实际显示的内容保持一致——选项按钮也是"当前屏幕"
的一部分，choice 节点的文本同样走按句切分+TTS，各自的 cue 带上 `nextSceneId`，方便
前端在这句读完后知道可以跳转到哪。choice 节点不做说话人分段（玩家选项文本不是角色台词），
直接当一句 narrator 处理。

**统一数据格式与视听同步 / 独立听书页（2026-12，issue #11）**：
- CLI（`asset-generator`）与编辑器在线生成（`generate-scene`）统一到 `@mui-gamebook/core/lib/audiobook/types.ts` 的 `AudiobookSceneData`（`schemaVersion: 3`，存储路径 `audiobook/<slug>/scenes/<sceneId>.json`），WAV 时长解析抽到纯 JS、零 Node 依赖的 `packages/core/lib/audiobook/wav-duration.ts` 供两侧共用。
- **整章单文件模式**（CLI 拼接 MP3）：场景对象带 `url`，cue 带 `nodeIndex`/`nodeType`/`nextSceneId`/`startMs`/`endMs`，CLI 在上传 `chapters/<sceneId>.mp3` 与 `manifest.json` 的同时同步写入 `scenes/<sceneId>.json`；
- **逐句多 clip 模式**（Workers 在线生成）：每条 cue 自带 `url`、`nodeIndex`/`nodeType`/`nextSceneId` 及可解析时的 `startMs`/`endMs`；
- 公开读接口 `GET /api/games/[slug]/audiobook/[sceneId]` 优先读 `scenes/<sceneId>.json`，缺失时回退读 `manifest.json` 并通过 `normalizeAudiobookScene` 兼容线上历史 `clips[]` 格式（如 `amulet`）；新增整书索引接口 `GET /api/games/[slug]/audiobook`。
- 经典播放器（`GamePlayer` + `SceneNodes`）与沉浸模式（`GamePlayerImmersive` + `ImmersiveMenu` + `ImmersiveTextBox`）共用升级后的 `useSceneAudiobook`：支持逐句高亮（`audiobook-highlight.tsx`，纯 React 节点切片高亮，支持跨行内 Markdown 标签与旧数据无 `nodeIndex` 顺序回退）、场景级重播（回第 0 句/0ms）、以及沉浸模式随语音推进自动翻段/揭示选项。
- 独立听书页 `/[locale]/play/[slug]/listen`（ISR 3600s + URL hash `#scene=<sceneId>`）：从 `startSceneId` BFS 排序可听章节，支持目录切换、文稿点击跳句、分支跳转、时间/句序号进度条、倍速、自动连播下一章与 MediaSession；标题页异步探测 `hasAudiobook` 后自动展示入口。

**已知边界（明确不做）**：
- `{{变量}}`/条件文本节点直接跳过、不预生成语音（动态文本没法预生成）
- 不做"一键跑全部游戏"的命令，逐本手动跑
- 章节级产物（拼接后的 mp3、manifest.json）不做增量缓存，每次运行都重新生成/上传

相关文件：
- `/packages/asset-generator/src/lib/audiobook/segmentation.ts` - LLM 说话人分段
- `/packages/core/lib/audiobook/sentence-split.ts` - 按句切分（规则，注意在 core 包不在 asset-generator）
- `/packages/asset-generator/src/lib/audiobook/voice-assignment.ts` - 确定性音色分配
- `/packages/asset-generator/src/lib/audiobook/audio-concat.ts` - WAV 时长解析 + ffmpeg 拼接
- `/packages/asset-generator/src/lib/audiobook/manifest-generator.ts` - 编排（分段→切句→TTS→拼接→转码→上传）
- `/packages/asset-generator/src/commands/audiobook.ts`、`audiobook-local.ts`

## MediaAssetItem 统一组件

将封面编辑器和素材编辑器合并为统一的 `MediaAssetItem` 组件（决策原因：两者逻辑高度重复——预览、生成、上传，统一后减少维护成本）：

**组件路径：** `/packages/app/src/components/editor/MediaAssetItem/`

**模块结构：**
| 文件 | 说明 |
|------|------|
| `index.tsx` | 主组件入口 |
| `types.ts` | 类型定义 |
| `TypeIcon.tsx` | 媒体类型图标 |
| `MediaPreview.tsx` | 媒体预览 |
| `MediaGenerator.tsx` | AI 生成表单 |

**使用方式：**

```tsx
// 封面模式（大尺寸，无删除按钮）
<MediaAssetItem
  asset={{ type: 'ai_image', url: coverImage, prompt: '' }}
  gameId={id}
  variant="featured"
  showDelete={false}
  onAssetChange={(field, value) => handleChange(field, value)}
/>

// 素材列表模式（紧凑，可删除）
<MediaAssetItem
  asset={asset}
  gameId={gameId}
  variant="compact"
  showDelete={true}
  onAssetChange={(field, value) => handleChange(field, value)}
  onAssetDelete={() => handleDelete()}
/>
```

**支持的资源类型：**
- 图片（`ai_image`、`static_image`）
- 音频（`ai_audio`、`static_audio`）
- 视频（`ai_video`、`static_video`）
- 小游戏（`minigame`）

相关文件：
- `/packages/app/src/components/editor/AssetEditor.tsx` - 素材列表管理
- `/packages/app/src/components/editor/EditorSettingsTab.tsx` - 使用封面模式

## AI Chatbot 编辑助手

编辑器内置 AI 对话助手，用户可通过自然语言修改剧本内容。

### 架构设计

1. **API 端点**：`/api/cms/games/[id]/chat`
   - 使用 Server-Sent Events (SSE) 流式响应
   - 支持 Function Calling 精确操作 DSL

2. **前端组件**：
   - `ChatPanel/index.tsx` - 聊天面板 UI
   - `ChatPanel/useChatbot.ts` - SSE 流解析和状态管理

3. **操作处理器**：`chatFunctionHandlers.ts`

### 支持的操作函数

| 类别 | 完整操作 | 细粒度操作（推荐） |
|------|----------|-------------------|
| 场景 | `updateScene`, `addScene`, `deleteScene`, `renameScene` | `updateSceneText`, `updateSceneImagePrompt` |
| 选项 | `addChoice`, `updateChoice`, `deleteChoice` | `updateChoiceText`, `updateChoiceTarget`, `updateChoiceCondition` |
| 变量 | `addVariable`, `updateVariable`, `deleteVariable` | — |
| 角色 | `addCharacter`, `updateCharacter`, `deleteCharacter` | — |

**细粒度操作优势**：只修改指定属性，避免 AI 幻觉导致的数据意外覆盖。

### 批量处理和排序

当 AI 返回多个 function calls 时，系统会按优先级排序执行：

1. **添加操作**（优先级 1）：`addScene`, `addChoice`, `addVariable`, `addCharacter`
2. **删除操作**（优先级 2）：`deleteScene`, `deleteChoice`, `deleteVariable`, `deleteCharacter`
3. **更新操作**（优先级 3）：所有 `update*` 和 `rename*` 操作

这确保了操作顺序的正确性，例如先添加新场景再更新它。

### 无效连线清理

所有批量操作执行完成后，系统会自动调用 `cleanupInvalidEdges` 清理：
- 删除指向不存在节点的边
- 删除来源不存在的边

这避免了 AI 幻觉或删除操作导致的悬空连线。

### AI 上下文

每次对话会自动注入：
- 用户原始故事大纲（`backgroundStory`）
- 当前完整 DSL 内容
- 角色定义
- 变量定义

### 相关文件

| 文件 | 说明 |
|------|------|
| `/packages/app/src/app/api/cms/games/[id]/chat/route.ts` | Chat API 和函数声明 |
| `/packages/app/src/components/editor/ChatPanel/` | 聊天组件 |
| `/packages/app/src/lib/editor/chatFunctionHandlers.ts` | 批量处理、排序和清理 |
| `/packages/app/src/lib/editor/handlers/` | 各类操作处理器 |
| `/packages/app/tests/lib/editor/chatFunctionHandlers.test.ts` | 单元测试 |

## AI 提供者分级与按用户权限（2026-07）

### 提供者矩阵

| 提供者 | 能力 | 定位 |
|--------|------|------|
| MiMo（小米） | 文本 + function calling | 普通用户默认，低成本 |
| Claude（Anthropic） | 文本 + function calling | 管理员按用户开通 |
| Google Gemini | 文本/图片/TTS/视频 | 媒体生成主力 |
| OpenAI | 文本/图片/TTS/视频 | 备选 |

- MiMo 走 OpenAI 兼容协议（`MimoProvider extends OpenAiProvider`，自定义 baseURL），默认 Token Plan 订阅地址 `https://token-plan-cn.xiaomimimo.com/v1`（按量付费为 `https://api.xiaomimimo.com/v1`，可在管理后台配置 `mimoBaseUrl` 切换）。不发送 `reasoning_effort` 等 OpenAI 专有参数。**MiMo 官方直连，唯一需要 app 持有真实 key（`MIMO_API_KEY`）的 provider**。
- **Cloudflare AI Gateway（必需）**：Claude/Gemini/OpenAI 的真实密钥存在网关的 BYOK 里（Gateway 控制台 → Provider Keys），app 自身不再持有、不再要求 `GOOGLE_API_KEY`/`OPENAI_API_KEY`/`ANTHROPIC_API_KEY`。`packages/app/src/lib/ai-provider-factory.ts` 用固定占位 key（`AI_GATEWAY_MANAGED_KEY = 'cf-ai-gateway-managed'`）构造 SDK 客户端，真实鉴权由网关完成；SDK base URL 分别指向 `{cfAiGatewayBaseUrl}/anthropic`、`/google-ai-studio`、`/openai`。**必须在管理后台系统配置里填 `cfAiGatewayBaseUrl`，否则这三家调用时直接抛错**（不再有直连官方的回退路径）。
- **网关鉴权（`cf-aig-authorization`）与 BYOK 是两码事**：BYOK 只解决"网关侧存了 provider 的真实密钥"，网关本身若开了 Authenticated Gateway（Cloudflare 官方推荐生产环境启用），每个请求都必须先带 `cf-aig-authorization: Bearer <CF token>` 通过网关这一关的校验，跟 BYOK 配没配无关——不带这个 header 会在到达 provider 之前就被网关 401。已实现：`CF_AI_GATEWAY_TOKEN`（Workers secret，`.dev.vars.example` 有说明，去 Cloudflare Dashboard My Profile → API Tokens 建一个 `AI Gateway - Read` 权限的 token）配置后，`resolveGatewayHeaders()` 会给 Claude/OpenAI SDK 的 `defaultHeaders`、Google GenAI 的 `httpOptions.headers`，以及 Sora/Veo 的裸 fetch 统一加上这个 header；未配置则不发送（对应网关是 Unauthenticated 模式的场景）。
- **已知缺口**：Veo/Sora 视频生成完成后，下载视频文件（`ai-service.ts` 的 `checkAndCompleteVideoGeneration`）是对 Google/OpenAI 存储的直接请求，网关不代理这一步，仍需要真实的 `GOOGLE_API_KEY`/`OPENAI_API_KEY`（走 `process.env`，纯可选，缺失时只影响视频下载，文本/图片/TTS 不受影响）。视频生成本身默认对所有用户关闭，影响面很小。
- Claude 用 `@anthropic-ai/sdk`，默认 `claude-sonnet-5`。**不发送 temperature/top_p**（新模型会 400），`max_tokens` 必填，thinking 用 `{ type: 'adaptive' }`。

### TTS provider 选择独立于文本（2026-07）

- **TTS 不跟随 `defaultAiProvider`**：图片/视频用 `resolveImageVideoProviderType()`（只支持 google/openai，mimo/anthropic 回退 google），TTS 用独立的 `resolveTtsProviderType()`（三选一 google/openai/mimo，读 `config.defaultTtsProvider`，非法值回退 mimo）。两者拆开是因为 MiMo 能做 TTS 但不能做图片/视频——原来共用一个 `resolveMediaProviderType()` 导致"把 TTS 换成 MiMo"这种简单需求，因为文本/TTS/图片/视频全被绑在一个开关上而做不到。
- **默认 TTS provider 是 MiMo**（`defaultTtsProvider: 'mimo'`），因为 Gemini/GPT 的中文语音质量一般。管理后台「系统配置」有独立的「默认 TTS 提供者」下拉，与「默认 AI 提供者」分开。
- MiMo TTS 协议：**不是标准的 `/v1/audio/speech`**，而是复用 `/v1/chat/completions`，目标文本放在 `assistant` 角色消息里（`user` 角色消息可选，用于调整语气），额外带一个 `audio: {format, voice}` 字段；响应在 `choices[0].message.audio.data`（base64）。因为协议形状完全不同，`MimoProvider.generateTTS()` 是手写 `fetch` 而不是复用继承来的 OpenAI SDK `audio.speech.create()`。协议细节来自第三方文档镜像交叉核对（`doc.dmxapi.cn`、`mimo-v2.com`），官方站点是 JS 渲染的 SPA，抓不到原始文档，**上线前务必用真实 key 冒烟验证一遍**（尤其是预置音色 ID 列表，`packages/core/lib/voice-config.ts` 的 `MIMO_VOICES`）。
- 顺手修了两个死配置 bug：`ai-provider-factory.ts` 里 OpenAI/Google 分支之前漏传 `tts` 字段给 provider 构造函数，导致管理后台的「OpenAI TTS 模型」「Google TTS 模型」两个字段改了从来不生效（`GoogleAiProvider.generateTTS` 还硬编码了模型名，没读 `this.models.tts`）。已修复，新加的 `mimoTtsModel` 字段不会重蹈覆辙。
- 删掉了从不生效的 `defaultTtsVoice` 配置字段（同上，从未被任何 TTS 调用读取）；各 provider 的默认音色现在由 `voice-config.ts` 的 `getDefaultVoice(provider)` 按当前 TTS provider 动态派生。

### 按用户权限（2026-09 重构：权限跟套餐绑定）

- **两级管理员**，都在 `packages/app/src/lib/admin.ts`：
  - **root**：由 `NEXT_PUBLIC_ROOT_USER_EMAIL` 指定的唯一账号（单值，不支持逗号分隔），可进系统配置与用户管理。
    - **为什么用 `NEXT_PUBLIC_` 前缀**：服务端 `isRootUser`（`lib/admin.ts`）与客户端 `isRootUserClient`（`lib/auth-client.ts`）刻意读同一个变量，两边构建期内联成同一个字面量，绝不会出现「前端显示了后台入口、后端不放行」或反向的分歧——这类分歧用两个变量（一个 `NEXT_PUBLIC_`、一个服务端专用）必然会出现。`tests/lib/root-user-client.test.ts` 有一致性用例守着。
    - **它是构建期变量**：Next 会把 `process.env.NEXT_PUBLIC_*` 静态内联进产物（**服务端 chunk 也内联**，不只是客户端），所以放 `wrangler.jsonc` 的 `vars` 里完全无效——改它必须重新构建部署。原先的 `ROOT_USER_EMAIL`（走 wrangler vars）已废弃。
  - **内容管理员**：`user.is_admin` 列（迁移 `0006_user_admin.sql`），能进后台管游戏（含封禁/发布/删除），且不受 Token 限制；不能改系统配置、不能管理用户——避免管理员互相提权。只有 root 能在用户管理里授予/取消。
  - 判定顺序统一为 root → is_admin → 普通用户；`isRootUser`/`isAdminUser` 从 `@/lib/admin` 导出，**不要再从 `@/lib/config` 导入**。
- **权限解析优先级**（`packages/app/src/lib/ai-permissions.ts`）：
  1. root 或内容管理员 → 全开
  2. `user.ai_permissions` 非空 → 以管理员在用户管理里的显式勾选为准（一键「跟随套餐默认」可清回 null）
  3. 否则按当前有效订阅套餐取默认：免费只有文本 / Pro 加生图+声音+音乐 / Pro+ 再加视频（`PLAN_AI_PERMISSIONS`）
- 存储：`user.ai_permissions` 列，JSON 形状 `{providers, canGenerateImage, canGenerateTts, canGenerateMusic, canGenerateVideo}`，**null = 跟随套餐默认**。旧数据缺少的新字段一律按 false 处理，不给意外提权。
- 门禁落点：生图在 `cms/assets/generate` 与 `generate-character-image`；TTS 在 `cms/assets/generate-tts` 与 `generate-voice-preview`；视频在 `cms/assets/generate-async`；统一走 `checkAiServicePermission(permissions, service)`。编辑器侧 `MediaAssetItem` 按权限禁用生成按钮（`useAiPermissions` 暴露四个 flag）。
- **`AppConfig` 里的 `videoWhitelist` 与 `adminUserIds` 已废弃**：字段从 `AppConfig` 删除，`getConfig()` 合并时用 `LEGACY_CONFIG_KEYS` 剔除 D1 里的历史存量，管理后台的「访问控制」区块一并删除。`videoWhitelist` 里的历史用户需要管理员在用户管理里单独勾选视频权限。
- better-auth 通过 `user.additionalFields.isAdmin`（`input: false`）把该标记带进 session，客户端用 `isAdminSession()` 判后台入口；**不能通过注册/更新接口自行设置**。

### Secrets 与环境变量

- Workers secrets（`.dev.vars` 本地 / `wrangler secret put` 生产）：`MIMO_API_KEY` 必需；`GOOGLE_API_KEY`/`OPENAI_API_KEY` 仅视频下载需要，可选；其余见 `packages/app/.dev.vars.example`。**不再需要 `ANTHROPIC_API_KEY`**（密钥存在 AI Gateway）。
- Next 构建期变量（`NEXT_PUBLIC_*`）：**必须直接用 `process.env.X` 读取，不能用 `getCloudflareContext().env.X`**——Next 编译器只对 `process.env.NEXT_PUBLIC_*` 做静态字面量替换，替换发生在构建时，Workers 的 `env` 绑定对它完全不起作用（即使 wrangler.jsonc 的 `vars` 里写了同名变量也没用）。本地跑 `pnpm --filter @mui-gamebook/app exec node --experimental-strip-types scripts/setup-local-env.ts` 生成 `.env`（不会覆盖已存在的），或手动 `cp .env.example .env` 填值；`next build`/`opennextjs-cloudflare build` 前必须有值，否则打进产物的就是 `undefined`。清单见 `packages/app/.env.example`。

### stripe-node 在 Workers 里必须用 fetch client（线上 checkout 500 根因）

- `new Stripe(key)` 默认用 `NodeHttpClient`（node:https），在 workerd 里所有 API 调用直接抛错 → `/api/stripe/checkout` 全量 500。修复：`getStripe()` 传 `httpClient: Stripe.createFetchHttpClient()`（`src/lib/stripe.ts`）。**以后凡是在 Worker 里 new 第三方 SDK，先查它有没有 edge/fetch 模式，不要默认构造。**
- 同文件 webhook 的同步 `webhooks.constructEvent` 依赖 Node crypto，Workers 里同样不可用，改 `await constructEventAsync(...)`（SubtleCrypto）。`tests/api/stripe-billing.test.ts` 的 mock 也要跟着从 `constructEvent` 换成 `constructEventAsync`。
- 排错 checkout 500 的 checklist：① 上面两处修了且已部署 ② `wrangler secret list` 确认生产有 `STRIPE_SECRET_KEY`（缺失时 `getStripe` 直接 throw）③ price ID 在 wrangler vars 里（`STRIPE_PRICE_*`）。
- `wrangler.jsonc` 的 `vars` 只放真正的 Workers 运行时变量（服务端 `process.env.X` 会被 OpenNext 从 Workers `env` 绑定桥接过去，这是 non-`NEXT_PUBLIC_` 变量能用 `process.env` 读取的原因）；`NEXT_PUBLIC_*` 不要放这里，会误导人以为改它能生效。
- **d.ts 类型（2026-07 修正）**：`packages/app/env.d.ts`（手写 secret 类型补充）已删除；`cloudflare-env.d.ts` 由 `wrangler types`（`pnpm --filter @mui-gamebook/app run cf-typegen`）生成，已从 git 移除、加入 `.gitignore`。secret 的类型来源**不是**本机 `.dev.vars`，而是 `wrangler.jsonc` 里的 `secrets.required` 字段——按 wrangler 官方设计，这个字段"replaces .dev.vars/.env/process.env inference for type generation"，所以任何机器（包括没有 `.dev.vars` 的 CI 构建机）跑 `cf-typegen` 都会生成一致、正确的类型，**不依赖本机 `.dev.vars` 的内容**。新增一个 secret 时，两处都要改：`wrangler secret put <NAME>`（实际值）+ `wrangler.jsonc` 的 `secrets.required` 数组里加上名字（类型声明，不含值，可以放心提交 git）。mdx 模块声明搬到了 `packages/app/src/types/mdx.d.ts`（与 Cloudflare 类型无关，独立保留）。
  - **踩过的坑**：一开始只让 `secrets` 三个字段+MIMO+网关 token 落地，但漏了这条——CI 构建机没有 `.dev.vars`，之前设想"部署前手动跑一次 cf-typegen"完全不成立（人跑的是本机，CI 跑的是它自己的干净环境），导致 `ADMIN_PASSWORD` 这类只在窄类型参数里出现的 secret，在 CI 上因为「传入的 `Cloudflare.Env` 和目标类型没有任何字段重叠」触发 TS 的 weak-type 检测报错。`secrets.required` 才是对的、可移植的修法。
  - **连带的坑**：`vars` 里默认值是单一字面量（如 `HEADLESS_MODE: "false"`、`TRUSTED_ORIGINS: ""`）的字段，wrangler 会把类型推断成那个字面量本身而不是 `string`，导致 `=== 'true'` 或"先真值判断再用"的代码在类型层面出错（真值判断后被收窄成 `never`）。这几处（`app/page.tsx`、`app/my/edit/[id]/page.tsx`、`lib/auth-config.ts`）已经加了 `as string` 显式加宽类型；新增类似的 `vars` 字段、且代码里会跟别的字面量比较或做真值判断时，记得同样处理。
  - **另一个连带的坑**：`NEXT_PUBLIC_SITE_URL`/`NEXT_PUBLIC_GA_ID` 从 `wrangler.jsonc` 的 `vars` 移出去之后（见上一节，它们本该走构建期 `process.env` 而不是 Workers 绑定），`process.env.NEXT_PUBLIC_X` 的类型从"wrangler 认定的非空 string"变回 `@types/node` 的 `string | undefined`，暴露出 `auth-config.ts`、`layout.tsx` 两处从未做空值兜底的地方（`next build` 之前一直"能过"是因为本机 stale 的 d.ts 碰巧还留着旧类型）。已加默认值兜底 / 条件渲染修复。
- **上线硬性顺序**：1) 配置 AI Gateway 并在 `/admin/config` 填 `cfAiGatewayBaseUrl`、`wrangler secret put` 补齐 `wrangler.jsonc` 里 `secrets.required` 列出的所有 secret → 2) `pnpm --filter @mui-gamebook/app run db:migrate:remote`（必须先于 deploy，代码 select 全列）→ 3) deploy（CI/本地跑 `cf-typegen` 都会拿到一致的类型，不需要额外手动步骤）→ 4) 管理员进 `/admin/config` 保存一次（D1 `AppConfig` 是 `{...DEFAULT, ...stored}` 合并，旧存量会盖住新模型默认值）。

### 游戏访问控制

- `packages/app/src/lib/game-access.ts`：`canManageGame`/`getManagedGame`（所有者、root 或内容管理员）。所有 cms 游戏路由统一走它，管理员可打开 `/my/edit/[id]` 编辑任意游戏。
- 例外：`register-ip` 保持 owner-only（IP 注册绑定所有者身份）。
- `/api/admin/games/[slug]` 双通道鉴权：ADMIN_PASSWORD Bearer（脚本）或 root / 内容管理员 session（后台）。

### drizzle 相关子查询的两个坑（2026-09 踩过）

在 `` sql`...` `` 模板里写相关子查询（`(SELECT ... WHERE x = <外表列>)`）时有两个静默出错点，都**不报错、只出错数**：

1. **必须手写表限定名**。drizzle 渲染 `${schema.user.id}` 得到的是**不带限定符**的 `"id"`，放进子查询后会优先绑定内层表的同名列：
   - `(SELECT COUNT(*) FROM Games WHERE Games.owner_id = "id")` → 恒为 0（外层 `user.id` 根本没参与比较）
   - `(SELECT COUNT(*) FROM AiUsage WHERE AiUsage.user_id = "id")` → 每行都返回同一张表的合计值
   正确写法是直接写 `user.id` / `Games.id`：`` sql`(SELECT COUNT(*) FROM Games WHERE Games.owner_id = user.id)` ``。
   - **存量 bug**：用户管理的 `gameCount` 一直是 0，就是这么来的（本次一并修掉）。
2. **表名以 `migrations/` 的建表语句为准**。本项目的表名不统一：`user`/`subscriptions` 是小写，`Games`/`AiUsage`/`GameContent` 是 PascalCase。SQLite 只对**纯大小写差异**不敏感，写错下划线（`ai_usage` ≠ `AiUsage`）会直接 `no such table`。

守护测试见 `tests/lib/subquery-qualification.test.ts`；片段集中放在 `src/lib/admin-queries.ts`（单独成文件是为了能被测试直接 import，不被 route 的鉴权依赖拖住）。

### 后台列表的排序与筛选（2026-09）

- 共用件：`src/lib/list-query.ts`（`parseListQuery` 解析 `?page=&limit=&search=&sort=&order=`，排序键走**白名单映射到 drizzle 列**，非法键回退默认，不把用户输入拼进 SQL；`parseEnumFilter` 处理枚举筛选）、`src/hooks/useListQuery.ts`（前端状态，任何变更都重置到第一页）、`src/components/admin/PaginationBar.tsx`、`src/components/admin/SortableHeader.tsx`。
- 覆盖：游戏管理（按标题/更新时间排序 + 状态筛选 全部/已发布/未发布/已封禁）、用户管理（按名称/邮箱/游戏数/注册时间排序 + 身份筛选）。
- 分页条原先在用户/游戏两处各写一遍，已收敛到 `PaginationBar`。
- 新增列表页时的固定改动面：API 侧定义 `*_SORT_COLUMNS` 白名单传给 `parseListQuery`，页面侧用 `useListQuery` + 两个共用组件。

### 统计与埋点（2026-11：全部迁移到 GA4）

- 应用内不再自建统计表和采集接口。阅读/互动统计全部由 GA4 承担，事件定义在 `packages/site-common/src/utils/ga-events.ts`。
- 事件：`start_reading` / `complete_reading` / `scene_view` / `choice_click` / `publish_story` / `sign_up` / `login`。新增统计需求时加 GA 事件，不要再恢复站内埋点表。
- **前端错误上报（2026-11，issue #37）**：`client_error` 事件，采集 `window.onerror`、`unhandledrejection`、React 错误边界（`app/error.tsx`）与小游戏/评论区 catch。参数 `error_type` / `error_message` / `error_source` / `error_line` / `error_column` / `error_context` / `page_path`，全部按 GA4 限制截断到 100 字符；同签名每会话只报一次、每会话上限 10 条（sessionStorage）。上报器是 `components/error-reporter.tsx`，仅生产构建注册；扩展脚本错误（`chrome-extension:` 等）与资源加载错误不上报。**注意**：跨域且无 CORS 的第三方脚本（GA4、Clarity、Turnstile、Google 登录；评论区模块已于 issue #41 改为同源自托管）仍可能只报 "Script error." + 空来源，这是浏览器安全策略；参数要在 GA4「管理 > 数据显示 > 自定义设置」注册为自定义维度才能进报告（2026-11-30 已注册 error_type/error_message/error_source/error_context 四个），否则只在实时事件里可见。
- **评论区静态资源同源自托管（2026-12，issue #41）**：`@roudanio/awesome-comment@0.12.1`（含 `awesome-comment.js`、6 个同目录 `vendor-*.js` sibling chunks 与 `style.css`）及 `@roudanio/awesome-auth@0.1.5`（`awesome-auth.js`）原样提取至 `packages/app/public/vendor/awesome-comment/0.12.1/` 与 `packages/app/public/vendor/awesome-auth/0.1.5/`，由 `src/lib/comment-vendor.ts` 在客户端按需动态 `import()`；加载失败时向用户展示可点击重试的错误提示，重试 URL 追加 `?retry=N` 绕过浏览器失败 ESM 模块缓存（`public/_headers` 配置 `/vendor/*` immutable 缓存，`biome.json` 已排除该目录）。升级版本时须同步提取全部 `vendor-*.js` 依赖 chunk。
- 旧表 `GameAnalytics` / `GameDailyAnalytics` / `SceneAnalytics` / `ChoiceAnalytics` / `ReferrerAnalytics` / `DeviceAnalytics` 已由迁移 `0015_drop_self_analytics.sql` 删除；后台「全站统计」页、创作者控制面板的统计卡片与相关 API 一并移除。
- 评分是独立功能（`GameRatings` 表 + `/api/games/[slug]/ratings`），不依赖上述分析表。

### 游戏 shadowban（封禁，2026-09）

- 字段：`Games.shadow_banned`（迁移 `0007_game_shadow_ban.sql`），为真时作品从**所有公开入口**消失：目录、首页精选、标签页、相关推荐、计数、sitemap。
- 语义：被封禁 ≠ 下架。`published` 仍是"作者是否发布"，`shadow_banned` 是"平台是否屏蔽"；作者自己和管理员仍能预览被封禁的作品。
- **公开播放页 `/play/[slug]` 不给作者预览**（ISR `revalidate=3600`，读 session 会让整页失去缓存，见上文缓存章节）。作者预览走新增的 `/preview/[slug]`：
  - `force-dynamic`，校验 `ownerId === session.user.id || isAdminUser(session.user)`，未发布与被封禁的作品都能打开
  - `robots: noindex`，不参与 ISR 与 sitemap
  - 编辑器工具栏的预览按钮指向它（顺带修掉了此前"未发布作品点预览打开 404"的老问题）
- 预览页先校验作者/管理员权限，再调用 `getGameBySlug(slug, { includeShadowBanned: true, includeUnpublished: true })`；两个开关分别放行封禁/未发布状态，公开路径均不传。预览回归测试使用真实读取与 DSL 解析逻辑，避免 mock 掩盖二次拦截。
- `/api/games/[slug]` 对 owner 放行被封禁作品，但强制 `private, no-store` 缓存；匿名一律 404。
- 后台游戏管理提供封禁/解封操作，操作后调 `revalidatePublicCatalog()` 清理 ISR。

### 大纲导入生成剧本

- 提示词与校验在 `packages/app/src/lib/editor/generate-script.ts`：强制 frontmatter 含 `state`（≥2 变量）与 `ai.characters`（每个具名角色），内嵌可解析示例。
- 服务端生成后用 parser 校验，缺失则一次纠错重生成；示例有守护测试防与 parser 漂移（`tests/lib/editor/generate-script.test.ts`）。

## DSL v2 上线后生产对拍体检（2026-07-16）

- 背景：DSL v2 表达式引擎随 push 自动部署上线（本仓库 commit+push 即部署，运行时切换点在推送时刻，不在手动 deploy）。
- 对 D1 全量 35 个生产游戏做旧求值器（git b78d8ac 版本）vs 新统一引擎对拍：223 条条件、937 条 set、19 个 trigger，各 4 组状态变体。
- 结论：18 处 diff **全部是修复性差异**（旧引擎坏 → 新引擎对），零回归。形态包括：`or`/`||` 条件（旧引擎不识别恒判假）、大写 `AND`（HP4 存量）、条件内算术（`magic_skill + bravery >= 40`）。作者与 AI 早已自然写出这些语法，旧引擎默默判 false 导致相关分支永远不可达，现按作者本意生效。
- 决策依据留档：这验证了 v2 设计原则 P3（语法必须落在 LLM 训练分布内）——引擎应该追上作者的自然写法，而不是反过来。
- 遗留问题已开 issue 跟踪并全部修复：#7 编辑器元数据表单丢字段、#8 中文场景 ID 半支持、#9 编辑器多段语音有损（语音注释内联进编辑文本，2026-07-16）、#10 {{if}} 嵌套（`parser/src/template.ts` 模板树解析器替换单趟正则，校验器改查未配平标签，2026-07-16）。
- D1 生产清洗（2026-07-15）：35 个游戏摸底，10 个清洗落库并逐字节读回校验（3 个旧围栏迁移恢复素材、5 个模板污染清零、2 个老转义产物规范化）。清洗前原始备份：`~/mui-gamebook-d1-backup-2026-07-15.json`（仓库之外，仅用于本次清洗的回滚校验；逐字节读回校验已通过，无需长期保留，确认无需回滚后可删除）。
- **踩坑记录**：`scripts/migrate-game-script.ts` 曾经在旧版转义场景标题（如 `# forest\_path\_start`）下让 `SCENE_REGEX` 失配，场景重建阶段悄悄吞掉内容（生产实测「小红帽」一篇从 4233 字符缩到 1095），且完全静默、不报错。已加 `assertNoMassiveShrink` 护栏：重建后内容相对原文缩水 >40% 直接中止并提示改走 parse→stringify 规范化路径。**日后任何对 DSL 正文做正则重建/替换的脚本，都应该抄这个"缩水幅度校验"的思路**，不能假设正则一定按预期匹配。
- 本地 dev D1 留有手测种子游戏 `v2-shou-ce`（id 9001），覆盖对话行/表情/全角标点/中文变量/or 表达式等 v2 语法，可复用于日后手测，不需要可随时删。

## SEO 内容集群：互动小说 query-to-page 映射（2026-08-08）

- 背景：issue #14。2026-08-01 全站 SEO 审计发现 muistory.com 已有可验证的"互动小说"搜索需求，为各目标 query 分配唯一主页面，避免关键词堆砌与薄页。
- query-to-page 映射（所有 query 有唯一主页面）：
  - `互动小说` / `互动小说网站` → `/interactive-fiction`（主题 hub，解释平台、作品、玩法、独立发布）
  - `互动小说游戏` → `/games`（作品列表，title/H1 关键词化 + ItemList JSON-LD）
  - `网页互动小说` → `/how-to-play`（玩法说明）
  - `互动小说制作` / `可以独立发布的互动小说` → `/create`（创作与发布说明）
  - `驻马店驱魔人` → `/play/zhumadian-exorcist`（首页精选 + 详情页作者/更新时间/dateModified）
- 详情页 SEO 增强：`getGameBySlug` JOIN `user` 表返回 `authorName/authorImage/updatedAt`（只暴露昵称与头像，不暴露邮箱），详情页展示作者与更新时间，VideoGame JSON-LD 补 `author`（Person）与 `dateModified`；博客详情补 Article + BreadcrumbList JSON-LD。
- 内部链接：Footer 增加 互动小说/玩法指南/制作互动小说 入口；hub ↔ 玩法 ↔ 创作 ↔ 作品列表 ↔ 精选作品互链；作品详情页带「互动小说怎么玩？」入口。
- 页面原则：三个新页面均为纯静态内容页（不查 DB），headless 部署不报错；正文充实、各自承担独立 query，不批量生成薄页面。
- 验收基线（2026-08-01 审计采集，Bing Webmaster Search Performance 2026-05-01 至 07-31）：
  - 互动小说 37 展现/4 点击/CTR 10.81%/位置 6.51
  - 互动小说网站 28/7/25.00%/6.36
  - 驻马店驱魔人 26/3/11.54%/2.38
  - 互动小说游戏 8/4/50.00%/5.13
  - 网页互动小说 5/3/60.00%/3.40
  - 互动小说制作 2/1/50.00%/6.50
  - 可以独立发布的互动小说 4/0/0%/2.75
  - GSC 28 天（2026-07 初）另行采集，作为对比基线
- 对比方法：上线后完整 28 天窗口，比较展现、点击、CTR、平均位置与 GA 自然入口；Google Trends 相对指数（互动小说约 59、interactive fiction 约 58）只用于后续选题排序，不作绝对流量承诺。

## 按模态解耦 AI 配置、OpenCode Go 接入与 M Token 真实计费体系（2026-08）

### 架构演进：从 Provider 为主到模态类型为主

- **背景与动机**：此前系统以单一的 `defaultAiProvider` 为中心进行配置与调度，导致文本、TTS、生图、生视频耦合严重。当希望引入专门的代码/文本模型（如 OpenCode Go / DeepSeek）或继续使用 MiMo 作为高质量中文 TTS 时，原有的单开关架构无法支持细粒度分工。
- **按模态解耦**：
  - **Text（文本）**：默认 `opencode`（OpenCode Go / `deepseek-v4.1-flash`），负责剧本生成、AI Chat 对话、大纲梳理等文本任务。
  - **TTS（语音合成）**：默认 `mimo`（小米 MiMo / `mimo-v2.5-tts`），负责角色对白与音色试听合成。
  - **Image（生图）**：默认 `google`（Google GenAI / `gemini-3.1-flash-lite-image`），负责角色立绘与场景背景图。
  - **Video（生视频）**：默认 `google`（Google GenAI / `veo-3.1-fast-generate-preview`），负责场景视频生成。
  - **Music / SFX（音乐与音效）**：默认内置素材库，支持配置 `musicModel`（如 `suno-v4`）与 `sfxModel`（如 `eleven-sfx-v1`），预留 Suno / Udio / ElevenLabs / Stable Audio 接入。
  - **STT（语音识别）**：默认 `mimo`。三选一 openai/google/mimo，各自有独立模型字段（`openaiSttModel`/`googleSttModel`/`mimoSttModel`）。**目前只有配置、没有运行时消费方**：`resolveSttProviderType()` 无调用点，`AiProvider` 接口也没有转写方法——加模型字段是为了先把配置面补齐，真正做转写功能时需要一并补 provider 实现。
- **管理后台 UI 重构（`/admin/config`）**：彻底摆脱按 Provider 分组的旧卡片结构，全面改为按**生成类型（Text, TTS, Image, Video, Music/SFX, STT）**分拆独立卡片，直观呈现每个生成类型的默认引擎及其对应模型配置。
- **移除代码硬编码兜底**：所有模态与模型的基准值均声明在 `wrangler.jsonc` 的 `vars` 中，运行时由环境变量注入（`getEnvDefaults(env)`），D1 `AppConfig` 仅作为管理后台动态修改的覆盖层，彻底消除代码中分散的静态 fallback。

### OpenCode Go Provider 接入

- 采用 OpenAI 兼容协议直连官方（`https://opencode.ai/zen/go/v1`），通过 `OPENCODE_API_KEY` 鉴权，支持 reasoning 思考过程解析（`reasoning_content`）、流式响应与工具调用。

### M Token 真实费率核算系统

- **核心基准**：以 $1.00 USD = 1,000,000 标准 Tokens 为统一度量衡。
- **实时核算**：在 `packages/core/lib/pricing.ts` 中维护全部模型及模态的真实成本表（包含 DeepSeek 调价后的真实折算费率与处于 5 折特惠期的 `gpt-5.6-luna` 等）。当调用模型生成后，`recordAiUsage` 调用 `calculateBilledTokens` 将实际模型费用换算为标准计费 Token 并入库 D1 `totalTokens`，确保用量限制（`checkUserUsageLimit`）按实际成本公平扣减。

## 抢占「互动小说」「文字冒险」创作平台词与全模态 AI 创作套件升级（2026-08，issue #17）

- **SEO 场景词与 Title 优化**：
  - 根布局与首页 Title 统一升级为 `姆伊游戏书 — 在线互动小说 · 文字冒险创作 · Markdown 游戏书平台`。
  - Meta Description 及 JSON-LD 注入「在线文字冒险制作」「Markdown 互动小说」「免费互动小说创作工具」「全模态 AI 辅助创作」等行业蓝海关键词。
- **作品独立 OpenGraph 卡片与 Meta 描述**：
  - `/play/[slug]` 播放页 `generateMetadata`：提取作品封面图作为绝对 URL 的独立 OG image（带 1200x630 尺寸与 alt 描述）；无封面作品回退至 `/hero-bg.png` 兜底，避免覆盖根布局导致丢图。
  - 描述提取算法：优先取作者描述，次选自动剥离 Markdown 标签的背景故事前 150 字符，最后回退至定制场景词文案。
  - Parser 语法兼容：`cover_image` 支持 `cover` 作为别名，兼容旧剧本。
- **Ahrefs Site Audit 8 个技术错误修复**：
  - `/open` 补齐 `generateMetadata` 与 canonical `/open`，并在 `sitemap.ts` 静态清单中补齐。
  - 补全/优化全站图片 alt 属性（`GamePlayer` 场景插画、`ImmersiveBackground` 场景图等）。
- **全模态 AI 创作套件与可视化信息图（首页升级）**：
  - 首页 Hero 呈现 Markdown 编辑器 + 随时恭候的 AI Chatbot 灵感副驾实时协同交互。
  - 新增 `AiCreationInfographic` 可视化矩阵，全面展示 AI 灵感副驾、AI 场景生图、AI 动态过场视频、AI 情绪配乐与音效、AI 语音合成 (TTS) 与专属声音克隆。
- **内置静态 SEO 文章与 Markdown 深度创作教程**：
  - 新增 `/blog/how-to-create-interactive-fiction-with-markdown`（《如何用 Markdown 制作互动小说？从零开始的文字冒险创作指南》），支持无需 CMS 依赖的内置静态文章与 CMS 文章平滑合并与静态预渲染。
  - 博客详情页支持 `ReactMarkdown` 直接渲染 Markdown 文本，且自动注入 Article + BreadcrumbList JSON-LD 与独立 OG 卡片。


## WebMCP + Chatbot 参考图 + 生成剧本统一阶段状态（2026-09）

### WebMCP 三层
- `packages/webmcp` 纯函数内核（操作 `Game` 对象，无 React 依赖）：工具定义拆为 `tool-types.ts` /
  `write-tools.ts` / `read-tools.ts`，`tools.ts` 只负责聚合、优先级与筛选。共 26 个工具：
  21 个写工具 + 5 个只读工具（`getDsl`/`listScenes`/`getScene`/`searchScenes`/`validateScript`）。
  `core.ts` 是无头执行（含 增→删→改 排序、悬空指向清理、`dryRun` 克隆预演）。只读工具带
  `readOnlyHint`，破坏性写工具带 `consequentialHint`，供浏览器 Agent 判断风险。
- `CHAT_FUNCTION_DECLARATIONS` 复用 `WEBMCP_TOOLS` **全量读写工具**，chatbot 因此可以先 `getScene` 查证、
  改完 `validateScript` 校验；`getDsl` 现在返回完整 DSL，而非场景数量摘要。
- in-page 注册走 `document.modelContext`（无 polyfill 依赖，不支持的浏览器静默跳过）：
  `useWebMcpTools({ tools, execute })` 由调用方显式决定暴露面，按规范用 `AbortSignal` 注销；
  编辑器页注册 `WEBMCP_TOOLS` 全量，播放页经 `getPlaybackTools()` 只注册 `getDsl`/`listScenes`
  （播放页是 ISR 服务端组件，不能直接注册）。
- 后端 `POST /api/mcp`：**dual-era**（2026-09 本地 Agent 接入）。
  - **Legacy 2025-03-26**：无 modern header 时走 `initialize` / `ping` / `tools/list` / `tools/call`，供 MiMoCode 等客户端。
  - **Modern 2026-07-28**：带 `MCP-Protocol-Version` + `Mcp-Method`（`tools/call` 另需 `Mcp-Name`）与 `_meta` 时按无状态规范校验；`server/discover` 仍实现。
  - 工具 = `WEBMCP_TOOLS`（剧本细粒度）+ `MCP_AGENT_TOOLS`（listGames/createGame/getGameInfo/updateGameMeta/setGameDsl/generateScript/generateImage）。Agent 工具**不要**塞进 chatbot/in-page。
  - 鉴权 per-request：**better-auth API Key**（`Authorization: Bearer mgb_…`，`@better-auth/api-key`，用户在 `/my/api-keys` 创建）> cookie session > 遗留 `ADMIN_PASSWORD`（仅脚本）。API Key 绑定真实用户，可管理的只有自己的游戏，AI 用量也记在该用户。
  - **drizzleAdapter 坑**：schema 对象的 **export 名**必须等于 better-auth 的 model 名（`apikey` 不是 `apiKey`），否则 `The model "apikey" was not found in the schema object`。字段名也要对齐插件 schema（如 `requestCount`，不是 `rateLimitCount`/`totalUsed`）。
  - 本地接入：项目 `.mimocode/mimocode.jsonc` 指向生产 `https://muistory.com/api/mcp`，技能 `.mimocode/skills/mui-gamebook-mcp/`。**必须先部署**并跑 `db:migrate`（0003/0004 apikey）。
  - in-page WebMCP / chatbot 语义仍以 `packages/webmcp` 为唯一源。

### 编辑器 chatbot 工具闭环（2026-10）
- **多轮工具调用**：`chat/route.ts` 接收客户端回传的 `toolRounds`（assistant tool calls + tool results），
  Provider 侧补齐 OpenAI `tool_calls`/`tool`、Claude `tool_use`/`tool_result`、Google
  `functionCall`/`functionResponse`（含 `thoughtSignature`）。客户端 `useChatbot` 每轮执行工具后把
  真实结果喂回模型，最多 4 轮、单轮 24 个调用，每轮独立记 usage。模型必须“失败就修正”，不能假装成功。
- **工作副本执行**：`executeEditorToolBatch` 在克隆出的 `{ nodes, edges, game }` 上执行，批量内
  前序新增/删除对后续调用可见；每个调用返回 `{ ok, message, warnings }`，不再“先返回成功、后异步执行”。
  写操作结束后统一 `flowToGame → stringify → parse` 校验，失败整批回滚；`setSceneImage` 与
  `updateCharacter.imageUrl` 已补齐。
- **源同步**：story tab 以 `textContent` 为唯一源（AI 编辑前先 parse，避免覆盖用户未保存的文本）；
  flowchart/settings 以 `nodes/edges` 为源；`currentDsl` 按当前 tab 现算并传给 chatbot/in-page。
  flowchart 的 nodes→textContent 同步也已补齐，autosave 与 chatbot 不再读旧 DSL。
- **提示词**：系统提示明确“先查后改、精细修改优先、破坏性操作先确认、改完必验、只有 ok:true 才算完成”，
  并说明 `choiceIndex` 是场景出边顺序。

### Chatbot 参考图（≤4）
- `ChatMessage.content: string | ChatContentPart[]`；Google=fetch→inlineData、OpenAI=`image_url` 直传 R2 URL、
  Claude=fetch→base64 块；Mimo/Opencode 继承 OpenAI 实现，模型若不支持则路由层报错提示切换 provider，
  绝不静默丢图。assistant 历史回退纯文本（OpenAI SDK 不接受 assistant 发 image_url，类型层会拦）。
- 上传复用 `games/[id]/upload` 新增 `type: 'chat'`（`images/<slug>/chat-<ts>.<ext>`）；
  chat 路由校验 `≤4 + URL 含 /images/<slug>/` 防盗链；用量统计不动（图片 token 已进 usage）。
- 聊天记录仍不落库（沿用前端内存 + 全量回传 history，图片只传 URL）。

### 生成剧本统一阶段
- 后端 SSE 契约不动；`StoryImporter` 统一展示 `thinking/writing/correcting + 已写 N 字`（content delta
  只计字不预览），思考原文收进 `<details>` 折叠，Mimo/Opencode 有真 reasoning 才展开有内容，
  其他三家只显示阶段——全 provider 体验一致。另补了取消按钮（AbortController，取消不弹错）与
  追问轮次显示。不做轮询/D1 job、不持久化思考。

## better-auth API Key 默认限流把 MCP 打挂（2026-09）

- **现象**：`mgb_` Key 连续 `tools/call` 约 10 次后全部 `40101`，`initialize`/`tools/list` 仍 200；换新 Key 再来一轮又挂。
- **根因**：`@better-auth/api-key` 默认 `rateLimit.maxRequests = 10`、`timeWindow = 24h`。超限抛 `RATE_LIMITED`，`resolveMcpAuth` 旧实现 `.catch(() => null)` 吞成 401。
- **修复**：
  - `auth-config.ts` 显式配置 `rateLimit: { timeWindow: 60_000, maxRequests: 120 }`（**写入创建时的 key 行**，老 key 仍 10/天，要重建）
  - `resolveMcpAuth` 返回 `{ auth, error }`，限流映射 `429 + 40129`，不再伪装成未授权
- **排查口诀**：MCP 上传/写库“莫名 401”先看是不是整把 key 全挂；`tools/list` 通而 `tools/call` 死 → 查 apikey 表 `rateLimitMax`/`requestCount`。

## 移除未上线的 packages/cms 并迁移博客至 MuiCV CMS（2026-09 ~ 2026-11）

- **背景与决策**：仓库内 `packages/cms`（Payload CMS v3）从未部署上线，维护成本高且冗余。将其彻底移除，由生态统一的 MuiCV CMS（`https://cms.muicv.com`）接管文章发布与管理。
- **单一数据源与 Service Binding 直连**：
  - 早期过渡保留的 `static-posts.ts` 已在 CMS `articles` 集合稳定后彻底移除（`5a1bb28`），避免双源维护。
  - `wrangler.jsonc` 配置 Service Binding `MUICV_CMS` 直连 `muicv-cms` Worker（`lib/blog.ts` 优先走内部 binding + `cf.cacheControl`，本地/构建期回退 `MUICV_CMS_URL` / `NEXT_PUBLIC_CMS_API_URL`，并防御将 CMS URL 误配成本站域名造成递归死循环）。
  - 博客列表、分类与详情页 ISR `revalidate` 统一为 86400s（1 天），并在详情页自动去重正文开头与顶部封面一致的首图。

## better-auth API Key 页面增强（2026-09）

`/my/api-keys` 密钥管理页在一期基础上的体验补齐：

- **默认不过期**：创建密钥不再强制填过期时间（此前有默认有效期，长线索的 MCP 客户端会被静默吊销）。
- **展示形态**：列表只显示 key 的前缀 + 末 6 位，完整 key 仅在创建时展示一次；吊销按钮用 danger 样式并二次确认。
- **密钥页内嵌 MCP 接入范例**：直接给出 `/api/mcp` 的 curl/JSON 示例，用户拿到 key 即可联通；skills 文档同步补了实战踩坑（限流 401 误报等，见上文）。

## 游戏评分与评价体系（2026-09-26）

- **数据**：`GameRatings` 表（migration `0010_game_ratings.sql`）。`(game_id, user_id)` 唯一索引保证每个登录用户对每个游戏只有一条评分；匿名打星时 `user_id` 为 NULL；`hidden`/`pinned` 供创作者管理；级联删除跟随游戏。
- **公开 API**：`POST /api/games/[slug]/ratings`（打分 + 留言；匿名可打星，留言需要登录）、`GET` 返回评价列表与均分。
- **创作者 API**：`PATCH /api/cms/games/[id]/ratings/[ratingId]`（body `{hidden?, pinned?}`，至少传一个）隐藏/置顶评价；配套后台管理页。
- **均分透出**：`lib/games.ts` 的 `ratingColumns()`/`pickRating()` 以相关子查询在目录、精选、相关推荐等公开查询里带出 `avg_rating`/`rating_count`（子查询写法注意上文「drizzle 相关子查询的两个坑」：表名要手写限定）。
- **登录前评价不丢**：未登录用户填写的评分 + 留言先落 localStorage（`game-review-draft:<slug>`），登录成功跳回播放页后自动读取草稿并提交；已评价标记存在 `game-rated:<slug>`。
- 组件：`game-player/RatingWidget.tsx`（打分 + 留言框）、`game-player/RatingSummary.tsx`（均分展示）。

## MiMo 2.6 升级与 OpenCode Go 套餐会话接入（2026-10）

- **背景与升级目标**：
  - 将文本模型由 MiMo 2.5 升级至 2.6 系列：`mimo-v2.5` -> `mimo-v2.6-flash`，`mimo-v2.5-pro` -> `mimo-v2.6-pro`。
  - STT、TTS 与 Voice Clone 保持走 MiMo 原厂。
  - 文本模型请求统一走 OpenCode Go 套餐，必须稳定携带 `x-opencode-session` 与 `x-session-id` headers。
- **架构与决策**：
  - **模态解耦**：在有声书分幕分角色逻辑（`audiobook/generate-scene`）中，原本文本分段与音频合成均绑定在同一个 provider 实例（TTS Provider），导致文本分段硬编码走了 MiMo 且无法享受 OpenCode Go 套餐。重构解耦为 `textProvider`（走系统文本配置/OpenCode）与 `ttsProvider`（走 MiMo），文本分段由文本模型完成并注入 Session Header，TTS 专职由语音 Provider 负责。
  - **OpenCode 预设扩展与 Session 透传**：保留 OpenCode 默认文本模型为 `deepseek-v4.1-flash`，同时将 `mimo-v2.6-pro` 与 `mimo-v2.6-flash` 列入 OpenCode 预设。`AiProviderFactory`、`MimoProvider` 与 `OpencodeProvider` 统一支持传入 `sessionId`/`gameId` 并自动补充 `x-opencode-session` 与 `x-session-id`。
  - **思考参数兼容**：`OpencodeProvider` 对 MiMo 系列模型支持深度思考参数映射（`thinking: { type: options?.thinking === false ? 'disabled' : 'enabled' }`）。
  - **定价表同步**：`pricing.ts` 补充 `mimo-v2.6-pro`（$0.14/$0.28 每 1M）与 `mimo-v2.6-flash`（$0.07/$0.14 每 1M）费率，保留 2.5 历史兼容。



## DSL 文本快速工具（2026-10，issue #26）

- 故事视图保留连续文本，dialog 只是 DSL 的双向编辑入口；工具栏、斜杠菜单、文本标记共用同一套片段解析与事务。不要再引入一套结构化正文模型或把流程图交互搬进写作区。
- 表单修改只替换记录的文档范围，并随 ProseMirror 事务映射位置；目标发生变化时要求重新打开。取消不删斜杠菜单触发文字，提交以一个历史事务完成。
- 场景改名涉及的 frontmatter 触发器放在编辑器 doc 属性中参与撤销；文本视图手动保存沿用原文，不经全篇 parse → stringify 清洗。侧栏只更新 frontmatter，异步素材回填只更新相应 YAML，避免旧画布覆盖未保存正文。
- 表达式表单使用 parser 的 AST 和序列化器；语法边界以运行时为准。选项/素材更新保留表单不认识的字段，流程图内部保存内容顺序、场景扩展键与选项扩展子句，素材节点的 extra 保存未知子键。

## OTP 登录与用户封禁（2026-11-22）

- **决策**：邮箱验证码（OTP）完全替换密码登录。邮箱可达性 = 可封禁锚点（NSFW 治理的第一步）；密码哈希不再可用，忘记密码流程随之消失。
- **root 密码后门**：`auth-config.ts` 的 `hooks.before` 拦截 `/sign-in/email`，仅放行 `NEXT_PUBLIC_ROOT_USER_EMAIL`（构建期内联，与 `isRootUser` 同源）。这是邮件通道故障时的应急入口；改动 root 邮箱必须重新构建部署。登录页页脚的「管理员密码登录」入口对普通用户无感（服务端 403）。
- **better-auth emailOTP 插件要点**：
  - 客户端命名空间是 `authClient.emailOtp`（camelCase），不是 `emailOTP`；`sendVerificationOtp({ email, type: 'sign-in' })` + `signIn.emailOtp({ email, otp })`。
  - `sendVerificationOTP` 回调里做封禁拦截（静默丢码，不暴露封禁状态）；`SENDFLARE_KEY` 缺失时把验证码打印到控制台，本地冒烟靠这个。
  - OTP 自动注册的邮箱即为登录名，未注册邮箱自动建号（`disableSignUp` 默认 false）。
- **封禁闭环**：`user.banned` + 发码回调拦截 + `databaseHooks.session.create.before`（任何路径建 session 都拒绝）+ 封禁动作级联删除全部 session。解封不自动恢复其作品。
- **rateLimit storage: 'database'**：serverless 下内存限速各 isolate 独立不共享，落 D1 需要建 `RateLimit` 表（migration 0017，drizzle 导出名必须是 `rateLimit`），否则所有认证请求报错。全局 20 次/分钟/IP。
- **NSFW 发布审查**：`src/lib/content-moderation.ts`。违禁词快筛（小而准，模糊词交给 LLM）+ LLM JSON verdict；LLM 故障/输出异常 fail-open（不锁死创作者），但违禁词是硬闸。触发时机只算「公开可见性变化」：发布跃迁、已发布作品正文或元数据变更；纯草稿编辑与无变化重存不审查（自动保存免费）。审查守卫集中在 `moderatePublishIfNeeded`，接入点：`saveEditorContent`（编辑器保存唯一入口）、cms PUT 直写分支、MCP `updateGameMeta`/`writeGameContent`/站内 MCP。管理员手动上架（admin games PATCH）跳过审查。
- **存量审查**：`POST /api/admin/games/[slug]/moderate`（只读），后台游戏列表 AI 审查按钮 + `scripts/audit-published-games.ts` 批量脚本（ADMIN_PASSWORD 通道）。
- **better-auth + drizzle 列名坑**：better-auth 模型字段是 camelCase（`lastRequest`），drizzle adapter 写 SQL 用的是 schema 里声明的**列名**——新表列名必须与 schema 声明一致（本项目惯例 snake_case，如 `last_request`），别照抄 better-auth 文档的 camelCase。0017 初版踩了这个坑（认证端点全 500），0018 重建修复。

## 移动端 Core Web Vitals 治理经验（2026-12，issue #32）

- **`Header` 并发水合下 `better-auth` `useSession()` 的 timer 风暴**：在 `RootLayout` 里的 `Header` 如果在组件顶层调用 `authClient.useSession()` 且 `!mounted` 时不用返回值，React 19 并发水合等待重路由（如 `/play/[slug]` 播放器 chunk）重试渲染时，每次都会触发 `nanostores` 的 `useRef(atom.get())` → `l.listen()()` → `l.off()`，单次加载安装了 3,849 个 `setTimeout(..., 1000)`，导致 `react-dom` 耗时 2.82s、主线程任务数达 23,065。解法：把 `authClient.useSession()` 隔离到仅在 `mounted === true` 后才挂载的子组件 `HeaderSessionSlot`；未挂载与未登录统一渲染相同的「登录」`<Link>`，同时消除 `w-20` 占位导致的全站 Header CLS。
- **Next 16 `Image` 首屏优先级**：`priority` 已废弃，首屏 LCP 图（如 `TitleScreen` 封面、`/games` 与 `/tags` 首张 `GameCard`、博客封面）统一使用 `preload` + `fetchPriority="high"`（卡片首张外加 `loading="eager"`）；不要全列表传 `priority`，只给 `index === 0` 提升，避免带宽竞争。
- **`usePreload` 开关**：播放页标题态（`!isPlaying`）不启动下一场景媒体预加载（`usePreload(game, currentSceneId, isPlaying)`），防止 1280px 场景图与标题页 LCP 封面抢占慢 4G 首屏带宽。
- **客户端 i18n 白名单裁剪**：`packages/app/src/i18n/client-messages.ts` 的 `pickClientMessages()` 仅向 `LocaleProvider` 传递客户端组件需要的 namespace（`header / footer / game / common / share / auth`），把全量 ~36KB 裁剪到 ~3.4KB。**新增任何 `'use client'` 组件调用 `useTranslations('<ns>')` 时，必须同步把 `<ns>` 加进 `CLIENT_MESSAGE_NAMESPACES`（或从服务端传翻译后的 props，如 `FaqSection`）**。
- **全站字体与 CSS 隔离**：移除全站 Google Fonts（`Inter` / `JetBrains_Mono`）预加载，改用 `globals.css` 系统无衬线 + 等宽字体栈，避免中文站白耗 ~90KB 高优带宽；编辑器专用 CSS 拆离到 `packages/app/src/components/editor/editor.css` 仅在 `VisualEditor.tsx` 导入。
- **评论区 CLS 治理**：经典与沉浸模式播放页统一使用 `CommentDialog`（按钮弹窗按需挂载），彻底消除 `IntersectionObserver` 触发后推走下方 `RelatedGames` 的滚动 CLS；博客 Markdown 无显式宽高的 `<img>` 用 `span.block.aspect-video` 占位（位于 `<p>` 内避免非法 `<div>` 嵌套）。
- **移动端性能回归脚本**：新增 `pnpm run audit:cwv`（`scripts/audit-cwv.ts`），支持 `--base-url`、`--routes`、`--json`，在 Clarity 低流量样本不足时作为可重复的 Mobile Lighthouse 回归基线。

## 死点击后续打磨（2026-12，issue #40）

- **目录分页原地 pending 反馈**：`Pagination` 保持 Server Component（`prefetch={false}` 不变，不触发 Workers `_rsc` 放大），仅在其 `<Link>` 内部嵌入客户端子组件 `PaginationLinkIndicator` 调用 Next 16 的 `useLinkStatus()`；导航 pending 时原地替换为旋转 `SpinnerIcon` + `data-pending="true"`，外层 `PaginationLink` 通过 `:has([data-pending=true])` 自动半透明且 `pointer-events-none` 防连点，同时顶部 `NavigationProgress` 由 `h-0.5` 增高到 `h-1`。
- **卡片整卡热区（Stretched Link）**：`GameCard` 与 `/my/games` 作品卡片统一将主 `<Link>` 放在标题 `<h3>` 内并通过 `after:absolute after:inset-0 after:z-10` 铺满整张 `<article>`，移除封面图重复 `<Link>` 消除双 Tab 停驻点；卡片内独立交互（标签链接、`/my/games` 右上角预览/编辑/评价/删除操作区）置于 `relative z-20`，避免嵌套 `<a>` 且保持独立点击。
- **只读面板与可点卡片视觉区分**：`/my/dashboard` 的 `SubscriptionCard` 移除浮起 `shadow`，改为柔和平面边框区（`bg-stone-100/70 border border-stone-200/90`）+ 算力进度条只读 `progressbar` 语义；下方「我的游戏」「创建游戏」入口卡片强化白底阴影、边框悬停、按压缩放与右侧 `CaretRightIcon`。
- **经典模式变量条移动端折叠**：`GamePlayer` 拆出 `VariableStatusBar`（同步将 `GamePlayer.tsx` 控回 400 行内）。桌面端（`sm+`）保持横向平铺，移动端（`<sm`）默认收进单行「状态（N）· 展开」按钮，点开后以单列完整展示不截断的 `VariableIndicator` 列表，消除窄屏 3 列截断与裸露图标引起的误触。

## 播放页标题态首屏 CTA 收敛与零 CLS 折叠（2026-12，issue #33）

- **纯函数响应式折叠（保 SSR 索引 + 零 CLS）**：经典标题布局（`TitleScreen`）此前对 `backgroundStory` 无高度上限，200+ 字作品在移动端与 1280×720 笔记本均会把「开始冒险」挤出首屏（极端作品挤至第 4 屏外）。`getIntroCollapseMode()` 基于 `displayWidth` 同步估算移动端与桌面端行数，区分 `'none' | 'mobile-only' | 'always'` 三档，首帧即用纯 CSS `max-h-28`（桌面 `sm:max-h-32`）+ 渐变遮罩折叠并按需渲染展开开关——完整 Markdown DOM 仍随 SSR 输出，既不损失索引文本，也不依赖 `useEffect` 测量引发水合 CLS，同时避免了流式页面内嵌 `overflow-y-auto` 的移动端滚动劫持。
- **不嗅探 `utm_source` / `referrer` 做条件引导**：`/play/[slug]` 为 ISR + Workers 边缘缓存路由，服务端读 query/header 会击穿缓存，客户端嗅探后动态插入横幅会产生 CLS 且漏掉无 referrer 直链。改为在主 CTA 加入 `PlayIcon` 强化可玩动作语义，并复用主按钮下方既有的固定高度存档防抖槽位，在 `!hasSave`（所有无存档首访）时展示三语免登录互动轻提示，零额外高度开销。
- **沉浸模式经典标题态容器对齐**：`GamePlayerImmersive` 在 `!isPlaying && title_layout !== 'fullscreen'` 时补齐与经典播放器一致的 `max-w-3xl` 卡片容器及 `howToPlay` 入口，避免桌面端封面横向拉满视口失真。

## 场景背景音乐（BGM）淡入淡出控制（2026-11）

- **独立状态机**：`components/game-player/bgm-controller.ts`（`BgmController`）配合 `useSceneBgm` 管理场景级 `audioType: 'background_music'` 音轨：同曲跨场景不断播、换曲或进入无 BGM 场景时先淡出再切换，玩家快速连点跨多场景时立即停掉旧的淡入/淡出音轨防止叠音。
- **生命周期与偏好**：仅在 `#play` 视图激活，退回标题页自动 `setSuspended(true)` 暂停、重进续播；静音开关经 `@mui-gamebook/site-common` 的 `useGameSettings` 持久化到 `localStorage`，且仅当整部作品至少有一个场景配置了 `background_music`（`gameHasBgm`）时才渲染 `BgmToggle` 控件。

## 作者主页、固定短码与多作品缓存联动（2026-12）

- **永久公开短码**（migration `0020_author_profiles.sql`）：`AuthorProfiles` 以 `user_id` 为主键，由 SQLite 默认表达式 `lower(hex(randomblob(6)))` 生成 12 位十六进制唯一 `code`，并通过 `Games` 表的 `AFTER INSERT` / `AFTER UPDATE OF owner_id` 触发器自动为有作品的账号建档——作者修改笔名（`pen_name`）时 `/[locale]/authors/[code]` URL 永久不变，且不暴露内部 `user_id` 或登录邮箱（未设笔名且 `user.name` 含 `@` 时回退空串）。
- **可见性与安全边界**：`getAuthorPage` 仅在作者至少有 1 部已发布、未封禁且有可玩正文（`publicWorks`）的作品时返回数据，最后一部作品下架或封禁后主页自动 404；外链（最多 3 个）与头像统一经 `parseWebUrl` 校验（仅允许无用户名/密码的 `http(s)` URL），前台外链固定附加 `rel="ugc noopener noreferrer"`。
- **跨页 ISR 缓存联动**：作者在 `/my/author` 更新资料，或作品发布/下架/封禁引起公开作品数变化时，`revalidatePublicCatalog({ ownerId })` 同步失效三语 `/authors/[code]` 主页及该作者名下所有已发布作品的 `/play/[slug]` 页面，保证内嵌 `AuthorByline` 与 `AuthorCard`（含公开作品总数）一致刷新。



