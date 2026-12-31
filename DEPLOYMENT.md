# DEPLOYMENT

所有可独立部署的单元都基于 [OpenNext](https://opennext.js.org/cloudflare)（Next.js 应用）或原生 Wrangler（Worker），部署到 Cloudflare Workers。每个单元都有自己的 `wrangler.jsonc`，账号 ID 相同（同一个 Cloudflare 账号下的不同 Worker）。

## 可部署单元一览

| 单元 | 目录 | Worker 名称 | 说明 |
|---|---|---|---|
| 主站（创作平台/CMS） | `packages/app` | `mui-gamebook` | MuiStory 品牌，创作者写作、AI 生成、管理后台，也是游戏播放的默认站点 |

## 部署命令

在对应目录下执行：

```bash
pnpm run deploy    # 构建并直接发布为线上版本
pnpm run upload     # 构建并上传为一个新版本，不自动切流量（Cloudflare 的 gradual/版本化部署）
```

`packages/app` 的 `deploy` 脚本会先通过 `copy:assets` 把 `docs/DSL_SPEC.md` 和 `skills/` 同步到 `public/`（供站内文档与技能下载页面引用，发布后固定在 `/DSL_SPEC.md` 与 `/skills/*`），再走 OpenNext 构建 + 发布：

```json
"copy:assets": "cp ../../docs/DSL_SPEC.md ./public && rm -rf ./public/skills && cp -r ../../skills ./public",
"deploy": "pnpm run copy:assets && opennextjs-cloudflare build && opennextjs-cloudflare deploy"
```

统计数据已全部迁移到 Google Analytics（GA4）：应用内不再自建统计表和采集接口，也不需要独立定时任务 Worker。所有 Worker 已关闭 Cloudflare Observability 日志采样以控制开销，线上实时异常统一通过 `npx wrangler tail mui-gamebook` 排查。

## 环境变量与 Secrets

- `wrangler.jsonc` 里的 `vars` 字段是**非敏感**配置（模型名称、公开域名等），直接明文提交
- 敏感值（API Key、数据库密码等）通过 `wrangler secret put <NAME>` 单独设置，不出现在任何提交的文件里
- `wrangler.jsonc` 的 `secrets.required` 字段只声明 secret 的**名单**（不含真实值），这样 `wrangler types` 才能在没有本机 `.dev.vars` 的情况下也生成正确的类型；新增一个 secret 时记得同步更新这个列表
- `NEXT_PUBLIC_*` 变量比较特殊：它们在构建期被 Next.js 静态替换进产物，Workers 运行时的 env 绑定对它们不起作用；部署前要确保构建环境（本地 `.env` 或 CI 变量）里已经填好，参考 `.env.example`

## 数据库迁移

- **作者主页**：依赖 `0020_author_profiles.sql`。先执行迁移，核对已有作品的账号均有唯一短码，再发布代码。迁移新增作者表和作品创建、归属变更触发器，不更改历史归属。头像上传使用现有 `IMAGES`、`ASSETS_BUCKET` 和 `ASSETS_PUBLIC_DOMAIN`。回退应用时保留表和触发器，避免已分享的链接失效。
- **作品语言与三语路由**：依赖 `0019_game_language.sql`（新增 `Games.language` 与索引），生产发布前必须先执行远程迁移，再部署新 Worker 代码。
- **用户封禁与 OTP 数据库限速**：依赖 `0016_user_ban.sql` 与 `0017` / `0018` `RateLimit` 表迁移；先跑迁移再发布认证代码，否则 `rateLimit.storage: 'database'` 会因缺表报错。
- **站方素材协助**：需要先应用 `0011_media_assistance.sql` 与 `0013_media_assistance_system_enroll.sql`，再上线应用代码。迁移为历史作品新增默认关闭的授权状态，并建立内容版本触发器和素材任务表。生成器仍在本地运行，无需新增云端 cron 或 AI 密钥；使用现有 D1/R2 绑定。

```bash
cd packages/app
pnpm run db:migrate:local    # 本地 D1
pnpm run db:migrate:remote   # 远程 D1，谨慎执行
```

`0015_drop_self_analytics.sql` 会删除已下线的自建统计表。执行顺序：先部署不再写入统计的代码，再跑这个迁移，避免旧版本在删表后继续写入。

## Cloudflare 绑定类型

部署前如果改过 `wrangler.jsonc` 的绑定（新增 D1/R2 等），记得重新生成类型声明：

```bash
pnpm run cf-typegen
```

详见 [TESTING.md](TESTING.md) 里关于 `cloudflare-env.d.ts` 的说明。

## Stripe 订阅（stripe-subscription）

上线订阅前在 Stripe Dashboard 完成：

1. 建 Product（建议两个：Pro / Pro+）和 4 个 Recurring Price：
   - `basic` 月付 $9.98、年付 $99.98
   - `pro` 月付 $19.98、年付 $199.98
2. 创建 **Restricted API Key**（推荐，权限含 Customers / Subscriptions / Checkout Sessions / Billing Portal），配置 secret：
   - `wrangler secret put STRIPE_SECRET_KEY`
   - `wrangler secret put STRIPE_WEBHOOK_SECRET`（Webhook 端点的 signing secret）
3. 在 `wrangler.jsonc` vars（或 Dashboard vars）填入四个 Price ID 后重新 `pnpm --filter @mui-gamebook/app run cf-typegen`：
   - `STRIPE_PRICE_BASIC_MONTHLY`
   - `STRIPE_PRICE_BASIC_YEARLY`
   - `STRIPE_PRICE_PRO_MONTHLY`
   - `STRIPE_PRICE_PRO_YEARLY`
4. 配置 Webhook 端点：`https://muistory.com/api/stripe/webhook`，事件：
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.paid`
   - `invoice.payment_failed`
5. Customer Portal 打开「取消订阅 / 更新支付方式」；升级降级 v1 不做站内 UI。
6. 迁移数据库：`pnpm --filter @mui-gamebook/app run db:migrate:remote`（含 `0005_stripe_billing.sql`）。
