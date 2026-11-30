# WIP

## 前端错误上报（issue #37）

背景：Clarity 2026-11-25 在 `/play/zhumadian-exorcist` 记录 3 个 100% script error（跨域脚本无堆栈），之后无新增。代码调研确认应用 chunk 全部同源，跨域可执行脚本只剩第三方（GA4、Clarity、评论区 unpkg 模块、Google 登录、Turnstile）；线上浏览器实操（剧情高频点击、BGM、分享、评论弹窗、Google One-Tap/输入框）未复现。落地 GA4 `client_error` 上报，替代 issue 里「长期方案自建 window.onerror」的待办。

- [x] `site-common/ga-events.ts`：`client_error` + `trackClientError`（100 字符截断、同签名去重、每会话 10 条上限）
- [x] `components/error-reporter.tsx`：window error + unhandledrejection（仅生产构建，忽略扩展脚本与资源加载错误），挂根布局
- [x] `app/error.tsx`、`MiniGamePlayer`、`Comment` catch 接入上报
- [x] 测试：`site-common/tests/ga-events.test.ts`、`app/tests/components/error-reporter.test.tsx`
- [x] 文档：DEV_NOTE「统计与埋点」、docs/clarity-inspection.md、本节
- [x] 部署完成（2026-11-30），线上验证上报链路：dataLayer 收到 client_error、GA4 收集请求确认；受控 smoke test 已记录在 #37
- [x] GA4 后台注册自定义维度（error_type/error_message/error_source/error_context，muistory 属性「自定义设置」）
- [ ] 观察一周：无新增 script error 则关闭 #37；再出现时按 GA4 `client_error` 的 message/source 定位

## 死点击治理（issue #31）

背景：11-22 Clarity 死点击 50%（3/6 会话），推断「移动端水合前点击被吞 + 静态元素误认可交互」。复核结论：公开 CTA 全是原生 Link，水合被吞不成立；真实慢路径是匿名访客点「开始创作」进入客户端守卫的 /my，要等水合 + session + 客户端跳转。修复已随 0e5f3c3 部署（2026-11-30），issue 保持 open 等下一轮巡检数据复核。

- [x] 新增 `src/lib/my-auth-guard.ts` + middleware matcher `/my/:path*`，无 cookie 直接 307 到 `/sign-in?redirect=...`
- [x] 新增 `NavigationProgress` 组件（globals.css keyframes），挂到根布局
- [x] Hero/Cta/Footer CTA 加 active 态
- [x] VariableIndicator / FloatingVariablePanel 只读化
- [x] `tests/lib/my-auth-guard.test.ts` + 回归测试
- [x] 更新 docs/clarity-inspection.md、DEV_NOTE.md
- [ ] 下一轮巡检复核「连点 2–3 次」是否消失，然后关闭 #31 并清理本节

## OTP 登录 + 用户封禁 + NSFW 发布审查

背景：发现用户创建 NSFW 内容。用邮箱 OTP 替换密码登录（邮箱可达 = 可封禁锚点），补用户封禁能力，发布动作加内容审查。决策：OTP 完全替换密码但 root 保留密码后门；管理员手动上架跳过审查；图片 vision 审查/举报功能/一次性邮箱域名黑名单列为后续 TODO。

### 阶段 1：用户封禁

- [x] 0016_user_ban.sql 迁移（banned / banned_at / ban_reason）
- [x] schema.ts user 表补字段
- [x] admin users PUT 支持 banned（root+admin 可操作，禁封 root，级联清 session，可选 shadowban 其游戏）
- [x] UsersTable/UserFormModal 封禁 UI，移除重置密码入口与 password 路由

### 阶段 2：OTP 登录

- [x] auth-config.ts：emailOTP 插件（发码回调含 banned 拦截）、hooks.before 拦截密码登录（仅 root 放行）、rateLimit（database）、移除 sendResetPassword / sendOnSignUp
- [x] databaseHooks.session.create.before 封禁兜底
- [x] auth-client.ts 注册 emailOTPClient
- [x] sign-in 页面改 OTP 两步表单（管理员密码入口保留），GA4 统一 trackLogin
- [x] i18n zh/en auth 段重写；invite 接口兼容确认

### 阶段 3：NSFW 发布审查

- [x] content-moderation.ts：违禁词快筛 + LLM 审查（JSON verdict，fail-open）
- [x] 接入 PUT /api/cms/games/[id]（发布跃迁 / 已发布改文）与 MCP updateGameMeta
- [x] POST /api/admin/games/[slug]/moderate + admin 列表审查按钮 + scripts/audit-published-games.ts

### 阶段 4：回归与收尾

- [x] vitest：审查逻辑单测 + 封禁 API 测试
- [x] TODO.md 补后续项；DEV_NOTE.md 记 emailOTP 集成要点
- [x] format / typecheck / build / 本地迁移 + 冒烟
- [x] 分阶段提交（封禁 / OTP / 审查）后压平
