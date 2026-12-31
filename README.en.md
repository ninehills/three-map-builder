# Three.js Map Builder

[简体中文](README.md) · **English** · [Workflow](references/workflow.md) · [Assets and tools](references/libraries.md)

`three-map-builder` is a skill for coding agents. Give your agent a map, elevation data, or a written description. It follows the [skill instructions](SKILL.md) to build an interactive Three.js landscape in your project. You can specify terrain, settlements, and vegetation, change the time of day, weather, and seasons, or plan a camera tour that you can pause.

The [terrain guide](references/workflow.md) includes a [control point registration module](assets/registration.mjs). The [elevation guide](references/elevation.md) connects map coordinates to [raster sampling](assets/elevation.mjs) and a [terrain mesh](assets/terrain.mjs). The [rendering guide](references/appearance.md) links visual problems to possible fixes and includes a [PBR material](assets/surface.mjs) and a [render probe](assets/render-probe.mjs). The [weather and water guide](references/environment.md) includes a reusable [sun and weather module](assets/environment.mjs). Scene code, downloaded assets, and rendered output stay in your project. The skill instructions and reference guides are in Chinese.

## Installation

For Codex on macOS or Linux, run these commands in a terminal to install the skill in your [user skills directory](https://learn.chatgpt.com/docs/build-skills).

```sh
mkdir -p "$HOME/.agents/skills"
git clone https://github.com/ninehills/three-map-builder.git "$HOME/.agents/skills/three-map-builder"
```

For other agents that support `SKILL.md`, [download the ZIP](https://github.com/ninehills/three-map-builder/archive/refs/heads/main.zip), extract it, rename the folder to `three-map-builder`, and place it in the agent’s skills directory. Check that `SKILL.md` sits directly inside `three-map-builder`.

## Build your first map

Open Codex in the project where you want to build the map. Mention `$three-map-builder` to invoke the skill. You can start with just a description.

```text
Use $three-map-builder to build an interactive Three.js river valley in this project.
Run the river from northwest to southeast. Place a village and fields on the north
bank, a pine forest on the south bank, and a stone bridge between them.
Start with procedural geometry and a fixed random seed. Make river width, tree
density, and house count editable in a configuration file.
Add eye-level and orthographic overhead views, zoom, dawn and dusk lighting,
rain, snow, and all four seasons.
Run the page. Check that the road meets the bridge at both ends and that changing
seasons preserves the camera position. Deliver editable source files, the
configuration, and a command to run the project locally.
```

If you have a reference map, attach it to the prompt. A known distance helps the agent set the scale.

```text
Use $three-map-builder to reconstruct the attached map. North is up and the
bridge is about 80 metres long. Use the bridge centre, river bends, and road
junctions as control points. Show me the overhead outlines overlaid on the map
before adding close-up detail. In record.md, distinguish features visible on
the map from details inferred to fill gaps.
```

For a real location, specify the place, extent, and period. For example, “Use $three-map-builder to reconstruct the eight kilometres around Baliqiao. Find elevation data and follow the historical river course. Show where the terrain changed and check the position of a landmark you left out of the fit.”

## Refine the map

| Task | What to ask the agent to do |
| --- | --- |
| Terrain and waterways | Set the scale, orientation, and elevation datum. Check bank slopes, bridge piers, and road connections. |
| Villages and vegetation | Place homes along roads. Set tree species and density separately for forests, riverbanks, and farmland. |
| Weather and seasons | Let lighting, fog, surface moisture, snow cover, and foliage respond to environmental settings. |
| Cameras and export | Add panoramic, eye-level, and orthographic views. Plan a slow tour across landmarks and export frames at specific times. |
| Rendering and performance | Prefer WebGPU. Record the active backend, resolution, frame rate, and P95 and P99 frame intervals. |

## Assets and image generation

The [source index](references/libraries.md) groups resources and case studies by task. Follow the original links as needed and check the terms for code, models, and textures separately. Keep attribution, source URLs, and usage terms in your project.

To generate textures or reference images, copy [config/image.json](config/image.json) into your project and tell the agent to use that copy. Select a `provider` in the file.

| `provider` | Configuration |
| --- | --- |
| `gflow` (default) | Set the local executable (`binary`), model (`model`), aspect ratio (`aspect`), and extra arguments (`extraArgs`) in the `gflow` section. |
| `openai-compatible` | Set `endpoint`, `model`, and `options` in the matching section. The default API key environment variable is `MAP_IMAGE_API_KEY`. |

Keep credentials in your local environment. You can skip image service configuration for entirely procedural maps.

## Update

If you installed the skill with Git using the command above, run this in a terminal to update it.

```sh
git -C "$HOME/.agents/skills/three-map-builder" pull --ff-only
```
