# Clarity 巡检指南

用 Microsoft Clarity 回放 + 洞察数据发现产品体验问题的方法。**巡检只负责发现和记录问题：发现问题开 GitHub issue，不在巡检过程中顺手改代码。**

## 项目与访问

- 后台：<https://clarity.microsoft.com/projects/view/zh74gh2cce/dashboard>（项目名 MuiStory）
- 前端集成：`packages/app/src/components/Clarity.tsx`，构建期变量 `NEXT_PUBLIC_CLARITY_ID`
- Clarity 自动采集点击/滚动/路由，无需埋点；数据有延迟，新版本上线后约几分钟到数十分钟开始出现新数据

## 巡检流程

**节奏（2026-12-04 起，与 clarity-behavior-audit skill 一致）**：
- **部署后 24 小时内**做完整巡检（水合回归、INP 尖峰、缓存行为变化几乎都出现在部署后）
- **每周一次**趋势巡检（Dead/Rage/Quick back 构成、CWV 分地区、JS 错误分类）
- 稳定期**不做日检逐条回放**（低产），每天瞄一眼 Rage / JS 错误比例即可
- 巡检前先查部署：`git log --oneline -8` 对照最后一次代码提交；**没有部署就没有新 bug**，指标波动默认归因流量构成
- **部署后 24h 巡检先跑 `pnpm run audit:cwv`**（`scripts/audit-cwv.ts`）：对 `/`、`/games`、`/play/zhumadian-exorcist`、`/pricing`、`/blog` 跑 Mobile Lighthouse（4x CPU + Slow 4G），阈值 CLS≤0.1 / TBT≤200ms / Tasks≤3000，输出 Score/FCP/LCP/TBT/CLS/Tasks/DocKB 对照表——低流量期比 Clarity RUM 更可靠的回归基线；**单次 Tasks WARN 先单页复测**（`--routes /pricing`）排除抖动再判疑（2026-12-21 /pricing 首跑 8424 WARN → 复测 1045 OK）
- **自动巡检已配置（2026-12-14）**：每周一 10:00 自动执行本流程（ZCode automation `automation-6da102c5`，含部署检查、看板判读、异常开 issue、基线表更新与文档提交）。依据：真实会话约 8/天（3 天窗口 23 会话、22 bot 排除），周度趋势巡检与用户量匹配；部署后仍按需即时巡检

### 1. 仪表盘概览（Overview，默认最近 3 天）

先看四个核心指标，再看 Insights 四张卡：

| 指标 | 关注点 |
|---|---|
| Sessions / Unique users | 样本量。**< 20 会话时只看绝对数，不要看百分比结论** |
| Pages per session | 是否有人在浏览站内链路 |
| Scroll depth | 首屏内容是否被消费 |
| Active time | 2.9/5.5 min 这类"活跃/总时长"比例，反映 tab 切换频繁度 |

Insights：Rage clicks / **Dead clicks** / Excessive scrolling / **Quick backs**。
另外看 Performance（LCP/INP/CLS）、Top pages、Referrers、Browsers、JS errors。

### 2. 洞察下钻

- 左侧导航（折叠在 Dashboards 下）有 Rage clicks / Dead clicks / Quick backs / Clicked text / JavaScript errors 明细页
- 数据少时明细页信息有限，直接跳到回放看过程

### 3. 回放分析（Recordings）

- 列表按 `Entry / Exit / Duration / Clicks / Pages / User ID` 快速筛选可疑会话：**时长极短 + 点击多 + 页面多 = 卡壳**；**时长长 + 点击多 = 最丰富的行为样本**
- 打开回放 → `Event timeline` 打开事件时间线，按页面分组读事件，重建用户行为链
- **工具提示**：Clarity SPA 偶发交互失效（卡片/按钮点击全部无响应，但页面仍渲染）。先 `tab.reload()` 刷新，再点击即可恢复——不要误判为页面结构变化。**止损线**：reload + dispatch click + 坐标点击累计 2 次尝试仍打不开 Event timeline 就停手，记录会话 ID（用户 ID/时长/点击/页面/入口出口）标注「待人工查看」——2026-11-27~12-01 该播放器曾连续四轮无法自动化打开，属平台侧问题，不要继续消耗巡检时间
- **热力图排行面板**：IAB 紧凑布局下没有 `Ranked by most clicks` 面板，只有 "no clicks found" 文本提示，且无法完全验证 URL 正则是否命中页面——元素级结论置信度有限，需要确证时用桌面全屏浏览器打开。URL 参数：`heatmaps?date=Last%203%20days&heatmapDeviceType=0&heatmapType=3&URL=2%3B6%3B<encodeURIComponent(regex)>`（heatmapType: 0=全部点击 3=死点击）

### 4. 代码验证

时间线事件 + 代码 grep 互证后再下结论。例：回放显示"点返回游戏库 → 落地首页 → 2 秒 quick back"，再 grep `backToLibrary` 发现 `href="/"`，才能确认是链接目标错误而不是偶发行为。

## 时间线事件词汇表

