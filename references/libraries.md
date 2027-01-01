# 素材、库与案例

根据缺口选来源。找现成文件看尺度、格式和许可，找算法看输入、输出和渲染后端，找案例看相似视距下怎样处理细节。源码、模型、贴图和权重可能各有授权。把使用的原件、出处、作者、许可与转换结果保存在目标项目，按分发范围分开打包。

## 底图与地形

- [地方测绘与全球数据](elevation.md)　先找覆盖目标地点和年代的测绘数据。可在 [Copernicus Browser](https://browser.dataspace.copernicus.eu/) 或 [USGS EarthExplorer](https://earthexplorer.usgs.gov/) 查找影像，核对地表变迁。
- [Copernicus DEM](https://registry.opendata.aws/copernicus-dem/)　GLO-30 和 GLO-90 为地表模型，按分幅获取 GeoTIFF。核对树冠、建筑与水面处理。[产品说明](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM)
- [FABDEM V1-2](https://data.bris.ac.uk/datasets/s5hqmjcdj8yo2ibzi9b4ew3sn/)　基于 Copernicus GLO-30 估算扣除建筑与树冠影响后的地面，适合非商业项目比较近景地势。[数据说明](https://data.bris.ac.uk/datasets/s5hqmjcdj8yo2ibzi9b4ew3sn/readme.txt) · [CC BY-NC-SA 4.0](https://data.bris.ac.uk/datasets/s5hqmjcdj8yo2ibzi9b4ew3sn/license.txt)
- [中央研究院 CCTS](https://gis.sinica.edu.tw/ccts/)　按年代查城镇和交通图层。核对图层比例尺和瓦片使用条件。
- [BlenderGIS](https://github.com/domlysz/BlenderGIS)　导入地理影像、数字高程和建筑数据，核对坐标与投影。 [许可](https://github.com/domlysz/BlenderGIS/blob/master/LICENSE)
- [CesiumJS](https://github.com/CesiumGS/cesium)　查看全球地形、影像与城市，规划从卫星视角向地表过渡的镜头。
- [MoGe 2](https://github.com/microsoft/MoGe)　从透视照片估算深度和相机参数，辅助恢复近景空间关系。 [指南](https://huggingface.co/microsoft/moge-2-vits-normal)
- [GroundsJS](https://maxliebscher.github.io/GroundsJS/)　组合泥土、草地、石板、积雪和车辙等程序化地表。 [图册](https://maxliebscher.github.io/GroundsJS/examples/library.html) · [代码](https://github.com/maxliebscher/GroundsJS) · [许可](https://github.com/maxliebscher/GroundsJS/blob/main/LICENSE)

## 环境、地标与植被

- [Poly Haven](https://polyhaven.com/)　按尺度查找 PBR 纹理、实景模型和 HDRI 环境光。 [许可](https://polyhaven.com/license)
- [Physically Based](https://physicallybased.info/)　查询材质、光源和相机的物理测量值，按引擎与色彩空间换算基础色、IOR、F0、色温等参数，用于校验 PBR 设置。 [代码](https://github.com/AntonPalmqvist/physically-based-api) · [API](https://api.physicallybased.info/v2) · [许可](https://github.com/AntonPalmqvist/physically-based-api/blob/main/LICENSE)
- [Quixel Megascans](https://www.fab.com/sellers/Quixel%20Megascans?is_free=1)　从 Fab 免费筛选页查找扫描岩石、地表和植被，植物库见 [Quixel Megaplants](https://www.fab.com/sellers/Quixel%20Megaplants)。逐项查看下载与授权条件。 [公告](https://quixel.com/news/update-megascans-are-going-free-again) · [许可](https://www.fab.com/eula)
- [game-assets](https://github.com/Rare-Works/game-assets)　跨库检索 CC0 与 CC-BY 模型、贴图、天空、图标和音效，逐文件核对许可并生成署名。 [许可](https://github.com/Rare-Works/game-assets/blob/main/LICENSE)
- [3D Resources](https://github.com/devanshutak25/3d-resources) · [Magic Tools](https://github.com/ellisonleao/magictools) · [Awesome Gamedev](https://github.com/Calinou/awesome-gamedev)　按扫描、纹理、天空等关键词查目录，回到文件发布页核对许可。
- [ProcThreeTree](https://github.com/SamG-Coder/ProcThreeTree)　用树干、分枝和树冠参数生成树种变体及多级细节。 [编辑器](https://samg-coder.github.io/ProcThreeTree/) · [文档](https://samg-coder.github.io/ProcThreeTree/docs/index.html)
- [Infinigen](https://github.com/princeton-vl/infinigen)　离线生成山地、森林、岩石、室内场景及环境光照。 [许可](https://github.com/princeton-vl/infinigen/blob/main/LICENSE)
- [SAM 3D Objects](https://github.com/facebookresearch/sam-3d-objects/blob/main/doc/setup.md)　从单张照片重建带纹理的道具，复查遮挡面、尺度和支撑点。 [许可](https://github.com/facebookresearch/sam-3d-objects/blob/main/LICENSE)
- [Blender MCP](https://github.com/ahujasid/mcp-for-blender)　通过 MCP 操作 Blender 场景、模型、灯光和相机。
- [3DWorldBuilding](https://github.com/Newzil-git/3DWorldBuilding.skill) · [Blender Skills](https://github.com/EL4CTEO/blender-skills) · [Baku](https://anoma.ly/baku/)　参考 Blender 场景构建、四向检查、展 UV、烘焙和导出。
- [Wave Function Collapse](https://github.com/marian42/wavefunctioncollapse) · [江南老家](https://github.com/garycaogan/gary-hometown-3d)　前者适合补全推定街区的相邻地块，后者可观察门槛、院墙和瓦面的尺度关系。

## 天气、水面与光照

- [NOAA 太阳位置近似算法](https://gml.noaa.gov/grad/solcalc/solareqns.PDF)　根据经纬度、日期和时区计算太阳高度与方位。[环境模块](../assets/environment.mjs)包含可直接调用的实现。
- [Vitrine](https://github.com/felixpy/vitrine) · [实时案例](https://felixpy.com/vitrine)　参考雪河、暴风雨中的平面反射、粒子和遮挡处理。移植 TSL 节点时确认纹理坐标和深度约定。
- [three-waterworks](https://github.com/voyager-so/three-waterworks)　按水体选择河流流向、潮汐、碎浪、湿岸或船尾扰动。静水和缓流可先比较倒影与短波法线。
- [Afterlight](https://developers.openai.com/blog/building-afterlight-with-astra) · [RaySynapse](https://github.com/georgevibing/raysynapse)　前者适合研究静态间接光、动态反射和固定机位回归，后者可参考原生渲染器的实现。
- [Gaffer](https://github.com/gregzaal/Gaffer)　在 Blender 中组织场景灯光和 HDRI 环境光。 [指南](https://github.com/gregzaal/Gaffer/wiki/HDRI-Handler)
- [LYGIA](https://github.com/patriciogonzalezvivo/lygia)　按需选择水波、噪声、光照和颜色函数，区分 GLSL 与 WGSL 实现。
- [GPU Pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer)　在 Three.js 的 WebGL 场景中比较玻璃折射、间接光和摄影棚照明。
- [three.quarks](https://github.com/Alchemist0823/three.quarks)　在 Three.js 场景中编排雨滴、雾气、火焰和火花等粒子。
- [Postprocessing](https://github.com/pmndrs/postprocessing)　为 Three.js 画面组合泛光、色调映射等后期效果。
- [Nightglass](https://github.com/kevintngo/nightglass-afterstrike) · [pixelfx](https://github.com/patch-gg/pixelfx) · [Laigter](https://github.com/azagaya/laigter)　分别参考实时特效、像素风动效和精灵法线工具。提取运动节奏与形状后，按场景重建空间遮挡。
- [Lumen](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine)　Unreal Engine 内置的实时全局光照与反射，随昼夜光照变化更新。
- [Niagara](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-niagara-effects-for-unreal-engine)　Unreal Engine 内置的粒子特效系统，用于烟雾、火焰等效果。

## 大范围场景与性能

- [TokyoRT](https://github.com/threert/TokyoRT)　研究城市分块、层级细节和按运动方向预取。测量目标设备的内存、上传耗时和快速转向时的缺块。
- [ThreeBlood](https://github.com/ThreeNativeHQ/threeblood)　用 Blood 语言移植 Three.js r188 API，经 WebAssembly 与 WebGPU 在浏览器运行，也可编译为 Linux、Windows、macOS、Android 与 iOS 原生程序。 [示例](https://github.com/ThreeNativeHQ/threeblood/tree/main/examples) · [Blood](https://github.com/anomalyco/blood) · [许可](https://github.com/ThreeNativeHQ/threeblood/blob/main/LICENSE)
- [SmartImposter-WebGPU](https://github.com/SamG-Coder/SmartImposter-WebGPU)　研究 WebGPU 远景替代几何，比较代理图与完整模型在轮廓和视差上的差别。
- [meshoptimizer](https://github.com/zeux/meshoptimizer)　简化网格、重排索引和压缩几何，保留轮廓与纹理接缝。
- [OpenUSD](https://openusd.org/release/toolset.html)　交换大型场景、实例、变换、镜头与单位信息。 [许可](https://github.com/PixarAnimationStudios/OpenUSD/blob/dev/LICENSE.txt)

## 角色与物理

- [OpenGame GCD](https://opengame.io/gcd)　按体型和动作找参考，复查骨架、年代与原始模型的分发条件。
- [MPFB](https://github.com/makehumancommunity/mpfb2)　在 Blender 中编辑人物体型、衣物和骨架，准备蒙皮与动作。 [许可](https://github.com/makehumancommunity/mpfb2/blob/master/LICENSE.md)
- [FreeMoCap](https://github.com/freemocap/freemocap)　使用摄像头采集动作，经标定和重定向后检查接触与脚底滑移。 [指南](https://docs.freemocap.org/reference/system-requirements/)
- [Genesis](https://github.com/Genesis-Embodied-AI/genesis-world)　计算刚体、流体和布料运动，可将结果烘焙后交给渲染器。
- [Rapier](https://github.com/dimforge/rapier)　使用 Rust 或 WebAssembly 处理碰撞、载具和破碎物运动。
- [MetaHuman](https://www.metahuman.com/)　创建并动画化写实数字人，含骨架、头发与服装，可在任意引擎或渲染器中使用。 [文档](https://dev.epicgames.com/documentation/en-us/metahuman/metahuman-documentation) · [许可](https://www.metahuman.com/license)
- [Chaos Cloth](https://dev.epicgames.com/documentation/en-us/unreal-engine/cloth-simulation-in-unreal-engine)　Unreal Engine 内置的布料模拟，用于披风与衣物运动。 [Chaos Cloth 面板](https://dev.epicgames.com/documentation/en-us/unreal-engine/panel-cloth-editor-overview)
- [Game Animation Sample](https://www.fab.com/listings/880e319a-a59e-4ed2-b268-b32dac7fa016)　Epic 的 Unreal Engine 动画示例项目，含 500 多个适配 UE5 人形骨架的动捕动画，以及行走、奔跑、跳跃与攀爬的混合系统。 [文档](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine)

## 交互、动画与声音

- [React Three Fiber](https://github.com/pmndrs/react-three-fiber)　使用 React 组件管理 Three.js 场景、相机、交互和界面。
- [GSAP](https://github.com/greensock/GSAP)　为相机参数、图层和界面编排关键帧与缓动曲线。
- [Camera Shakify](https://github.com/EatTheFuture/camera_shakify)　将实拍手持相机运动用于近景，保留稳定的全局与正射机位。 [许可](https://github.com/EatTheFuture/camera_shakify/blob/master/LICENSE_DATA.md)
- [Lottie](https://github.com/airbnb/lottie-web)　在网页播放从 After Effects 导出的矢量动效，适合图标和界面提示。
- [Tone.js](https://github.com/Tonejs/Tone.js)　通过 Web Audio 控制合成音效、事件调度和节拍同步。
- [MMAudio](https://github.com/hkchengrex/MMAudio)　为视频生成与画面同步的环境声和动作声。 [指南](https://huggingface.co/hkchengrex/MMAudio)
- [HyperFrames](https://github.com/heygen-com/hyperframes)　用代码编排字幕、转场和动态图形。 [许可](https://github.com/heygen-com/hyperframes/blob/main/LICENSE)
- [Remotion](https://github.com/remotion-dev/remotion)　用 React 按帧组织镜头、图形和字幕，导出 MP4。
