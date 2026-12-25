TODO
====

- **编辑器首屏 JS 进一步拆分**（2026-11-30 #38 已把 MDEditor/聊天/导入器移出首屏）：story 与 flowchart 视图级拆分，需要把 nodes/edges 状态迁进 zustand store、把 `useReactFlow` 的 addScene/layout 移入 flowchart 视图，之后 TipTap 与 React Flow 可按 tab 懒加载（当前两者都常驻首屏，最大 chunk 仍 ~1.04MB）
- **性能回归基线**：编辑器 `/my/edit` 无 Lighthouse CI/PSI 自动化，移动端包体积与 hydration 只能手工量；建议接 `@next/bundle-analyzer` 或构建后从 client-reference-manifest 汇总各路由 initial bytes 做阈值检查
- **NSFW 治理后续**（2026-11-22 已落地 OTP 登录、用户封禁、发布审查，见 DEV_NOTE「OTP 登录与用户封禁」）：
  - 图片 vision 审查：上传接口与 AI 生图无内容审查，需接多模态模型过一遍（成本与延迟待评估）
  - 播放页举报按钮：服务条款已承诺举报机制，目前只有 mailto；需要 GameReports 表 + admin 处理列表
  - 一次性邮箱域名黑名单：OTP 登录后仍可用新邮箱换号注册，可加常见一次性邮箱域名拦截
  - 存量已发布作品跑一遍 `scripts/audit-published-games.ts`（ADMIN_PASSWORD 由本机提供）
- **DSL v2 可选跟进**（Phase 0-3 与 D1 清洗均已完成，见 `docs/DSL_V2_DESIGN.md` 与 WIP.md 归档）：
  - （可选）dream-of-modern-city 的 MBTI 分流场景改写为块级重定向，作为 `->` 语法的官方示范
  - 素材产物 sidecar 化与 i18n：方向设计见 `docs/DSL_V2_DESIGN.md` §8，未排期
- 选项倒计时（基于 DSL v2 的未知子句透传机制实现——`(timer: 10)` 已能原样透传，只需运行时消费）
- 许愿墙
- **创作者端多语言（二期）**：公开页已升级为 `zh` / `en` / `ja` URL 前缀三语架构（2026-12），个人中心 `/my/*`、编辑器与 `/admin/*` 仍为中文界面，后续按需补齐多语言。
- 更多的变量展示图标选项
- STT 转写功能实现：目前只有配置（provider + 模型字段），`AiProvider` 接口没有 transcribe 方法、也没有调用路由；做语音输入时要一并补 provider 实现与消费方
- MiMo ASR 模型 ID 待确认：`mimoSttModel` 默认填的是 `mimo-v2.5-asr`，需按官方文档/实际调用核实后订正
- Veo/Sora 视频生成完成后的下载步骤不经过 AI Gateway，仍需真实 `GOOGLE_API_KEY`/`OPENAI_API_KEY`（见 DEV_NOTE「已知缺口」），影响面小但应找方案统一
- MiMo TTS 用真实 key 冒烟验证：协议细节（尤其 `MIMO_VOICES` 预置音色 ID）来自第三方文档交叉核对，官方站点抓不到原始文档，需要实际调用确认无误——已加 `pnpm smoke:mimo-tts`（`packages/asset-generator`）脚本，本地配好 `MIMO_API_KEY` 后跑一下、听感确认 9 个音色（尤其冰糖/茉莉/苏打/白桦这 4 个）互相区分得开即可勾掉本条；这也是按角色分音色有声书功能（见 DEV_NOTE.md「有声书生成」）成立的前提
