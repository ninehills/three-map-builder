const rad = Math.PI / 180
const cycle = 2 * Math.PI
const clamp = x => Math.min(1, Math.max(0, x))
const mod = (x, n) => x - Math.floor(x / n) * n
const mix = (a, b, t) => a + (b - a) * t
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export const weatherProfiles = {
  clear:  {cloud: .22, wind: .71, rain: 0, snow: 0, fog: .072, sun: 1, wet: 0, lightning: 0},
  cloudy: {cloud: .68, wind: 1.22, rain: 0, snow: 0, fog: .18, sun: .76, wet: .05, lightning: 0},
  mist:   {cloud: .42, wind: .23, rain: 0, snow: 0, fog: .85, sun: .59, wet: .29, lightning: 0},
  rain:   {cloud: .89, wind: 1.62, rain: 1, snow: 0, fog: .47, sun: .34, wet: .88, lightning: 0},
  snow:   {cloud: .79, wind: .98, rain: 0, snow: 1, fog: .54, sun: .49, wet: .23, lightning: 0},
  storm:  {cloud: .99, wind: 2.86, rain: 1.66, snow: 0, fog: .62, sun: .21, wet: 1, lightning: 1}
}

function interpolate(from, to, fraction) {
  const t = smooth(0, 1, fraction)
  return Object.fromEntries(Object.keys(to).map(k => [k, mix(from[k], to[k], t)]))
}

export {interpolate as blendWeather}

export function transitionWeather(from, to, seconds, duration, drying) {
  const t = Math.max(0, seconds)
  const u = duration > 0 ? clamp(t / duration) : 1
  const front = interpolate(from, to, u)
  const integral = duration > 0 ? duration * u**3 * (1 - .5*u) + Math.max(0, t-duration) : t
  front.travel = (from.travel ?? 0) + from.wind*t + (to.wind-from.wind)*integral
  if (from.wet > to.wet && drying > Math.max(0, duration)) {
    front.wet = mix(from.wet, to.wet, smooth(0, drying, t))
  }
  return front
}

export function solarPosition({latitude, longitude, utcOffset}, day, hour) {
  if (![latitude, longitude, utcOffset, day, hour].every(Number.isFinite) ||
      Math.abs(latitude) > 90 || Math.abs(longitude) > 180 || Math.abs(utcOffset) > 14 ||
      day < 1 || day >= 367 || hour < 0 || hour > 24) throw RangeError('无效的地理坐标、年积日或时刻')
  const g = cycle * (day - 1 + (hour - 12) / 24) / 365
  const {cos, sin} = Math
  const equation = 229.18 * (.000075 + .001868*cos(g) - .032077*sin(g) - .014615*cos(2*g) - .040849*sin(2*g))
  const decl = .006918 - .399912*cos(g) + .070257*sin(g) - .006758*cos(2*g) + .000907*sin(2*g)
    - .002697*cos(3*g) + .00148*sin(3*g)
  const phi = latitude * rad
  const h = ((hour - utcOffset - 12) * 15 + longitude + equation / 4) * rad
  const east = -cos(decl)*sin(h)
  const up = sin(phi)*sin(decl) + cos(phi)*cos(decl)*cos(h)
  const south = sin(phi)*cos(decl)*cos(h) - cos(phi)*sin(decl)
  return {direction: [east, up, south], elevation: Math.asin(Math.max(-1, Math.min(1, up)))/rad,
    azimuth: mod(Math.atan2(east, -south)/rad, 360), noon: 12 + utcOffset - longitude/15 - equation/60}
}

const stages = [
  {leaves: .89, autumn: .01, winter: 0, growth: .58, bloom: 1},
  {leaves: 1, autumn: 0, winter: 0, growth: 1, bloom: 0},
  {leaves: .93, autumn: 1, winter: 0, growth: .77, bloom: 0},
  {leaves: .025, autumn: .69, winter: 1, growth: .013, bloom: 0}
]

export function sampleEnvironment({phase, hour, weather, day}, site, elapsed, front = weatherProfiles[weather]) {
  if (!Number.isFinite(phase) || !Number.isFinite(elapsed) || !front || typeof front !== 'object') {
    throw RangeError('无效的季节、时间轴或天气')
  }
  const season = mod(phase, 4)
  const index = Math.floor(season)
  const flora = interpolate(stages[index], stages[(index + 1) % 4], season - index)
  const date = day ?? 1 + mod(104 + (season + (site.latitude < 0 ? 2 : 0)) * 365 / 4, 365)
  const solar = solarPosition(site, date, hour)
  const daylight = smooth(-7.5, 5, solar.elevation)
  const twilight = (1 - smooth(1, 22, Math.abs(solar.elevation))) * smooth(-10, -1, solar.elevation)
  const accumulation = clamp(.88 * flora.winter + front.snow * .66 - front.rain * .31)
  const wetness = clamp(front.wet + .25 * flora.winter * front.rain)
  const gust = front.wind * (1 + .16 * Math.sin(elapsed * .73) + .095 * Math.sin(elapsed * 1.91))
  const strike = mod(elapsed, 23)
  const pulse = t => Math.exp(-Math.abs(strike - t) * 11)
  const flash = front.lightning * (pulse(3.5) + .41 * pulse(3.84) + .76 * pulse(16.2))
  const travel = front.travel ?? elapsed*front.wind
  return {solar, daylight, twilight, flora, accumulation, wetness, gust, flash, travel, front, date}
}
