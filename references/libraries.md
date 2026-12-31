# 地图制作来源

先按任务选择来源，再在目标项目核对版本、渲染后端和许可。代码、素材、权重与服务条款分别核对。记录下载地址、作者、获取日期和校验值。仅整理来源时保留链接，不安装依赖或下载素材。

## 地理与地形

- [GroundsJS](https://maxliebscher.github.io/GroundsJS/)　组合泥土、草地、石板、积雪和车辙等程序化地表。 [图册](https://maxliebscher.github.io/GroundsJS/examples/library.html) · [代码](https://github.com/maxliebscher/GroundsJS) · [许可](https://github.com/maxliebscher/GroundsJS/blob/main/LICENSE)
- [BlenderGIS](https://github.com/domlysz/BlenderGIS)　导入地理影像、数字高程和建筑数据，核对坐标与投影。 [许可](https://github.com/domlysz/BlenderGIS/blob/master/LICENSE)
- [MoGe 2](https://github.com/microsoft/MoGe)　从透视照片估算深度和相机参数，辅助恢复近景空间关系。 [指南](https://huggingface.co/microsoft/moge-2-vits-normal)
- [CesiumJS](https://github.com/CesiumGS/cesium)　查看全球地形、影像与城市，规划从卫星视角向地表过渡的镜头。

## 环境与模型

- [Quixel Megascans](https://www.fab.com/sellers/Quixel%20Megascans?is_free=1)　从 Fab 免费筛选页查找扫描岩石、地表和植被，植物库见 [Quixel Megaplants](https://www.fab.com/sellers/Quixel%20Megaplants)。逐项查看下载与授权条件。 [公告](https://quixel.com/news/update-megascans-are-going-free-again) · [许可](https://www.fab.com/eula)
- [Poly Haven](https://polyhaven.com/)　按尺度查找 PBR 纹理、实景模型和 HDRI 环境光。 [许可](https://polyhaven.com/license)
- [ProcThreeTree](https://github.com/SamG-Coder/ProcThreeTree)　用树干、分枝和树冠参数生成树种变体及多级细节。
- [Infinigen](https://github.com/princeton-vl/infinigen)　离线生成山地、森林、岩石、室内场景及环境光照。 [许可](https://github.com/princeton-vl/infinigen/blob/main/LICENSE)
- [SAM 3D Objects](https://github.com/facebookresearch/sam-3d-objects/blob/main/doc/setup.md)　从单张照片重建带纹理的道具，复查遮挡面、尺度和支撑点。 [许可](https://github.com/facebookresearch/sam-3d-objects/blob/main/LICENSE)
- [Blender MCP](https://github.com/ahujasid/mcp-for-blender)　通过 MCP 操作 Blender 场景、模型、灯光和相机。
- [game-assets](https://github.com/Rare-Works/game-assets)　通过 MCP 从 Poly Haven、ambientCG、Quaternius、KayKit、Kenney、Sketchfab 等来源检索 CC0 与 CC-BY 模型、贴图、天空、图标和音效，逐文件核对许可并生成署名，可写入项目或 Blender、Unity、Godot、Unreal 场景。 [许可](https://github.com/Rare-Works/game-assets/blob/main/LICENSE)

## 水面与光照

- [three-waterworks](https://github.com/voyager-so/three-waterworks)　查找 Three.js 水面渲染方法，按河流、湖泊的尺度检查波纹和岸线。
- [Gaffer](https://github.com/gregzaal/Gaffer)　在 Blender 中组织场景灯光和 HDRI 环境光。 [指南](https://github.com/gregzaal/Gaffer/wiki/HDRI-Handler)
- [LYGIA](https://github.com/patriciogonzalezvivo/lygia)　按需选择水波、噪声、光照和颜色函数，区分 GLSL 与 WGSL 实现。
- [GPU Pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer)　在 Three.js 的 WebGL 场景中比较玻璃折射、间接光和摄影棚照明。
- [three.quarks](https://github.com/Alchemist0823/three.quarks)　在 Three.js 场景中编排雨滴、雾气、火焰和火花等粒子。
- [Postprocessing](https://github.com/pmndrs/postprocessing)　为 Three.js 画面组合泛光、色调映射等后期效果。
- [Lumen](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine)　Unreal Engine 内置的实时全局光照与反射，随昼夜光照变化更新。
- [Niagara](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-niagara-effects-for-unreal-engine)　Unreal Engine 内置的粒子特效系统，用于烟雾、火焰等效果。

## 角色与物理

- [MPFB](https://github.com/makehumancommunity/mpfb2)　在 Blender 中编辑人物体型、衣物和骨架，准备蒙皮与动作。 [许可](https://github.com/makehumancommunity/mpfb2/blob/master/LICENSE.md)
- [FreeMoCap](https://github.com/freemocap/freemocap)　使用摄像头采集动作，经标定和重定向后检查接触与脚底滑移。 [指南](https://docs.freemocap.org/reference/system-requirements/)
- [Genesis](https://github.com/Genesis-Embodied-AI/genesis-world)　计算刚体、流体和布料运动，可将结果烘焙后交给渲染器。
- [Rapier](https://github.com/dimforge/rapier)　使用 Rust 或 WebAssembly 处理碰撞、载具和破碎物运动。
- [MetaHuman](https://www.metahuman.com/)　创建并动画化写实数字人，含骨架、头发与服装，可在任意引擎或渲染器中使用。 [文档](https://dev.epicgames.com/documentation/en-us/metahuman/metahuman-documentation) · [许可](https://www.metahuman.com/license)
- [Chaos Cloth](https://dev.epicgames.com/documentation/en-us/unreal-engine/cloth-simulation-in-unreal-engine)　Unreal Engine 内置的布料模拟，用于披风与衣物运动。 [Chaos Cloth 面板](https://dev.epicgames.com/documentation/en-us/unreal-engine/panel-cloth-editor-overview)

## 交互与动画

- [Camera Shakify](https://github.com/EatTheFuture/camera_shakify)　将实拍手持相机运动用于近景，保留稳定的全局与正射机位。 [许可](https://github.com/EatTheFuture/camera_shakify/blob/master/LICENSE_DATA.md)
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber)　使用 React 组件管理 Three.js 场景、相机、交互和界面。
- [GSAP](https://github.com/greensock/GSAP)　为相机参数、图层和界面编排关键帧与缓动曲线。
- [Lottie](https://github.com/airbnb/lottie-web)　在网页播放从 After Effects 导出的矢量动效，适合图标和界面提示。
- [Game Animation Sample](https://www.fab.com/listings/880e319a-a59e-4ed2-b268-b32dac7fa016)　Epic 的 Unreal Engine 动画示例项目，含 500 多个适配 UE5 人形骨架的动捕动画，以及行走、奔跑、跳跃与攀爬的混合系统。 [文档](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine)

## 影像与声音

- [MMAudio](https://github.com/hkchengrex/MMAudio)　为视频生成与画面同步的环境声和动作声。 [指南](https://huggingface.co/hkchengrex/MMAudio)
- [HyperFrames](https://github.com/heygen-com/hyperframes)　用代码编排字幕、转场和动态图形。 [许可](https://github.com/heygen-com/hyperframes/blob/main/LICENSE)
- [Remotion](https://github.com/remotion-dev/remotion)　用 React 按帧组织镜头、图形和字幕，导出 MP4。
- [Tone.js](https://github.com/Tonejs/Tone.js)　通过 Web Audio 控制合成音效、事件调度和节拍同步。

## 场景与优化

- [SmartImposter-WebGPU](https://github.com/SamG-Coder/SmartImposter-WebGPU)　研究 WebGPU 远景替代几何，比较代理图与完整模型在轮廓和视差上的差别。
- [OpenUSD](https://openusd.org/release/toolset.html)　交换大型场景、实例、变换、镜头与单位信息。 [许可](https://github.com/PixarAnimationStudios/OpenUSD/blob/dev/LICENSE.txt)
- [meshoptimizer](https://github.com/zeux/meshoptimizer)　简化网格、重排索引和压缩几何，保留轮廓与纹理接缝。
