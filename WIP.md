# WIP

## 死点击治理（issue #31）

背景：11-22 Clarity 死点击 50%（3/6 会话），推断「移动端水合前点击被吞 + 静态元素误认可交互」。复核结论：公开 CTA 全是原生 Link，水合被吞不成立；真实慢路径是匿名访客点「开始创作」进入客户端守卫的 /my，要等水合 + session + 客户端跳转。修复已随 0e5f3c3 部署（2026-11-30），issue 保持 open 等下一轮巡检数据复核。

- [x] 新增 `src/lib/my-auth-guard.ts` + middleware matcher `/my/:path*`，无 cookie 直接 307 到 `/sign-in?redirect=...`
- [x] 新增 `NavigationProgress` 组件（globals.css keyframes），挂到根布局
- [x] Hero/Cta/Footer CTA 加 active 态
- [x] VariableIndicator / FloatingVariablePanel 只读化
- [x] `tests/lib/my-auth-guard.test.ts` + 回归测试
- [x] 更新 docs/clarity-inspection.md、DEV_NOTE.md
- [ ] 下一轮巡检复核「连点 2–3 次」是否消失，然后关闭 #31 并清理本节

## 登录后回跳与 dashboard 被弹回（issue #35）

背景：Clarity 回放 1fzjqy4（UAE / Edge PC）OTP 登录后始终进不了控制面板。核对代码确认两段机制：① Header「登录」`href="/sign-in"` 不带 `redirect`，`getSafeRedirect` 回退 `/`，登录成功必然回首页；② 登录成功同 tick 连调 `router.push` + `router.refresh`，而 better-auth 的 session 信号延迟 10ms 投递，`(my)/my/layout` 客户端守卫可能拿旧匿名 atom 把人推回登录页。11-30 上线的 #31 中间件只覆盖「无 cookie」，不覆盖这一层。

- [x] `sign-in-redirect.ts`：默认落地页改 `/my/dashboard`，新增 `redirectAfterSignIn`（整页 `location.replace`），拒绝含 `\` 的 redirect
- [x] `sign-in/page.tsx`：OTP 与 root 密码成功分支改整页跳转，移除 push + refresh
- [x] 更新 getSafeRedirect 用例 + 新增 sign-in 页面用例（断言不再走客户端路由）
- [x] 本地冒烟 / test / typecheck / build
- [x] 8aa12ea 已推送 master 并自动部署，线上冒烟：/my/dashboard 匿名 307、首页 CTA 落到带 redirect 的登录页、新 chunk 确认 location.replace + /my/dashboard
- [ ] 线上真实 OTP 登录验收（用户真实邮箱，确认落在控制面板且刷新/返回不再被弹走；GA4 实时确认 login 事件仍到达）
- [ ] Clarity 复核「登录 → 开始创作 → 回首页」链路消失后关闭 #35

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
