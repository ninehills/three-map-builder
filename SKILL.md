---
name: three-map-builder
description: 用 Three.js 创建或改进交互式三维地图。适用于从文字、古地图、影像或高程建图，处理地形水系、聚落地标、PBR 材质、光影、四季天气、镜头演示、WebGPU 性能和素材选型。
---

# Three.js 三维地图

先选一个能检验用户目标的视角。俯视图看河道、路网和地标的位置，斜视图看地势与遮挡，近景看尺度、接地和材质。按主要视距分配细节。

新地图可以从一处典型场景做起。例如用一个河湾和一座桥，验证地形、水位、引道、建筑比例和倒影，再沿河扩展。改已有地图时，先运行并保留同机位画面，沿用合适的坐标、资产和渲染管线。

## 按需选读

- [地形与空间关系](references/workflow.md)　从底图确定尺度，处理河床、桥路、聚落和演示。历史场景区分史料所见和艺术推定。
- [GIS 与高程](references/elevation.md)　真实地点先查当地地形数据，用地标配准，按实际高程建模。附[配准](assets/registration.mjs)、[取样](assets/elevation.mjs)和[地形网格](assets/terrain.mjs)示例。
- [建模、材质与光照](references/appearance.md)　从画面现象定位问题，判断哪些细节值得建模，哪些适合用贴图或着色器表现。附 [PBR 材质](assets/surface.mjs)和[渲染检查](assets/render-probe.mjs)示例。
- [环境与水面](references/environment.md)　让天空、地表、植物、水面和粒子共用环境状态。附[日照与天气模块](assets/environment.mjs)。
- [素材、库与案例](references/libraries.md)　按用途选择资源，核对渲染后端、尺度和使用许可。需要生成图像时可参考[配置示例](config/image.json)。

在目标设备上打开成品，比较固定机位，再移动镜头检查穿插、闪烁和远近切换。实测用户会用到的操作。交付时说明入口、关键取舍与验证结果。
