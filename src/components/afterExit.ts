/** Chờ chuyển động lúc biến mất chạy xong rồi mới gọi `done`; không chờ khi người dùng tắt chuyển động. */
export function afterExit(durationMs: number, done: () => void) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) done()
  else setTimeout(done, durationMs)
}
