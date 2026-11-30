/** 登录成功但没有 redirect 参数时的落地页：登录的目的就是进产品，不要丢回首页。 */
export const DEFAULT_SIGN_IN_REDIRECT = '/my/dashboard';

// 登录后的回跳只接受站内相对路径；缺失或不合法时落到默认落地页。
// 反斜杠必须拒绝：`/\evil.com` 能绕过 `//` 前缀检查，但浏览器会归一化成 `//evil.com`（开放重定向）。
export function getSafeRedirect(search: string): string {
  const redirect = new URLSearchParams(search).get('redirect');
  if (redirect && redirect.startsWith('/') && !redirect.startsWith('//') && !redirect.includes('\\')) {
    return redirect;
  }
  return DEFAULT_SIGN_IN_REDIRECT;
}

/**
 * 登录成功后的整页跳转。
 *
 * 必须整页导航（不是 router.push）：新文档才会重新拉 session，避开两件事（issue #35）——
 * ① better-auth 的 session 信号延迟 10ms 投递，共享 session atom 在跳转瞬间可能还是匿名态；
 * ② `(my)/my/layout` 的客户端守卫看到匿名 atom 会把刚进 dashboard 的用户推回登录页。
 * 用 replace 而不是 assign：登录页不留在历史里，按返回键不会回到登录表单。
 */
export function redirectAfterSignIn(search: string): void {
  window.location.replace(getSafeRedirect(search));
}
