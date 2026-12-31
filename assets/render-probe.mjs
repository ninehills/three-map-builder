export function createProbe(canvas, {width = 96, height = 54} = {}) {
  const positive = n => Number.isSafeInteger(n) && n > 0
  if (!positive(width) || !positive(height)) throw RangeError('采样宽高应为正整数')
  const target = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(width, height) : canvas.ownerDocument.createElement('canvas')
  target.width = width
  target.height = height
  const ctx = target.getContext('2d', {willReadFrequently: true})

  function read() {
    ctx.clearRect(0, 0, width, height)
    ctx.drawImage(canvas, 0, 0, width, height)
    const pixels = ctx.getImageData(0, 0, width, height).data
    let sum = 0, sum2 = 0, digest = 1
    for (let i = 0; i < pixels.length; i += 4) {
      const y = .2126*pixels[i] + .7152*pixels[i+1] + .0722*pixels[i+2]
      sum += y
      sum2 += y*y
      digest = Math.imul(digest ^ Math.floor(y*8), 16777619)
    }
    const mean = sum / (width*height)
    return {mean, contrast: Math.sqrt(Math.max(0, sum2 / (width*height) - mean*mean)), digest}
  }

  async function measure(step, {frames = 120, warmup = 20, budgetMs = 1000 / 60} = {}) {
    if (!positive(frames) || !Number.isSafeInteger(warmup) || warmup < 0 || !Number.isFinite(budgetMs) || budgetMs <= 0) {
      throw RangeError('帧数、预热帧数或时间预算无效')
    }
    const times = []
    for (let i = 0; i < warmup + frames; i++) {
      const start = performance.now()
      await step(i)
      if (i >= warmup) times.push(performance.now() - start)
    }
    const sorted = [...times].sort((a, b) => a - b)
    const at = p => sorted[Math.ceil(p*frames)-1]
    const slowest = times.indexOf(sorted[frames-1]) + warmup
    return {
      frames, warmup, budgetMs, ms: times.reduce((a, b) => a+b, 0),
      p50: at(.5), p95: at(.95), p99: at(.99),
      overBudget: times.filter(t => t > budgetMs).length, slowest, max: sorted.at(-1)
    }
  }
  return {read, measure}
}
