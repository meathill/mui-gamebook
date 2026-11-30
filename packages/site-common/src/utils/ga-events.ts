/**
 * GA4 关键事件定义（issue #19）。
 *
 * 3 个自定义关键事件（需在 GA4 界面「管理 > 关键事件」中标记为关键事件）：
 * - start_reading：开始阅读（SEO 自然流量转化的核心桥接信号）
 * - complete_reading：读完故事（深度互动）
 * - publish_story：发布故事（创作漏斗终点，新增公开落地页）
 * 另附 2 个 GA4 推荐事件用于登录前后归因（sign_up 建议同样标为关键事件）：
 * - sign_up / login
 * 以及 2 个非关键的自定义互动事件（替代原站内自建统计）：
 * - scene_view：到达一个场景
 * - choice_click：点击一个选项
 * 另有前端错误上报（issue #37）：
 * - client_error：window.onerror / unhandledrejection / React 错误边界 / 业务 catch 采集到的错误
 *
 * 边界约定：
 * - 阅读类事件只在公开播放页触发（主站 /play/[slug]）。
 *   私有编辑器预览、草稿页不走这些组件，天然隔离。
 * - 登录前后归因依赖 gtag 默认 _ga cookie（同一域名下 client_id 不变），
 *   登录/注册成功后上报标准事件即可在 GA4 里串起同一伪用户。
 * - 复核时不要用总浏览次数推断转化：以 Organic Search 落地页维度
 *  （报告 > 获客 > 落地页 + 会话默认渠道分组）拆开看各事件数。
 */

export const GA_EVENT_START_READING = 'start_reading';
export const GA_EVENT_COMPLETE_READING = 'complete_reading';
export const GA_EVENT_PUBLISH_STORY = 'publish_story';
/** GA4 推荐事件：注册（建议标为关键事件，支撑登录前后归因） */
export const GA_EVENT_SIGN_UP = 'sign_up';
/** GA4 推荐事件：登录（不标关键事件，只用于归因串联） */
export const GA_EVENT_LOGIN = 'login';
/** 到达场景（非关键事件，替代站内 SceneAnalytics） */
export const GA_EVENT_SCENE_VIEW = 'scene_view';
/** 点击选项（非关键事件，替代站内 ChoiceAnalytics） */
export const GA_EVENT_CHOICE_CLICK = 'choice_click';
/** 前端错误（非关键事件，issue #37：跨域 script error 拿不到堆栈时至少拿到 message 与来源） */
export const GA_EVENT_CLIENT_ERROR = 'client_error';

export type GaEventParams = Record<string, string | number | boolean | undefined>;

type GtagFn = (command: 'event', eventName: string, params?: Record<string, string | number | boolean>) => void;

/**
 * 直调 window.gtag 发送事件。无 gtag（未配置 GA_ID、被广告拦截、SSR）时静默跳过，
 * 永远不抛错、不阻塞业务。
 */
export function sendGaEvent(eventName: string, params?: GaEventParams): void {
  try {
    if (typeof window === 'undefined') return;
    const gtag = (window as unknown as { gtag?: unknown }).gtag as GtagFn | undefined;
    if (typeof gtag !== 'function') return;
    const clean: Record<string, string | number | boolean> = {};
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) clean[key] = value;
      }
    }
    gtag('event', eventName, clean);
  } catch {
    // 埋点永不影响业务
  }
}

export interface ReadingEventTarget {
  gameId: number | string;
  slug: string;
}

/** 开始阅读：用户进入游玩视图（点开始/继续、#play 深链直达都算一次用户意图） */
export function trackStartReading({ gameId, slug }: ReadingEventTarget): void {
  sendGaEvent(GA_EVENT_START_READING, { game_id: gameId, game_slug: slug });
}

/** 读完故事：到达结局画面 */
export function trackCompleteReading({ gameId, slug }: ReadingEventTarget): void {
  sendGaEvent(GA_EVENT_COMPLETE_READING, { game_id: gameId, game_slug: slug });
}

/** 发布故事：草稿 → 已发布的状态跃迁（调用方负责只在跃迁时调一次） */
export function trackPublishStory({ gameId, slug }: ReadingEventTarget): void {
  sendGaEvent(GA_EVENT_PUBLISH_STORY, { game_id: gameId, game_slug: slug });
}

export interface SceneViewTarget extends ReadingEventTarget {
  sceneId: string;
}

export interface ChoiceClickTarget extends SceneViewTarget {
  choiceIndex: number;
}

/** 到达场景（每次场景切换都上报，不去重） */
export function trackSceneView({ gameId, slug, sceneId }: SceneViewTarget): void {
  sendGaEvent(GA_EVENT_SCENE_VIEW, { game_id: gameId, game_slug: slug, scene_id: sceneId });
}

/** 点击选项（每次选择都上报） */
export function trackChoiceClick({ gameId, slug, sceneId, choiceIndex }: ChoiceClickTarget): void {
  sendGaEvent(GA_EVENT_CHOICE_CLICK, {
    game_id: gameId,
    game_slug: slug,
    scene_id: sceneId,
    choice_index: choiceIndex,
  });
}

/** 注册成功（GA4 推荐事件，method 固定 email） */
export function trackSignUp(method = 'email'): void {
  sendGaEvent(GA_EVENT_SIGN_UP, { method });
}

