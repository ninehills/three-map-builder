export function createTerrain(THREE, {
  bounds, segments, elevation, datum, unitsPerMetre = 1, adjust = (x, z, metres) => metres
}) {
  const [west, north, east, south] = bounds, [nx, nz] = segments
  if (![west, north, east, south, datum, unitsPerMetre].every(Number.isFinite) ||
      east <= west || south <= north || unitsPerMetre <= 0 ||
      ![nx, nz].every(n => Number.isSafeInteger(n) && n > 0)) throw RangeError('地形范围、单位或分段数无效')
  const dx = (east-west)/nx, dz = (south-north)/nz
  const stride = nx+1, count = stride*(nz+1)
  const source = new Float32Array(count)
  const positions = new Float32Array(3*count), uv = new Float32Array(2*count)
  const faces = []
  function triangle(a, b, c) {
    if (Number.isFinite(source[a]+source[b]+source[c])) faces.push(a, b, c)
  }
  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++) {
      const k = j*stride+i, x = west+i*dx, z = north+j*dz
      const raw = elevation(x, z)
      source[k] = Number.isFinite(raw) ? raw : NaN
      const y = Number.isFinite(raw) ? (adjust(x, z, raw)-datum)*unitsPerMetre : 0
      if (!Number.isFinite(y)) throw RangeError('整形后高程无效')
      positions.set([x, y, z], 3*k)
      uv.set([i/nx, 1-j/nz], 2*k)
      if (i && j) {
        triangle(k-stride-1, k-1, k-stride)
        triangle(k-1, k, k-stride)
      }
    }
  }
  if (!faces.length) throw RangeError('区域内没有有效三角面，请核对坐标、范围和缺失值')
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()

  function heightAt(x, z) {
    if (!(west <= x && x <= east && north <= z && z <= south)) return null
    const s = Math.min(nx, (x-west)/dx), t = Math.min(nz, (z-north)/dz)
    for (let j = Math.min(nz-1, Math.floor(t)); j >= Math.max(0, t-1); j--) {
      for (let i = Math.min(nx-1, Math.floor(s)); i >= Math.max(0, s-1); i--) {
        const a = j*stride+i, b = a+1, c = a+stride, d = c+1
        if (!Number.isFinite(source[b]+source[c])) continue
        const u = s-i, v = t-j
        if (u+v <= 1 && Number.isFinite(source[a])) {
          return (1-u-v)*positions[3*a+1] + u*positions[3*b+1] + v*positions[3*c+1]
        }
        if (u+v >= 1 && Number.isFinite(source[d])) {
          return (u+v-1)*positions[3*d+1] + (1-v)*positions[3*b+1] + (1-u)*positions[3*c+1]
        }
      }
    }
    return null
  }
  return {geometry, heightAt, source}
}
