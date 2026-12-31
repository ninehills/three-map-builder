const valid = p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite)

export function fitMap(controls, model = 'similarity') {
  if (!['similarity', 'affine'].includes(model)) throw RangeError('未知的配准模型')
  if (controls.length < (model === 'affine' ? 3 : 2)) throw RangeError('控制点不足')
  const origin = [0, 0], center = [0, 0]
  for (const [pixel, world] of controls) {
    if (!valid(pixel) || !valid(world)) throw TypeError('控制点需要两对有限坐标')
    for (let i = 0; i < 2; i++) {
      origin[i] += pixel[i] / controls.length
      center[i] += world[i] / controls.length
    }
  }

  let uu = 0, uv = 0, vv = 0, ux = 0, vx = 0, uz = 0, vz = 0
  for (const [[i, j], [p, q]] of controls) {
    const u = i - origin[0], v = j - origin[1]
    const x = p - center[0], z = q - center[1]
    uu += u*u
    uv += u*v
    vv += v*v
    ux += u*x
    vx += v*x
    uz += u*z
    vz += v*z
  }
  const scale = uu + vv
  if (!scale) throw RangeError('控制点重合')
  let a = (ux + vz) / scale, c = (uz - vx) / scale
  let b = -c, d = a
  if (model === 'affine') {
    const det = uu*vv - uv*uv
    if (det <= 1e-12 * scale**2) throw RangeError('仿射控制点接近共线')
    a = (ux*vv - vx*uv) / det
    b = (vx*uu - ux*uv) / det
    c = (uz*vv - vz*uv) / det
    d = (vz*uu - uz*uv) / det
  }
  const det = a*d - b*c
  if (Math.abs(det) <= 1e-12 * (a*a + b*b + c*c + d*d)) throw RangeError('坐标变换不可逆')
  function toWorld([i, j]) {
    const u = i - origin[0], v = j - origin[1]
    return [center[0] + a*u + b*v, center[1] + c*u + d*v]
  }
  function toPixel([p, q]) {
    const x = p - center[0], z = q - center[1]
    return [origin[0] + (d*x - b*z)/det, origin[1] + (a*z - c*x)/det]
  }
  function residuals(points) {
    return points.map(([pixel, [x, z]]) => {
      const [p, q] = toWorld(pixel)
      return {delta: [p-x, q-z], distance: Math.hypot(p-x, q-z)}
    })
  }
  return {toWorld, toPixel, residuals, origin, center, matrix: [[a, b], [c, d]]}
}
