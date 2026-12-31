export function createRaster({data, width, height, origin, column, row, noData, scale = 1, offset = 0}) {
  if (![width, height].every(n => Number.isSafeInteger(n) && n > 0) || data.length !== width * height) {
    throw RangeError('栅格尺寸和数据长度不一致')
  }
  const [x0, z0] = origin, [xx, xz] = column, [zx, zz] = row
  const det = xx*zz - xz*zx
  if (![x0, z0, scale, offset, det].every(Number.isFinite) || Math.abs(det) <= 1e-12*(xx*xx+xz*xz+zx*zx+zz*zz)) {
    throw RangeError('栅格坐标变换无效')
  }
  const invalid = n => !Number.isFinite(n) || n === noData
  function sample(x, z) {
    const u = ((x - x0)*zz - (z - z0)*zx) / det
    const v = ((z - z0)*xx - (x - x0)*xz) / det
    if (!(u >= -.5 && u < width - .5 && v >= -.5 && v < height - .5)) return null
    const s = Math.max(0, Math.min(width - 1, u)), t = Math.max(0, Math.min(height - 1, v))
    const i = Math.floor(s), j = Math.floor(t)
    const a = s-i, b = t-j
    const nw = j*width+i, ne = nw+Number(i+1 < width), dy = j+1 < height ? width : 0
    const l = data[nw], r = data[ne], p = data[nw+dy], q = data[ne+dy]
    if (!invalid(l) && !invalid(r) && !invalid(p) && !invalid(q)) {
      return offset + scale*((1-b)*(l+a*(r-l)) + b*(p+a*(q-p)))
    }
    let sum = 0, weight = 0
    for (const [h, w] of [[l,(1-a)*(1-b)], [r,a*(1-b)], [p,(1-a)*b], [q,a*b]]) {
      if (invalid(h)) continue
      sum += h*w
      weight += w
    }
    return weight > 0 ? offset + scale*sum/weight : null
  }
  return {sample, position: (u, v) => [x0 + u*xx + v*zx, z0 + u*xz + v*zz]}
}

export async function readGeoTIFF(image, {
  window = [0, 0, image.getWidth(), image.getHeight()], band = 0,
  scale = 1, offset = 0, noData = image.getGDALNoData()
} = {}) {
  const [x0, y0, x1, y1] = window
  if (window.length !== 4 || !window.every(Number.isSafeInteger) ||
      x0 < 0 || y0 < 0 || x1 > image.getWidth() || y1 > image.getHeight() || x0 >= x1 || y0 >= y1) {
    throw RangeError('裁切范围超出栅格')
  }
  const dir = image.getFileDirectory()
  const tag = name => dir.getValue ? dir.getValue(name) : dir[name]
  const matrix = tag('ModelTransformation')
  const tie = tag('ModelTiepoint'), step = tag('ModelPixelScale')
  const keys = image.getGeoKeys() ?? {}
  const center = keys.GTRasterTypeGeoKey === 2 ? 0 : .5
  let origin, column, row
  if (matrix?.length === 16) {
    column = [matrix[0], matrix[4]]
    row = [matrix[1], matrix[5]]
    origin = [matrix[3], matrix[7]]
  } else if (tie?.length === 6 && step) {
    column = [step[0], 0]
    row = [0, -step[1]]
    origin = [tie[3] - tie[0]*step[0], tie[4] + tie[1]*step[1]]
  } else throw RangeError('缺少可用的仿射定位信息，请先配准')
  origin = origin.map((v, i) => v + (x0+center)*column[i] + (y0+center)*row[i])
  const [data] = await image.readRasters({window, samples: [band]})
  const shape = {width: x1-x0, height: y1-y0, origin, column, row, noData, scale, offset}
  return {data, shape, keys, ...createRaster({...shape, data})}
}
