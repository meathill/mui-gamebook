// 播放页视图状态存储在 URL hash 中（如 #play、#settings），分享链接只保留 origin + pathname
export function getPlayShareUrl(): string {
  return typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '';
}