| 事件 | 含义 / 判读 |
|---|---|
| `Page visit: <url>` | 页面到达（含 SSR 首屏与客户端路由）。无 click 事件时出现，通常是浏览器后退/前进（移动端手势/返回键不产生 click） |
| `Click: "<文本>"` | 点击。文本是最近的可访问名称；移动端 tap 的文本归属可能不准，不要过度相信 |
| `Dead click` | 点击后短时间内无任何页面/交互响应。两类常见：**慢导航期间无反馈**（目的地动态渲染/客户端守卫）、**静态元素被误认为可交互**。判断前先确认点击目标是不是原生 `<a href>`——本项目公开 CTA 都是 Next `Link`，水合前也能原生跳转；「水合被吞」只在 JS-only 按钮（pricing、play 标题页）上成立 |
| `Quick back click` | 进入某页后 1–2 秒内退回上一页。多半是**目标页与预期不符**（链接指向错误、内容空、加载失败） |
| `Resized page` | 移动端地址栏收起/展开、旋转；不是用户行为，忽略 |
| `Page hidden` | tab 切后台/离开，会话接近结束 |
| `Expand details` | 点开某事件的细节，可看坐标、元素、目标 URL |

## 指标解读注意

- **死点击/快速返回的百分比分母是会话数**。6 会话里 3 个死点击 = 50%，看起来吓人但绝对值只有 3
- **LCP/INP/CLS 是真实用户数据**，样本个位数时单点异常会拉爆均值；先看样本量（"from N pageviews"），再看 URL 分布
- **Bot sessions 不计入总数**（卡片上单独标注）
- Clarity 的 URL 明细、Funnels 等高级卡片在样本不足时不渲染，不要误判为故障

- **低流量期 Clarity 性能卡片会显示 No data available**（pageviews 不足）。不要依赖它做日常性能回归，改用 Lighthouse CI / PSI 跑关键页；Clarity 性能数据只作真实用户分布参考，样本 ≥20 pageviews 才判读
- **爬虫直链占比高时会话指标整体失真**：死点击/quick back 的分母被 0 点击会话撑大、pages/会话与活跃时长被拉低。判读前先用 Filters 建一个「排除直链 /play 短会话」的 segment

## 问题 → Issue 规范

巡检产出物是 issue，不是 commit。创建时遵循既有标题习惯：

```
[P?][类别] 一句话结论
```

类别示例：`[UX]`、`[Perf]`、`[SEO]`、`[调查]`。正文必须包含：

1. **背景**：巡检日期、样本量
2. **证据**：回放 ID/用户 ID + 时间线片段（带时间戳）
3. **推断**：多种可能原因，标明置信度
4. **建议方向**：下一步排查动作
5. **验收**：可观测的成功标准（Clarity 指标 / GA4 事件）

## 已沉淀的判定模式

