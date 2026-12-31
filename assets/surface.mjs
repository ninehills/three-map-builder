export function createSurface(THREE, {
  color, normal, arm, size, tile, tint = 0xffffff, normalScale = 1,
  normalY = 'up', roughness = 1, metalness = arm ? 1 : 0, anisotropy = 4
}) {
  const valid = a => Array.isArray(a) && a.length === 2 && a.every(n => Number.isFinite(n) && n > 0)
  if (!valid(size) || !valid(tile)) throw RangeError('表面与贴图的尺寸须为正值')
  if (!['up','down'].includes(normalY)) throw RangeError('法线方向须为 up 或 down')
  const textures = []
  function prepare(source, space) {
    if (!source) return null
    const map = source.clone()
    map.colorSpace = space
    map.wrapS = map.wrapT = THREE.RepeatWrapping
    map.repeat.set(size[0] / tile[0], size[1] / tile[1])
    map.channel = 0
    map.anisotropy = anisotropy
    map.needsUpdate = true
    textures.push(map)
    return map
  }

  const channels = prepare(arm, THREE.NoColorSpace)
  const material = new THREE.MeshStandardMaterial({
    color: tint, map: prepare(color, THREE.SRGBColorSpace),
    normalMap: prepare(normal, THREE.NoColorSpace),
    normalScale: new THREE.Vector2(normalScale, normalY === 'down' ? -normalScale : normalScale),
    aoMap: channels, roughnessMap: channels, metalnessMap: channels, roughness, metalness
  })
  const dry = material.color.clone()
  function setWetness(value) {
    const wet = THREE.MathUtils.clamp(value, 0, 1)
    material.color.copy(dry).multiplyScalar(1 - .32*wet)
    material.roughness = roughness * (1 - .54*wet)
  }
  function dispose() {
    material.dispose()
    for (const map of textures) map.dispose()
  }
  return {material, setWetness, dispose}
}
