/**
 * 仅向客户端组件序列化必需的 i18n namespace，避免把整份全站文案（~36KB）
 * 随每个页面 HTML/RSC 重复下发（issue #32）。
 *
 * 新增在 'use client' 组件中调用 useTranslations('<ns>') 时，必须把 '<ns>' 加入此白名单。
 */
export const CLIENT_MESSAGE_NAMESPACES = ['header', 'footer', 'game', 'common', 'share', 'auth'] as const;

export function pickClientMessages(messages: Record<string, unknown>): Record<string, unknown> {
  const picked: Record<string, unknown> = {};
  for (const ns of CLIENT_MESSAGE_NAMESPACES) {
    if (ns in messages) {
      picked[ns] = messages[ns];
    }
  }
  return picked;
}