| 现象 | 常见原因 | 验证方式 |
|---|---|---|
| 同一目标连点 2–3 次才生效 | 先查元素本身：原生 `<a href>` 水合前也会跳，连点通常是**目的地慢且无反馈**（动态页、客户端守卫、无 loading.tsx）；JS-only 按钮才是水合被吞 | 确认目标元素标签；看首个 Page visit 与点击的时间差；本地 throttle 复现 |
| 点击 → 7 秒后 Dead click | 同上，点击后无响应直到用户再点 | 看点击间隔与首个 Page visit 的时间差 |
| 点击某目标 → 1 秒内返回 → 再点同一目标 | 首次点击疑似未生效（加载慢）或落地页异常，用户重试 | 对照两次点击的目标是否相同；看重试后是否成功 |
| 反复点击标题/简介文字后 Dead click | 可点击区域过小或文字看起来可点但不可点 | 对照页面实现，检查点击热区是否覆盖用户直觉目标 |
| 进入详情页 → 进 /play → 2 秒内退回 | play 标题页首屏内容/CTA 与预期不符；或误点 | 对比该用户正常游玩的游戏与秒退的游戏标题页差异 |
| 点击静态图形（进度条/属性条）判 Dead click | 标准进度条/属性条按约定只读，单次误点属正常噪声 | 有 hover/cursor 暗示或嵌套在可点区域时才需要修；若同一目标 3 秒内连点 ≥3 次，说明用户期待交互或 HUD 误触，记录并评估移动端折叠（#40 变量条实例），不要按纯噪声直接略过 |
| 编辑器页死点击集中在工具栏/侧栏/弹窗附近 | 移动端没有编辑器布局：侧栏 288px + AI 面板 320px 默认打开挤占编辑区、图标按钮 26–30px、自动弹出的导入器遮罩不可关闭（#38，2026-11-30 修复） | 量编辑区实际宽度与按钮命中矩形；小屏走抽屉 + ≥40px 目标 + 遮罩可关闭 |
| 进入页面 1–2 秒内退回 | 链接目标错误 / 页面内容不符预期 | 回放定位点击元素 → 查该链接 href |
| 列表 → 详情 → 返回，每次停留 3–8 秒，反复多次 | 用户在快速筛选内容；详情页决策信息不足或缺直接开玩入口 | 看详情页均值停留与详情→游玩的转化率 |
| 每页停留 1–20 秒 + 连续 quick back，按导航顺序遍历全站 | **全站快速评估型用户**（调研/比价/测评），非缺陷 | 看是否按 nav 顺序访问多个营销页；停留短但每页都有点击 |
| 长时间停留（>3min）+ 0 点击 | 页面未就绪/不可交互（重组件、移动端水合慢），或用户挂后台 | 看 active time 与页面类型；对比同页其他会话；优先查重页面（编辑器）的移动端性能 |
| Smart events 的 Login 数为 0，但存在带交互的 /my/dashboard 会话 | Login 事件绑定在「点击登录元素」而非真实鉴权成功，指标不可信 | 以「/my/dashboard 或 /my/edit 出现带点击的会话」作为登录成功的真实信号 |
| 同地区 + 同浏览器 + 时长高度一致的批量直链 /play，全部 0 点击 | 可执行 JS 的爬虫/AI 链接预览，不是真实用户 | 按时长分布与地区一致性识别；统计落地转化时剔除 |
| 同一短链来源（t.co 等）多个会话长停留 0 点击 | 社交访客认真读但无下一步动作，或挂后台 | 用 GA4 按 source 拆分对比；回放确认是否挂后台 |
| 单会话点击密度极高（约 14 点击/页）并触发 Rage clicks | 某页面的按钮/卡片反复点不动或反馈缺失 | 用 Rage clicks 卡片内「Set as filter and go to recordings」直接定位会话；按入口/出口缩小页面范围，优先查图标按钮密集的列表页 |
| 死点击与「选中文本」事件高频同现 | 用户在用翻译扩展划词（外语用户读中文内容），mouseup 被记为死点击；或点击卡片描述/空白等非链接区域 | 先确认无遮罩层；对照线上实测卡片可点击区域（封面/标题是链接，描述/空白不是）；同类会话多时考虑整卡可点 |
| 回放 DOM 里元素显示 0×0 / 不可见 | **回放渲染失真**，不能直接当结论 | 对照线上同 viewport 实测再判断（2026-12-01 头部导航回放 0×0、线上全部正常） |
| Rage clicks 在不同用户/国家于同一页面反复出现 | 该页面存在稳定死区（如卡片描述/空白非链接），不是个体行为 | 用 rage 卡过滤对比多个会话的入口/出口是否同页；连续 ≥2 个用户复现即可立项修复 |
| Rage 会话在元素级热力图里找不到对应 dead click | **点击有响应但反馈慢（连点等待）**，与 INP 长任务相关，不是死区 | 先看该时段 INP；用 rageClickCount=1 过滤看时间线是连击有效元素还是点了不动；热力图排行空则降级观察 |
| 同一 URL 反复出现且无点击 | 移动端返回键/手势后退 | 无 click 事件 + 相邻 Page visit 成对出现 |
| 时长 ≤1s + 0 点击 + 1 页面 | **可执行 JS 的爬虫/链接预览**（Clarity 未必标为 bot），或极快 bounce | 看入口 URL 是否分散、是否有 referrer；占比高时先剔除再算转化率 |
| 登录成功后访问 /my/dashboard 被弹回首页 | ① 登录入口（Header/Pricing 免费档）的 `/sign-in` 不带 `redirect`，回退首页是确定行为；② 登录成功 `router.push` + `router.refresh` 同 tick 连调，session atom 尚有 10ms 延迟投递，客户端守卫可能把人推回登录页（#35，已修） | 看登录入口 href 有没有 `redirect`；无点击的 Page visit 才是程序跳转。已改为整页跳转 + 默认落地 `/my/dashboard`，复现时确认是否仍出现 |
| JavaScript errors 卡片显示 100% script error | 跨域脚本抛错且无 CORS 头，浏览器不提供堆栈 | 点卡片内「Recordings」按钮过滤出对应会话，看错误所在页面；2026-11 起已自建 `window.onerror` 上报（GA4 `client_error`），先用它拿 message/来源，再回 Clarity 找同页会话 |

**定位 JS 错误会话的快捷方式**：JavaScript errors 卡片 → 卡片内 `Recordings` 按钮 → 会话列表被过滤（URL 带 `ScriptErrorText` 参数）→ 打开会话看 Event timeline 的按页面事件分组（如 `Visited: /play/xxx  01:11  Events: 16 Click / 3 JavaScript error`），可精确定位到出错页面与时间窗。

**自建前端错误上报（2026-11 起，issue #37）**：页面已通过 `components/error-reporter.tsx` 监听 `window.onerror` / `unhandledrejection`，React 错误边界与小游戏/评论区 catch 也接入同一函数，统一发 GA4 `client_error` 事件。

