# Three.js 三维地图建造器

**简体中文** · [English](README.en.md) · [建造方法](references/workflow.md) · [素材与工具](references/libraries.md)

`three-map-builder` 是一个面向编程 Agent 的 Skill。给 Agent 一张地图、一份高程数据或一段场景描述，它会按[技能指令](SKILL.md)在你的项目中搭建可交互的 Three.js 三维地图。你可以指定地形、聚落和植被，调整日照、天气与季节，或安排一段可暂停的镜头巡游。

[地形与空间关系](references/workflow.md)提供[控制点配准模块](assets/registration.mjs)。[GIS 与高程](references/elevation.md)演示从底图坐标到[栅格取样](assets/elevation.mjs)和[地形网格](assets/terrain.mjs)的换算。[建模与光照](references/appearance.md)按画面现象给出处理方法，附 [PBR 材质](assets/surface.mjs)和[渲染检查](assets/render-probe.mjs)示例。[环境与水面](references/environment.md)配有可复用的[日照和天气模块](assets/environment.mjs)。场景代码、下载的素材与渲染结果保存在你的项目中。

## 安装

在 macOS 或 Linux 上使用 Codex 时，在终端执行以下命令，将 Skill 安装到[用户技能目录](https://learn.chatgpt.com/docs/build-skills)。

```sh
mkdir -p "$HOME/.agents/skills"
git clone https://github.com/ninehills/three-map-builder.git "$HOME/.agents/skills/three-map-builder"
```

使用其他兼容 `SKILL.md` 的 Agent 时，可[下载 ZIP](https://github.com/ninehills/three-map-builder/archive/refs/heads/main.zip)，解压后将目录改名为 `three-map-builder`，放入该 Agent 的技能目录。确认 `SKILL.md` 位于 `three-map-builder` 的第一层。

## 创建第一张地图

在目标项目中打开 Codex，输入 `$three-map-builder` 调用技能。下面的任务只需要文字描述。

```text
使用 $three-map-builder 在当前项目中创建一张可交互的 Three.js 河谷地图。
河流从西北流向东南。北岸有村庄和农田，南岸有松林，两岸以石桥相连。
先用程序化几何体搭建场景，固定随机种子，把河宽、树木密度和房屋数量写入配置。
支持平视、正射俯视、缩放，以及清晨、黄昏、雨雪和四季切换。
请实际运行页面，检查桥面是否接通道路，切换季节时视角是否保持不变。
交付可编辑的源码、配置和本地启动命令。
```

有参考图时，把图片和下列指令一起交给 Agent。已知距离能帮助确定地图比例。

```text
使用 $three-map-builder 根据附图建图。图上方为北，桥长约 80 米。
以桥心、河湾和道路交叉口作为控制点。先叠加俯视轮廓供我核对，
再制作近景。将图中可见的要素和推断补全的细节分开记录到 record.md。
```

真实地点可以直接给出地名、范围和资料年代。例如“用 $three-map-builder 重建八里桥周边 8 公里，查找可用的高程数据，按历史图还原河道。标出修改过的地形，另选一处地标检查位置误差。”

## 调整地图

| 任务 | 可以向 Agent 指定的要求 |
| --- | --- |
| 地形与水系 | 设定比例、朝向和高程基准，检查岸坡、桥墩与道路衔接。 |
| 村庄与植被 | 沿道路布置宅院，给林地、岸带和农田分别设置树种与密度。 |
| 天气与四季 | 让光照、雾、地表湿度、积雪和植被随环境参数变化。 |
| 镜头与导出 | 设置全景、平视和正射机位，沿多个地标缓慢巡游，导出指定时刻的画面。 |
| 渲染与性能 | 优先使用 WebGPU，记录实际渲染后端、分辨率、帧率及 P95、P99 帧间隔。 |

## 素材与图像生成

[来源索引](references/libraries.md)按地形、建模、光照、特效和场景优化等用途整理资源与案例。按需访问原始发布页，分别核对代码、模型和贴图的许可。在项目中保存作者、来源及使用条件。

需要生成贴图或参考图时，将 [config/image.json](config/image.json) 复制到目标项目，告诉 Agent 使用该副本。按需设置 `provider`。

| `provider` | 配置 |
| --- | --- |
| `gflow`（默认） | 在 `gflow` 下配置本机命令 `binary`、模型 `model`、画幅 `aspect` 和附加参数 `extraArgs`。 |
| `openai-compatible` | 在同名配置中设置 `endpoint`、`model` 和 `options`。默认从环境变量 `MAP_IMAGE_API_KEY` 读取密钥。 |

只在本机环境中设置密钥。纯程序化建图可以跳过图像服务配置。

## 更新

通过上述 Git 命令安装后，可在终端执行以下命令更新技能。

```sh
git -C "$HOME/.agents/skills/three-map-builder" pull --ff-only
```
