# 按真实高程建图

先判断主要视距能看出什么。山脊和分水岭需要足够的覆盖范围，村庄与桥头需要较密的地面采样，台阶与拱券通常要靠测绘图、照片或构件尺寸补足。网格加密能平滑插值，原始观测的分辨率仍由数据源决定。

## 找到合适的地面

优先查当地测绘、激光雷达或公开的裸地数字地形模型（DTM）。数字表面模型（DSM）可能包含屋顶和树冠，重复建模会让楼房坐在凸起上。可用[数据目录](libraries.md)中的全球产品补缺。沿桥位、林地和建成区各取一个短剖面，比较建筑偏差、河岸和拼缝，再选近景和远景数据。

历史地图给出当时的河道、道路与聚落。现代高程能补充整体地势，新建堤坝、立交、采石场和改道河段需要单独辨认。保留源高程与局部改动的范围，水面零点、推定床深和放大的地标各自记录。

例如从 [CCTS](https://gis.sinica.edu.tw/ccts/) 查历史地形图，可以查阅 [WMTS 图层目录](https://gis.sinica.edu.tw/ccts/wmts?SERVICE=WMTS&REQUEST=GetCapabilities)，先用年代和范围筛选，再看桥与城门能否对齐。纸图上的高程数字常偏离测点。只有文字位置时，可用附近一小片现代地面的中位数比较坡向。旧图的高程基准不明时保留两套读数。

## 从底图像素到地形顶点

1. 用[控制点](workflow.md)把底图投影到附近的米制平面。经纬度栅格可将采样点逆投影回经纬度。小范围可先算一个稀疏的坐标网格再插值，用独立投影抽查边界和中点。太阳、地表覆盖与远山使用相同北向。
2. 从栅格元数据读取水平坐标系、垂直基准、单位、仿射变换与缺失值。分清椭球高与正常高或正高。拼接前统一基准。首像元给的是左上角时，沿行、列向量各走半格到中心。已按中心定位的数据保留原坐标。
3. 按源分辨率和观察距离决定取样密度。连续高程放大可双线性插值，缩小可按像元覆盖面积平均，地类编码用近邻。跨图幅取样时让边界两边的像元共同参与。双线性核内缺值可对有效邻点重新归一，整片空洞单独补源或标记。
4. 用相同的水平、垂直比例生成基础地形。河床、桥台、道路和地基在局部衔接。修改后再计算法线、碰撞面和通行高度。查询一个三角面上的接地点时，用渲染网格的对角线和重心坐标插值。水上机位以水面为参照，桥面和桥下分开取高。

## 一个可运行的取样示例

将 [elevation.mjs](../assets/elevation.mjs) 和 [registration.mjs](../assets/registration.mjs) 放在示例旁。下例的局部坐标向东、向南为正，源数据以分米存储，每格 10 米。从底图取到坡面的中心，减去 20 米水位后再换成场景单位。

```js
import {fitMap} from './registration.mjs'
import {createRaster} from './elevation.mjs'

const map = fitMap([[[100, 80], [0, 0]], [[300, 80], [10, 0]]])
const grid = createRaster({
  width: 2, height: 2, data: new Int16Array([200, 210, 220, 230]),
  origin: [0, 0], column: [10, 0], row: [0, 10], scale: .1, noData: -32768
})
const [east, south] = map.toWorld([200, 180])
const metres = grid.sample(east, south)
const unitsPerMetre = .5
const y = metres === null ? null : (metres - 20) * unitsPerMetre
```

这里的 `metres` 为 21.5，`y` 为 0.75。`origin` 为首个采样中心，`column`、`row` 是列号和行号增加一时的坐标增量，可包含旋转。缺失值按原始数值判断，有效结果为插值乘 `scale` 再加 `offset`。范围外或无有效邻点返回 `null`。经纬度数据通常向南逐行排列，纬度增量为负。

## 从 GeoTIFF 读取局部范围

项目使用 [geotiff.js](https://geotiffjs.github.io/geotiff.js/) 时，`readGeoTIFF` 可直接接收解码器的图像对象。以下示例从 `terrain.tif` 读左上方最多 512 × 512 个样点，返回首个样点的原坐标和高度。

```js
import {fromFile} from 'geotiff'
import {readGeoTIFF} from './elevation.mjs'

const file = await fromFile('terrain.tif')
let grid
try {
  const image = await file.getImage()
  const window = [0, 0, Math.min(512, image.getWidth()), Math.min(512, image.getHeight())]
  grid = await readGeoTIFF(image, {window})
  const xy = grid.position(0, 0)
  console.log(grid.keys, xy, grid.sample(...xy))
} finally {
  await file.close()
}
```

窗口用左、上、右、下像素边界，右下不含。模块按原坐标系处理仿射定位与像元中心，`grid.keys` 保留投影信息。`band` 从 0 开始，可按产品说明指定 `scale`、`offset` 和 `noData`。地理坐标转换可交给 [Proj4js](https://proj4js.org/)。浏览器端也可只打包裁切后的 `grid.shape` 与 `grid.data`，用 `createRaster` 还原。

## 生成可以放置地物的网格

下面一段接在上例后面。假设 `grid` 的水平坐标为 WGS 84 经纬度，高程单位为米，中心附近有完整的地面数据。以裁切区中心为原点，用 [Proj4js](https://proj4js.org/) 在局部米制平面上取 4 公里见方的地形。每个网格顶点先转换回经纬度，再从源栅格取高程。

```js
import * as THREE from 'three'
import proj4 from 'proj4'
import {createTerrain} from './terrain.mjs'

const [lon, lat] = grid.position((grid.shape.width-1)/2, (grid.shape.height-1)/2)
const local = proj4('WGS84', `+proj=tmerc +lat_0=${lat} +lon_0=${lon} +datum=WGS84 +units=m`)
const terrain = createTerrain(THREE, {
  bounds: [-2000, -2000, 2000, 2000], segments: [160, 160],
  datum: grid.sample(lon, lat),
  elevation: (x, z) => grid.sample(...local.inverse([x, -z]))
})
const land = new THREE.Mesh(terrain.geometry, new THREE.MeshStandardMaterial({color: 0x84945a}))
const groundY = terrain.heightAt(83, -122)
```

将 `land` 加入场景。该例中东为 +X、南为 +Z，向北 122 米、向东 83 米的接地高度为 `groundY`。查询点在范围外或缺面时返回 `null`。为地物找位置时，用网格表面的高度，避免在陡坡上按原栅格再次插值产生悬空。

[terrain.mjs](../assets/terrain.mjs) 以场景单位接收边界和查询位置，以米接收 `datum` 和 `elevation` 的返回值。每米对应的场景单位由 `unitsPerMetre` 指定，默认是 1。可传 `adjust(x, z, metres)` 局部整形，返回修改后的高程（米）。`source` 按行保留原值，缺失点使用 `NaN` 并跳过相关三角面。大范围可按同样的投影和采样函数分块。

## 沿河检查高程

在河道中心和两岸沿程取样，画出地面、水位、床底和桥面四条剖面线。先用水位站、测绘断面或同期资料定水位。资料稀疏时，可在河道仍然重合的地段估算水面，沿河道里程分段插值。旧河道已被填平时，现代高程只用来衔接两岸。闸坝上下分别处理，汇流处检查各支流的水位。

一次桥区复查中，放大的桥梁把桥头地面抬高了约 21 米。用两岸路面反推小桥的放置高度，再在接点附近整平，桥头改动的中位数从 2.15 米降到 0.53 米。可以按河道、桥台和地基分组统计改动，回到差值最大的坐标检查成因。

## 判断偏差来自哪里

| 现象 | 先检查 |
| --- | --- |
| 桥和塔吻合，城门偏离 | 用未参与拟合的城门测平面残差。查符号中心、局部纸张变形和地物迁移 |
| 地形整体高出一截 | 查高程基准、比例与偏移量、局部零点及垂直倍率 |
| 接缝成直线或地图边缘出现环状低谷 | 查像元中心、缺失值和边界插值。让近景边缘贴合远景实际三角面，排查重叠面提前压低地形 |
| 河道像深峡谷 | 将下挖量换回米，核对模型单位、水位与河床深度。水面下的地形常需推定 |
| 树木、船和桥头漂浮 | 分别比较源高程、整形后的地面、水面、桥面和模型枢轴 |

复查时把基础高程和改动范围画成两张同范围、同朝向的图，标出地标、比例尺和真北。用 `最终地面高程 − 源高程` 区分填高与挖低，另存改动原因。多个操作重叠时标明统计的是最后一次操作还是所有操作。规则网格可统计未改动的顶点占比，疏密不一的网格按三角形在水平面上的投影面积加权。

分开报告留出地标的水平误差、网格与源数据的高程差和局部整形范围。历史图的高程基准不详时，可在相同地标周围取现代高程中位数，核对各处高低次序和总体坡向。测量精度和资料年代以上游调查为准。