/** 登录成功（GA4 推荐事件，只用于归因串联） */
export function trackLogin(method = 'email'): void {
  sendGaEvent(GA_EVENT_LOGIN, { method });
}

/**
 * 会话内去重：同一 tab 对同一 key 只执行一次 fire。
 * 用途：防 React StrictMode 双 effect、用户反复进出游玩视图导致的重复上报。
 * sessionStorage 不可用时直接执行（宁可多报，不可漏报）。
 *
 * @returns 是否实际执行了 fire
 */
export function trackOnce(key: string, fire: () => void): boolean {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) {
      fire();
      return true;
    }
    if (window.sessionStorage.getItem(key)) return false;
    window.sessionStorage.setItem(key, '1');
    fire();
    return true;
  } catch {
    fire();
    return true;
  }
}

/** 开始阅读去重 key（按作品 slug 隔离） */
export function startReadingKey(slug: string): string {
  return `ga_start_reading_${slug}`;
}

/** 读完去重 key（按作品 slug 隔离） */
export function completeReadingKey(slug: string): string {
  return `ga_complete_reading_${slug}`;
}

/**
 * 前端错误上报（issue #37）。
 *
 * 背景：Clarity 里跨域 script error 只有 "Script error."，没有堆栈和来源；
 * 这里用 window.onerror / unhandledrejection / React 错误边界 / 业务 catch 主动采集，
 * 以 GA4 自定义事件落库。注意：
 * - GA4 事件参数值上限 100 字符，message/source/context 一律截断；堆栈不整体上报（放不下也没聚合能力）
 * - 同一签名（type+message+source+line+当前路径）每会话只报一次；每会话上限 10 条，防错误循环刷爆配额
 * - 跨域脚本仍可能只有 "Script error." + 空来源，这是浏览器安全策略，不是上报丢失
 * - 查询入口：GA4 实时报告/事件报告里的 client_error，参数需在「管理 > 自定义定义」注册为自定义维度
 */
export type ClientErrorType = 'window' | 'unhandledrejection' | 'react' | 'caught';

export interface ClientErrorReport {
  type: ClientErrorType;
  message: string;
  /** 抛出错误的脚本 URL；跨域无 CORS 时浏览器不给，只有 "Script error." */
  source?: string;
  line?: number;
  column?: number;
  /** 业务侧上下文，如 'minigame-load' / 'comment-init'（React 边界用 digest） */
  context?: string;
}

/** GA4 单个事件参数值上限（官方限制 100 字符，超长会被截断） */
const GA_PARAM_MAX_LENGTH = 100;
/** 每个会话最多上报的错误条数 */
const MAX_CLIENT_ERRORS_PER_SESSION = 10;
const CLIENT_ERROR_COUNT_KEY = 'ga_client_error_count';

function truncateGaParam(value: string | undefined, max = GA_PARAM_MAX_LENGTH): string | undefined {
  if (!value) return undefined;
  return value.length > max ? value.slice(0, max) : value;
}

/**
 * 错误签名：同类型 + 同 message + 同来源 + 同行号 + 同页面视为一次错误。
 * "Script error." 这类没有来源的错误按页面区分，避免跨页误去重。
 */
export function clientErrorKey(report: ClientErrorReport): string {
  const path = typeof window === 'undefined' ? '' : window.location.pathname;
  return [
    'ga_client_error',
    report.type,
    truncateGaParam(report.message, 60) ?? '',
    truncateGaParam(report.source, 60) ?? '',
    report.line ?? '',
    path,
  ].join('|');
}

/**
 * 会话内入库：去重 + 配额。两者都依赖 sessionStorage；不可用时放行（宁可多报，不可漏报）。
 * @returns 是否放行本次上报
 */
function shouldReportClientError(report: ClientErrorReport): boolean {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return true;
    const key = clientErrorKey(report);
    if (window.sessionStorage.getItem(key)) return false;
    const count = Number(window.sessionStorage.getItem(CLIENT_ERROR_COUNT_KEY) || '0');
    if (count >= MAX_CLIENT_ERRORS_PER_SESSION) return false;
    window.sessionStorage.setItem(key, '1');
    window.sessionStorage.setItem(CLIENT_ERROR_COUNT_KEY, String(count + 1));
    return true;
  } catch {
    return true;
  }
}

/**
 * 上报一条前端错误。同样遵守「埋点永不影响业务」：不抛错、无 gtag 时静默跳过。
 * @returns 是否实际发送（被去重/配额拦截或没有 gtag 时为 false）
 */
export function trackClientError(report: ClientErrorReport): boolean {
  if (typeof window === 'undefined') return false;
  const gtag = (window as unknown as { gtag?: unknown }).gtag;
  if (typeof gtag !== 'function') return false;
  if (!shouldReportClientError(report)) return false;
  sendGaEvent(GA_EVENT_CLIENT_ERROR, {
    error_type: report.type,
    error_message: truncateGaParam(report.message),
    error_source: truncateGaParam(report.source),
    error_line: report.line,
    error_column: report.column,
    error_context: truncateGaParam(report.context),
    page_path: truncateGaParam(window.location.pathname),
  });
  return true;
}
