export const AWESOME_AUTH_VERSION = '0.1.5';
export const AWESOME_COMMENT_VERSION = '0.12.1';

export const COMMENT_VENDOR_URLS = {
  auth: `/vendor/awesome-auth/${AWESOME_AUTH_VERSION}/awesome-auth.js`,
  comment: `/vendor/awesome-comment/${AWESOME_COMMENT_VERSION}/awesome-comment.js`,
  css: `/vendor/awesome-comment/${AWESOME_COMMENT_VERSION}/style.css`,
} as const;

export interface AwesomeAuthModule {
  getInstance: (options: { googleId: string; root: string; prefix?: string }) => unknown;
}

export interface AwesomeCommentModule {
  default: {
    init: (
      root: HTMLElement,
      options: {
        turnstileSiteKey?: string;
        postId: string;
        siteId: string;
        apiUrl: string;
        awesomeAuth: unknown;
        locale?: string;
      },
    ) => void;
  };
}

export function withRetryParam(url: string, attempt: number): string {
  return attempt > 0 ? `${url}?retry=${attempt}` : url;
}

export async function loadCommentModules(attempt = 0): Promise<[AwesomeAuthModule, AwesomeCommentModule]> {
  const authUrl = withRetryParam(COMMENT_VENDOR_URLS.auth, attempt);
  const commentUrl = withRetryParam(COMMENT_VENDOR_URLS.comment, attempt);

  return Promise.all([
    import(
      /* webpackIgnore: true */ /* turbopackIgnore: true */ /* @vite-ignore */ authUrl
    ) as Promise<AwesomeAuthModule>,
    import(
      /* webpackIgnore: true */ /* turbopackIgnore: true */ /* @vite-ignore */ commentUrl
    ) as Promise<AwesomeCommentModule>,
  ]);
}