- 查询：GA4 → 报告 → 实时（或事件报告）筛 `client_error`；参数 `error_type`（window/unhandledrejection/react/caught）、`error_message`、`error_source`、`error_context` 已在「管理 > 数据显示 > 自定义设置」（2026-11-30 注册，24–48h 生效）中登记为自定义维度，可直接在常规报告里分组；新增参数时同样要先登记。
- 判读：`error_source` 为空 + message 为 `Script error.` → 仍是跨域无 CORS 的第三方脚本（GA4、Clarity、Turnstile、Google 登录）；`error_type=caught` + `error_context=comment-init` → 同源自托管评论区加载、授权或初始化失败；`error_context=minigame-load` → 小游戏代码加载或执行失败。
- 上报器有会话去重（同签名只报一次）与每会话 10 条上限；不要用它统计错误总量，只用它定位来源与 message。

## 巡检基线记录

每次巡检结束追加一行，用于判断趋势（窗口均为"最近 3 天"）：

| 日期 | 会话/用户 | pages/会话 | 死点击 | quick back | LCP | INP | CLS | 备注 |
|---|---|---|---|---|---|---|---|---|
| 2026-11-22 | 6 / 5 | 5 | 50%（3） | 33%（2） | 28 s | 140 ms | 0.038 | 基线 |
| 2026-11-24 | 19 / 17 | 3 | 15.8%（3） | 26%（5） | 4.4 s | 210 ms | 0.001 | 流量 3 倍 |
| 2026-11-25 | 18→31 / 15→26 | 3.44 | 5.6%→12.9% | 33%→35.5% | 2.3→2.5 s | 140→210 ms | 0.025 | 日内两次读数；首次出现 3 个 JS 错误 |
| 2026-11-27 | 23→29 / 22→28 | 3.30→4.03 | 21.7%→20.7% | 34.8%→34.5% | 3.9→2.5 s | **540 ms（poor）** | 0.11→0.088 | 移动端占比 ~30%；INP 连续两轮 poor；JS 错误无新增；首次出现编辑器会话 |
| 2026-11-28 | 31 / 30 | 3.35 | 12.9%（4） | 22.6%（7） | 3.9 s | **190 ms（good）** | 0.24 | JS 错误归零；INP 恢复、CLS 恶化；新来源 t.co（X/Twitter）；33 bot 会话被排除 |
| 2026-11-30 | 24 / 23 | **1.83** | 4.17%（1） | 8.33%（2） | 无数据 | 无数据 | 无数据 | 爬虫直链成会话主力（29 bot 被排除 + 约 10 个 JS 爬虫会话），真实用户个位数；性能卡片无数据 |
| 2026-12-01 | 34 / 32 | 1.94 | 8.82%（3） | 17.65%（6） | 3.3 s | 100 ms | 0 | **首次愤怒点击（1 会话）**；38 bot 被排除；性能 4 pageviews（LCP 3.3s 唯一待改进） |
| 2026-12-01（二读） | 29 / 28 | 2.07 | 10.34%（3） | 20.69%（6） | 3.3 s | 100 ms | 0 | t.co 滚出窗口；rage 同会话仍在窗口内；深挖定位 /games 连续死点击 |
| 2026-12-02 | 33 / 31 | 2.52 | 12.12%（4） | 24.24%（8） | 3.3 s | **3.4K ms（poor）** | 0.001 | **Rage 在 /games 复现（第二个用户，新加坡）**；新来源 baidu；INP 极端慢交互 |
| 2026-12-04 | 39 / 35 | 2.79 | 7.69%（3） | 17.95%（7） | 3.3 s | 290 ms | **0.29（poor）** | Rage 降至 1 会话；**/games 与首页死点击热力图无记录 → #31 降级待观察**；CLS 恶化（无部署，归因流量构成）；新来源 doubao（豆包） |
| 2026-12-11 | 115 / 112（11-30 22:00 起，排除 69 bot） | 2.30 | 8.70%（10） | 19.13%（22） | 未读 | 290 ms | **0.29（poor）** | 窗口 11-30 22:00 起（42 PV）；JS errors 0（#37 关闭）；rage 3 会话（/games 移动端连点、分页「下一页」连点）；`/my/edit` 0 会话 |
| 2026-12-14 | 20 / 20 | 1.90 | 5%（1） | 10%（2） | 0.68 s\* | 160 ms | 0.001 | 17 bot 被排除；**#31 验收关闭**：7 天窗口 65 会话仅 2 个死点击（3.1%）、rage 0，CTA 单次点击直达登录（p4gk5s），剩余死点击均为静态元素（英雄区文字、播放器变量条）→ #40；**#32 验收关闭**：`audit:cwv` 5 路由全 OK（Score 87–96、CLS 全 0、Tasks 666–1021），RUM 6 pageviews 100% good；\*LCP 0.68s 疑为 SPA 伪值 |
| 2026-12-21 | 25 / 21 | 2.52 | 8%（2） | 12%（3） | 无数据（RUM 样本不足） | 无数据 | 无数据 | **周度自动巡检首跑**；rage 0、JS 错误 0；死点击 2 会话为健康深度会话噪声（`i2y1tu`/`1tu9nzm`）；`audit:cwv` 4 路由 OK（Score 91–99、CLS 全 0），`/pricing` 首跑 Tasks 8424 WARN→复测 1045 OK（单次抖动）；12-16/17 有部署（#42/#40/#41） |

