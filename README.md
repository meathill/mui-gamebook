# MUI Gamebook：AI 驱动的互动小说平台

## 项目概览

MUI Gamebook 是一个创新的平台，旨在创建、游玩和分发由 AI 辅助的互动小说游戏（也常被称为视觉小说或文字冒险游戏）。它利用一种类似 Markdown 的自定义领域特定语言（DSL），为故事创作者和玩家提供一个强大而直观的生态系统。

**在线体验**: [muistory.com](https://muistory.com)

## 核心功能

### 🎨 AI 辅助创作
- **零代码门槛**：用自然语言描述创意，AI 自动生成完整剧本
- **AI Chatbot 全天候辅助**：24 小时智能助手，随时优化剧情、修改细节
- **按模态解耦的多模型**：文本默认 OpenCode Go / DeepSeek，生图与视频默认 Google Gemini，语音合成默认小米 MiMo，经 Cloudflare AI Gateway 统一调度

### 🎮 丰富的互动体验
- **变量系统**：好感度、物品、属性等多种变量类型，创造真正的分支剧情
- **小游戏嵌入**：AI 自动生成互动小游戏（解谜、战斗等）
- **多媒体支持**：AI 生成图片、语音，打造沉浸式阅读体验
- **结局评分与评价**：玩家可为作品打分留言，创作者可管理评价（隐藏/置顶）

### 🌐 跨平台发布
- **一键发布到 Web**：响应式设计适配各种设备
- **PWA 支持**：像原生 App 一样使用
- **云端存储**：游戏进度跨设备同步

## 页面结构

公开页面统一支持三语 URL 前缀（`zh` 默认无前缀，`/en/*` 与 `/ja/*` 分别为英文、日文版本）：

| 路径 | 描述 |
|------|------|
| `/` | 首页：展示最新游戏、产品特色和 FAQ |
| `/games`、`/games/l/[lang]` | 全部剧本列表，支持分页与按作品语言筛选 |
| `/play/[slug]` | 游戏详情、作者名片和播放页面 |
| `/play/[slug]/listen` | 独立分角色有声书听书页（支持目录跳转、逐句文稿同步、倍速与连播） |
| `/authors/[code]` | 作者主页和公开作品集，首次发布后自动开放，改笔名时地址不变 |
| `/tags` | 标签浏览 |
| `/interactive-fiction` | 互动小说主题页 |
| `/how-to-play` | 玩法指南 |
| `/create` | 创作指南 |
| `/blog` | 博客（内容来自统一生态 MuiCV CMS，经 Cloudflare Service Binding 直连与 ISR 缓存） |
| `/pricing` | 定价与套餐 |
| `/skills` | Agent Skills 介绍 |
| `/open` | 开放数据与开发者信息 |
| `/my` | 个人中心：我的作品、API Key、设置 |
| `/my/author` | 编辑笔名、头像、简介和最多 3 个外链，预览作者名片 |
| `/admin` | 管理后台入口 |
| `/sign-in` | 登录页面 |
| `/preview/[slug]` | 作者预览未发布作品（noindex，不参与缓存） |
| `/privacy`、`/terms`、`/contact` | 隐私政策、服务条款、联系我们 |

## 技术栈

### 前端
- **Next.js 16** + React 19
- **Tailwind CSS v4** + coss ui / Radix Primitives + Phosphor Icons
- **next-intl** 三语国际化（`zh` / `en` / `ja`）

### 后端
- **Cloudflare Workers** + **D1 数据库**
- **Better-Auth** 认证
- **Drizzle ORM**

### AI 集成
- 文本生成：默认 OpenCode Go（DeepSeek），可选 MiMo、Claude、Gemini、OpenAI
- 图像/视频生成：默认 Google Gemini（GenAI）
- 语音合成：默认小米 MiMo，可选 Google / OpenAI
- 真实密钥统一托管在 Cloudflare AI Gateway（BYOK），应用侧不持有各 provider 的 key

### 工具链与生态
- **[@roudanio/cli](https://www.npmjs.com/package/@roudanio/cli)**：创作者本地开发工具链（短别名 `mgb`），支持本地 AST 静态体检、SSE 热重载即时 Web 预览、Mermaid 拓扑图与一键云端同步
- **Agent Skills**：提供标准化的 AI 创作者技能套件，支持通过 `npx skills add meathill/mui-gamebook` 一键安装到任意 Agent
- **@roudanio/parser**：DSL 编译器与解析器
- **@mui-gamebook/asset-generator**：素材批量生成

## 产品设计：四大核心模块

### 1. 游戏语言基础
平台的核心是建立在一种自定义的领域特定语言（DSL）之上。这种语言利用扩展的 Markdown 语法，允许作者定义游戏流程、叙事文本、图片、音频、视频、选项以及管理全局游戏状态。

### 2. 直观的游戏编辑器（GUI）
用户友好的图形用户界面（GUI）编辑器。可视化工具管理场景、选项、状态和 AI 生成参数，让非程序员也能轻松参与游戏开发。

### 3. AI 辅助内容生成与人工策划
利用人工智能将现有的文学作品或原始故事构思转化为可玩的游戏。AI 生成之后，人类编辑将策划、优化和完善 AI 制作的内容。

### 4. 可部署的独立游戏包
将已完成游戏导出为简单、独立且易于部署的单机游戏包。

## 开发环境设置

本项目完全基于 Cloudflare D1 数据库运行。

### 1. 安装依赖

```bash
pnpm install
```

### 2. 数据库初始化

```bash
# 创建数据库（如果尚未创建）
# wrangler d1 create mui-gamebook

# 执行 migrations/ 下的全部迁移（按文件名顺序应用，含 0020_author_profiles.sql）
pnpm --filter @mui-gamebook/app run db:migrate:local

# 修改 schema 后重新生成迁移
pnpm --filter=@mui-gamebook/app exec drizzle-kit generate
```

### 3. 本地开发

```bash
# 主站（localhost:3020）
pnpm --filter @mui-gamebook/app run dev
```

### 4. 用户系统初始化

本项目采用邀请制用户系统。首次运行时需要手动初始化管理员账户：

```bash
curl -X POST http://localhost:3020/api/admin/invite \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-secure-admin-secret" \
  -d '{"email": "admin@example.com", "password": "yourpassword", "name": "Admin"}'
```

## 小游戏系统

平台支持在游戏场景中嵌入互动小游戏。

**特点：**
- 由 AI 自动生成简单的 JavaScript 小游戏
- 支持点击、记忆、反应等多种游戏类型
- 小游戏可读取和修改游戏变量
- 根据小游戏结果跳转到不同场景

**DSL 语法示例：**

```markdown
# quidditch_match

魁地奇比赛开始了！

\`\`\`yaml
minigame:
  prompt: 创建一个点击金色飞贼的游戏，10秒内点击10次即可获胜
  variables:
    snitch_caught: 捕获的飞贼数量
\`\`\`

* [查看结果] -> win (if: snitch_caught >= 10)
* [查看结果] -> lose (if: snitch_caught < 10)
```

详细的 DSL 规范请参阅 [DSL_SPEC.md](./docs/DSL_SPEC.md)。

## 🛠️ 本地 CLI 与 Agent Skills

### 1. 官方开发者 CLI (`@roudanio/cli`)

```bash
# 全局安装，获得简短命令 mgb
npm install -g @roudanio/cli

# 或免安装直接调用
npx @roudanio/cli <command>

# 常用命令
mgb init story.md        # 初始化起步互动小说模版
mgb preview story.md     # 启动本地 Web 即时热预览 (localhost:3456)
mgb validate story.md    # 编译器级 0 幻觉静态排查死局与变量语法
mgb graph story.md       # 导出剧情分支拓扑 Mermaid 流程图
mgb login                # 浏览器联动认证登录云端
mgb push story.md        # 前置体检拦截并安全同步到 muistory.com
```

### 2. 一键安装 Agent Skills

通过官方标准 Skill 管理器一键安装至任意 AI Agent（Antigravity、Claude Code、Cursor、Windsurf 等）：

```bash
# 列出本项目提供的全部 6 个标准创作与运维技能
npx skills add meathill/mui-gamebook --list

# 一键安装全部技能到当前项目或全局
npx skills add meathill/mui-gamebook

# 指定安装某个技能 (如创作主流程)
npx skills add meathill/mui-gamebook --skill mui-gamebook-create-game
```

## IP 版权保护 (Story Protocol)

平台集成了 Story Protocol，允许创作者将作品注册为区块链上的 IP Asset。

**特点：**
- 在区块链上永久记录作品版权
- 自动铸造代表作品的 NFT
- 元数据存储在 IPFS 上

**环境变量配置：**

```bash
STORY_PRIVATE_KEY=0x...
PINATA_JWT=eyJ...
```

## 运行测试

```bash
pnpm test
```

## 构建与部署

根目录没有统一的 build 脚本，各可部署单元在自己的目录里构建和发布：

```bash
pnpm --filter @mui-gamebook/app run build   # 主站构建
pnpm --filter @mui-gamebook/app run deploy  # 主站构建并发布
```

详见 [DEPLOYMENT.md](./DEPLOYMENT.md)。

## 许可证

MIT