判读注意：quick back 的绝对数随流量增长而增加是正常的；关注其**构成**（坏链 vs 主动抽样浏览）而不是只看百分比。2026-11-25 起流量以桌面 Chrome/Edge + 搜索引擎（bing/google）为主。

## 历史案例

- **2026-11-22**：回放发现「返回游戏库」指向 `/` 而非 `/games`（EndScreen + TitleScreen ×2），用户每次通关都要 quick back 再手动去游戏库；同时发现 my/admin 登录墙不带 `redirect`，登录后回首页丢失意图。修复 commit `381ac9f`。
- **2026-11-22**：死点击 50%、LCP 28s（n=1）、AI 直链落地 0 点击 → 记录为 issue #31 / #32 / #33，留待数据积累后复核。
- **2026-11-24**：流量 3 倍增长（19 会话，cn.bing/google 进站）。抽查 quick back 会话均为**主动抽样浏览**（游戏详情页 3–8s 进出、定价页 7s），新增回放中未再出现「返回游戏库→首页」模式，初步验证 `381ac9f`。新发现：42%（8/19）会话为 1s/0 点击（疑爬虫/预览）；游戏详情页筛选循环 → issue #34；详情页性能更新到 #32、直链落地证据补充到 #33。
- **2026-11-25**：性能全面达标（LCP 2.3s / INP 140ms / 综合 86，#32 可关闭）；死点击降至 5.6%，且全部集中在游戏详情页标题/简介文字被点（#34 证据增强）。新发现登录后访问 /my/dashboard 被弹回首页（1fzjqy4 回放，机制不明）→ issue #35。高价值样本：UAE 用户 1fzjqy4 两次会话共 25+5 点击，展示了「列表→详情→游玩→返回」完整路径与 OTP 登录流程。
- **2026-11-25（二次巡检，31 会话 / 26 用户）**：首次出现 JS 错误（3 个，100% script error），用「卡片内 Recordings 过滤」定位到唯一会话 1bo5qev：错误全部集中在**首页精选游戏 zhumadian-exorcist 游玩页**（71 秒 16 点击 + 死点击 + 快速返回）→ issue #37。登录漏斗：3 个会话止步 `/sign-in?redirect=/my/dashboard`（Submit form 3 / Login 1）→ issue #36；`/sign-in?redirect=...` 作为入口/出口 URL 出现，确认 11-22 redirect 修复生效。直链落地 /play 再 +3 例（累计 8，含 10s/13s 停留）。
- **2026-11-27**：性能三项回退（LCP 3.9s / **INP 540ms poor** / CLS 0.11），移动端占比从 ~14% 升至 ~30%，疑为低端设备 + 慢网络所致（样本 13 pageviews）→ #32。JS 错误无新增（仍是 11-25 的会话）。登录漏斗恶化：Submit form 3 / Login 0 → #36。出现 **gemini.google.com** 来源（AI 引擎推荐流量）；`/play/zhumadian-exorcist` 成为访问量最高的游玩页（3/22）。发现「全站快速评估型」用户 xn5xwa：1:51 内按导航顺序遍历 11 个页面、10 次 quick back，最后在 /create 停 8 秒离开——quick back 的高占比主要由这类浏览习惯贡献，不是坏链。
- **2026-11-27（二次读数，29 会话 / 28 用户）**：INP 仍 540ms poor（连续两轮同值，LCP/CLS 已恢复 good）；登录漏斗 Submit form 4 / Login 0，`/sign-in` 访问 7 次 → #36 升级关注。首次捕捉到创作漏斗会话：128x851（China / Edge Mobile，14:57、**137 点击、33 页面**，入口 /create）证明移动端有强创作意图；ttr4kv（ChromeMobile，/my/edit/284 **9 分钟 0 点击**后跳 sign-in?redirect）→ 新建 #38 移动端编辑器不可交互调查。`/my/edit` 首次出现，redirect 修复在编辑器守卫生效。注：本轮 Clarity 播放器无法通过自动化打开（卡片点击失效），分析基于会话元数据。
- **2026-11-27（三次巡检，深挖 128x851）**：无新增流量（29 会话持平），转为深挖上一轮打不开的会话。**首次完整记录创作全流程**：撞登录墙（sign-in?redirect=/my/dashboard）→ OTP 登录成功（8 点击/7 次输入/1 提交）→ /my/dashboard 正常 → /create 新建 → /my/edit/284 两次编辑（1:42 + **6:15、77 点击、33 次输入**）→ /play/-9449 预览往返 3 次。**两个重要修正**：① 登录实际可完成，`Login 0` 是智能事件不可信（以 /my/dashboard 带交互会话为成功信号，#36）；② 编辑器在移动端可用，ttr4kv 的 9 分钟 0 点击更可能是挂后台。**新问题**：编辑器死点击率高——/my/edit 77 点击 9 死点击（12%）、/my/games 4 点击 2 死点击（#38、#31）。另沉淀工具经验：Clarity SPA 交互失效时 reload 页面即可恢复。
- **2026-11-28**：31 会话 / 30 用户（100% 新用户），**JS 错误归零**（11-25 的 3 个已滚出窗口）；INP 从 540ms 恢复到 **190ms good**，但 **CLS 恶化到 0.24**（9 pageviews，待观察）→ #32。死点击 12.9%、quick back 22.6% 均下降。**新来源 t.co（X/Twitter）3 个会话 0 点击**，其中 1 个停留 5:06 未点击 → 新建 #39（建议发推直接链接作品页）。出现一批美国 IP 批量直链 /play（4 个会话、14–20s、0 点击、时长高度一致）→ 判定为爬虫/预览，#33 补充剔除建议。新会话 7fk67n（HK 移动端，google → /interactive-fiction → 30 点击 19 页面 → 出口 /my/dashboard）疑似又一条完整登录链路，因 Clarity 播放器无法自动化打开未验证，留待下轮。注：Clarity 播放器本轮多次刷新+坐标点击仍无法打开，UI 自动化可靠性问题加剧，必要时转人工核对。
- **2026-11-30**：24 会话 / 23 用户，**爬虫直链成为会话主力**（29 bot 被排除 + 约 10 个 US 直链 /play 的 JS 爬虫会话，真实用户个位数）。会话指标全面"变好"（死点击 4.17%、quick back 8.33%）实为分母被 0 点击会话撑大的失真；pages/会话 1.83、活跃 14 秒同样被拉低。#33 建议建「排除直链短会话」segment；#32 性能卡片无数据，改为 Lighthouse/PSI 做回归。#39 t.co 无新增（推文引流窗口已过），重申发推直链作品页。7fk67n 登录链路仍待人工验证（播放器连续三轮无法自动化打开）。**同日修正 #31 根因**：公开 CTA 均为原生 Next `Link`，无遮挡层，「水合前点击被吞」不成立；「连点 2–3 次」的真实机制是匿名点「开始创作」进入客户端守卫的 `/my/dashboard`（先渲染「加载中...」再拉 session、再客户端跳登录）+ 全站无导航反馈。已改为 middleware 无 cookie 直接 307 到 `/sign-in?redirect=...`，并加全局导航进度条与 CTA active 态；静态进度条确认只读，不作缺陷。
- **2026-11-30（#37 复查）**：用浏览器自动化在线上实操 `/play/zhumadian-exorcist`：高频点击推进剧情 50+ 步、切换 BGM、复制分享链接、打开评论弹窗、操作 Google One-Tap 与评论输入框，**未复现任何 JS 错误**（与会话窗口内零新增一致）。代码侧确认：应用 chunk 全部同源不会被抹堆栈；该页独有的跨域可执行脚本为 unpkg 的 awesome-comment/awesome-auth ESM、Google 登录 GIS、Turnstile，以及全站的 GA4 与 Clarity（`scripts.clarity.ms/0.8.79-beta/clarity.js` 为 beta 包）；小游戏节点在该作品里均未配置 url，实际不渲染。结论：原有 3 个错误最可能来自第三方脚本自身或浏览器扩展，无法稳定复现。已上线 GA4 `client_error` 自建上报（含 window error / unhandledrejection / React 边界 / 评论与小游戏 catch），后续再出现时按上面的「自建前端错误上报」一节读 message 与来源。
- **2026-11-30（#38 修复）**：代码与本地 390×844 实测确认移动端编辑器此前没有布局——侧栏 288px + AI 面板 320px 默认全开，编辑区宽度归零；ChatPanel 无关闭按钮；新建作品后自动打开的导入器遮罩点击不关闭；工具栏目标 26–30px；流程图画布高度为 0。已改为面板默认关闭 + 抽屉覆盖 + 遮罩/关闭按钮、触控目标 ≥40px、编辑器骨架（SSR 可见）、导入器遮罩可关闭，并把 MDEditor 等非首屏依赖移出首屏包（初始 JS ≈2.65MB → ≈1.69MB）。原始「9 分钟 0 点击」维持「挂后台」判断。下一轮巡检复核 `/my/edit` 死点击与会话时长后再关闭 #38。
- **2026-12-01**：34 会话 / 32 用户（38 bot 被排除，爬虫活动继续增强）。**首次出现 Rage clicks**（2.94%，1 会话），用「Rage clicks 卡片内 Set as filter」定位到 1xx0rhb（Japan / Google 来源 / 9:08 / **70 点击 5 页面**，入口 /games 出口 /skills）——点击密度约 14 次/页，指向某页按钮/卡片反复点不动，需人工看时间线（播放器连续四轮不可自动化）→ #31。性能 4 pageviews：综合 86、INP 100ms、CLS 0，仅 LCP 3.3s 待改进 → #32。新直链作品 /play/-7277（2 pageviews）→ #33。t.co 的 3 个会话即将滚出窗口。
- **2026-12-01（二读，深挖 rage 根因）**：播放器恢复可用。定位 rage 根因：同一日本用户的**前一次会话**里 `/games` 页面 **20 秒 12 点击 / 11 死点击 + 5 次选中文本**（两小时后才 rage）。排查排除遮罩层（回放 iframe 无 fixed 高层元素）；卡片封面与标题都是链接、描述/空白不是；「选中文本」与死点击同现，推断多为**翻译扩展划词** + 点非链接区域（置信度中）→ #31 建议整卡可点。**工具教训**：回放 DOM 里头部导航显示 0×0，线上 1280px 实测全部正常——回放尺寸不可直接当结论。另有健康样本 1wuuc97（HK 平板 / Google → 营销页 → 游戏库 → 连玩 3 个游戏 56 点击仅 1 死点击）；AI 推荐出现正向样本 2tgk6y（chatgpt.com → play → 2:13、7 点击、5 页面、出口 /games）→ #33。
- **2026-12-02**：33 会话 / 31 用户，pages/会话 2.52 回升。**Rage clicks 复现 6.06%（2 会话）**：新增 15yeszp（Singapore / Chrome PC / 2:10 / **52 点击 5 页面** / 入口出口都是 /games）与日本用户模式完全一致——两个不同国家、不同日期的用户都在 /games 高密度点击，**热区问题置信度大幅提升**，#31 建议升 P2（整卡可点 + 查排序筛选死区）；播放器本轮两次尝试失败未取到时间线。**INP 飙升 3.4K ms（poor，8 pageviews）**，疑与 /games 连点期间的长任务相关 → #32 建议与热区修复同批验证。新来源 **www.baidu.com**（中国搜索引擎多样化：bing/baidu/google 并存）。t.co、rage 日本会话仍在窗口内。
- **2026-12-04**：39 会话 / 35 用户。先查部署：最后一次代码部署 11-30（编辑器 #38 + client_error），之后仅文档提交——本轮所有波动归因流量构成。Rage 降至 1 会话（2.56%）、死点击 7.69%、quick back 17.95%。**元素级复核修正上轮升级**：/games（25 visits，当前第一名）与首页（24 visits）的 Dead clicks 热力图（Last 3 days 全设备）均返回「no clicks found」——日本会话的死点击已滚出窗口，新加坡 rage 无对应死点击，rage 更可能是点击反馈慢（与 INP 尖峰吻合）而非死区 → **#31 从 P2 降级为 P3 待观察**，整卡可点作为可选打磨。工具限制：紧凑布局无热力图排行面板，结论置信度中。**CLS 恶化到 0.29（poor）**，无部署变化 → 疑移动端流量（SamsungInternet/Firefox 首次出现）；INP 回落到 290ms → #32 列为下轮重点。新来源 **www.doubao.com（豆包）**——AI 引擎来源持续多样化（chatgpt/gemini/豆包）；异常 URL `https://Electron`（2 visits，疑客户端/爬虫）。
- **2026-12-13（性能专项修复，另一会话完成）**：4 个 perf commit（`cb46975`/`5b13025`/`75e7c91`/`002f754`）针对 #32：Header 的 `authClient.useSession()` 延后到水合后（消除 `/play` 并发水合的 timer 风暴，lab 实测主线程任务 23,065 → 1,764）、首屏 LCP 资源 preload+fetchPriority、移除全站 Google Fonts、编辑器 CSS 拆离、客户端 i18n 裁剪、CLS 治理（评论区改 CommentDialog、图片占位、100svh）、`/pricing` 恢复 ISR；并新增 `pnpm run audit:cwv` 移动端 CWV 回归脚本与性能治理文档。
- **2026-12-14（#32 验收）**：部署后约 13h 独立复核——`audit:cwv` 5 路由 **全部 OK**（Score 87–96、CLS 全 0、TBT 0–23ms、Tasks 666–1021、`/pricing` 15.1KB ISR HIT）；Clarity RUM 窗口 6 pageviews 100% good（LCP 0.68s\*/INP 160ms/CLS 0.001，\*伪值存疑）、今日部署后仅 2 会话；部署后冒烟通过（首页 62 链接、/games 24 作品链接、无白屏）、JS 错误 0、rage 0。**验收通过关闭 #32**；RUM 20–50 pageviews 稳定性确认转入例行巡检，连续两轮 poor 或 CLS>0.1 复现则重开。**回归工具固化：部署后 24h 巡检先跑 `pnpm run audit:cwv`。**
- **2026-12-14（#31 验收）**：窗口 12-08~12-14（Custom 7 天，65 会话）复核部署后的死点击——**2 个死点击会话（3.1%）、rage 0**，最近 3 天看板 5%（1/20，另排除 17 bot），较 11-22 的 50% 明显下降。**CTA 正向证据** `p4gk5s`（12-08，Singapore/Chrome PC）：`00:01 Click「开始创作」→ 00:02 /sign-in?redirect=/my/dashboard`，单次点击、无 /my 中间页、无「加载中...」；首页 Dead taps 热力图 PC 28 pageviews 仅 1 次（英雄区静态文字）、移动端 0。**剩余死点击均为静态元素**：`1i2r315`（首页英雄区文字 + /games 静态文字）、`1tqywin`（移动端 8 次死点击中 6 次在经典播放器变量条，「陆沉渊的深情」3 秒连点 3 次；Dead taps 热力图 Top 1 = 变量标签 2/3）。12-11 记录的 /games 分页连点与卡片 rage 本窗口未复现（流量原因，未修）。**验收通过关闭 #31**；/games 分页/卡片、/my 静态卡片、变量条打磨统一转 #40（待确认后动手）。
- **2026-12-14（#37 复查）**：验收后复核上报链路与 JS 错误——Clarity Last 14 days（12-01~12-14，146 会话 / 87 bot 排除）**0 total JavaScript errors**，7 天/3 天窗口同样为 0（覆盖 12-13 性能部署）。GA4 `client_error`（11-16~12-13）5 事件 / 4 用户：2 事件 / 1 用户为 11-30 受控 smoke test（维度注册前落 not set），**3 事件 / 3 用户为真实用户**——2 事件 / 2 用户（Singapore）为 `Failed to fetch dynamically imported module: https://unpkg.com/@roudanio/awesome-comment@0.12.1/dist`（caught / comment-init），1 事件 / 1 用户（United States）为 `Failed to fetch`（unhandledrejection，无 context，待观察）。自定义维度分组已验证生效（错误类型/错误信息/错误上下文）。#37 维持关闭；评论区 unpkg 失败开 **#41**（建议同源自托管 + 失败可见降级）。
- **2026-12-14（#38 验收）**：窗口 12-01~12-14（146 会话 / 87 bot 排除）复核移动端编辑器。**部署内容验证**：线上 `/my/edit` 匿名 307 带 redirect（TTFB 1.06–1.20s ×3）、无效 cookie 返回 200 + SSR 骨架（TTFB 1.32 / 1.74 / 3.08s）；12-13 #32 的编辑器 CSS 拆离未丢规则——线上路由 CSS 仍含 flowchart 固定列高与 `min-width:768px` 桌面侧栏规则，编辑器 chunk 含遮罩代码。**Clarity 侧无判读样本**：heatmaps 全量页面清单（Show more 展开到 1 visit 行）无 `/my/edit`，Top pages / Top entry / 11 个死点击会话的 Entry·Exit 也没有——14 天创作区只有 `/my/dashboard` 7、`/my/settings` 4、`/my/api-keys` 2，**编辑器访问为 0**。原验收「0 点击超长会话消失」以「不存在编辑器会话」达成，但**无法用真实用户数据验证死点击改善**；结构验收通过并关闭 #38，若再现编辑器会话且死点击复现则重开。产品侧观察：Web 编辑器近两周无作者使用（作者链路可能在 MCP/CLI），推广创作时需单独埋点评估。
- **2026-12-14（晚读，噪声判定 + 定时维护上线）**：Last 3 days 23 会话 / 23 用户（22 bot 排除）——rage 0、死点击 4.35%（1 会话）、quick back 8.70%（2）、JS 错误 0；性能 6 pageviews 100% good（同午间读数）。唯一死点击会话 `1tqywin`（China / MiuiBrowser 移动端，12:22、43 点击 15 页面）43 点击里 1 次死点击属正常噪声——**本轮无可行动项**。据真实会话约 8/天，配置**每周一 10:00 自动巡检**（部署后仍即时巡检）。
- **2026-12-21（周度自动巡检首跑）**：部署检查——12-16/17 有三个代码部署（#42 SEO IndexNow/结构化数据、#40 死点击修复、#41 评论区同源自托管），之后无新代码变更。Clarity Last 3 days：25 会话 / 21 用户（14 bot 排除），pages/会话 2.52、scroll 55.6%、active 54s/1.6min；**rage 0、JS 错误 0**；死点击 8%（2 会话）、quick back 12%（3 会话）——低于噪声基线；性能卡片因样本不足无数据（按规则不判读）。两个死点击会话均为健康深度会话：`i2y1tu`（China/MobileSafari 移动端，12-20，3:08、59 点击 18 页面，首页→/play/zhumadian-exorcist）、`1tu9nzm`（Japan/Chrome PC，12-20，15:13、32 点击 10 页面，google → sign-in?redirect=/my/dashboard → dashboard → /play/loushanguan-1935 4:46 → /games/p/4）。**下钻 1tu9nzm**：OTP 登录成功（sign-in 20s 内 3 click/1 entered/1 submit → /my/dashboard，redirect 生效），但 /my/dashboard 两段停留各 1 次死点击（#40 部署后残留；疑 SubscriptionCard 进度条/GA4 提示文字/划词）→ 评论 #40；登录成功正向证据 → 评论 #36。**Lab 审计**（7 天内有部署，运行 `pnpm run audit:cwv`）：`/` 97（2.00s）、`/games` 91（1.48s）、`/play/zhumadian-exorcist` 98（1.91s）、`/blog` 99（1.47s）全部 OK 且 CLS 全 0；`/pricing` 首跑 95 分但 Tasks 8424 WARN → 单页复测 92 分 / Tasks 1045 OK（单次抖动）。**维护**：open issues 中 #42（12-23）/ #40（12-24）待验收正常；**超过 14 天无更新**：#39（11-29）、#36（11-28；本次已补正向评论）、#34（11-24）、#33（12-01）、#11（07-17 非巡检项）——仅列出不关闭。**结论：无可行动项（噪声判定）**。
