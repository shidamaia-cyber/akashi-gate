# 线上阿卡西之门（Akashi Gate）

一个使用 Vite + React + GSAP 构建的 2.5D 沉浸式世界观入口网页。

项目定位：不是游戏，不是真 3D，不使用 Three.js / WebGL。核心体验是从首页封面进入阿卡西广场，再通过五扇空间之门进入不同主题空间，并通过热点打开展览说明卡。

## 启动

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

构建生产版本：

```bash
npm run build
```

## 用户路径

```text
首页封面
  ↓ ENTER
阿卡西广场
  ↓ 点击五扇门
主题空间
  ↓ 点击热点
展览说明卡
  ↓ 关闭 / 返回广场
阿卡西广场
```

## 主要目录

```text
src/
  assets/
    images/
      plaza/      首页/广场背景图
      doors/      门相关图片预留
      scenes/     五个空间背景图
      effects/    光效图片预留
      exhibits/   展览说明卡图片预留
  components/
    DoorCard.jsx
  config/
    animations.js 动画与互动开关
    plaza.js      广场背景、门热区、调试开关
    spaces.js     空间信息、背景图、热点坐标
    exhibits.js   热点展览说明卡内容
  scenes/
    GateHome.jsx
    GatePlaza.jsx
    SceneView.jsx
```

## 替换广场图

广场背景图放在：

```text
src/assets/images/plaza/
```

然后修改：

```text
src/config/plaza.js
```

当前字段：

```js
plazaBackgroundImage
```

五扇门点击热区也在 `src/config/plaza.js` 的 `doorHotspots` 中配置，单位是百分比：

```js
{ x, y, width, height }
```

调试热区时，把：

```js
showDoorHitboxes: true
```

调好后记得改回 `false`。

## 替换空间图

五个空间背景图放在：

```text
src/assets/images/scenes/
```

然后修改：

```text
src/config/spaces.js
```

每个空间支持这些图片字段：

```js
backgroundImage
midgroundImage
foregroundImage
effectImage
```

目前主要使用 `backgroundImage`。如果为空，会回退到 CSS 渐变占位。

## 修改热点坐标

热点配置在：

```text
src/config/spaces.js
```

每个空间的 `hotspots` 数组里修改：

```js
{
  id,
  label,
  x,
  y,
  type
}
```

`x` 和 `y` 使用百分比坐标。替换空间底图后，通常只需要微调这两个值。

## 修改展览卡文字

展览说明卡内容在：

```text
src/config/exhibits.js
```

通过：

```js
spaceId
hotspotId
```

匹配对应空间和热点。每张卡支持：

```js
heroImage
title
subtitle
body
fact
demoUrl
```

如果 `heroImage` 为 `null`，展览卡会自动使用纯文字版布局。后续要加图，把图片放到：

```text
src/assets/images/exhibits/
```

在 `src/config/exhibits.js` 顶部 import 后，把对应卡片的 `heroImage: null` 改成图片变量即可。当前展览卡图片会完整显示作品截图，不会裁切；如果图片加载失败，会回退为纯文字版布局。

`demoUrl` 用于控制“体验作品 Demo”按钮。如果某个作品暂时没有链接，设置为：

```js
demoUrl: null
```

按钮会自动隐藏。

空间标题下方的介绍、导览语、热点名称和热点短描述在：

```text
src/config/spaces.js
```

常改字段包括：

```js
description
guideText
hotspots[].label
hotspots[].description
hotspots[].actionText
```

## 关闭点亮广场互动

修改：

```text
src/config/animations.js
```

把：

```js
plazaLightInteractionEnabled: false
```

即可隐藏“点亮广场”按钮并关闭粗粒子互动。

常用可调参数：

```js
plazaEnergyParticleCount
plazaEnergyParticleHeight
plazaEnergyParticleSpread
plazaEnergyParticleColors
plazaLightDuration
```

## 导览层开关

空间进入后的策展人导览层在：

```text
src/config/animations.js
```

关闭方式：

```js
sceneGuideEnabled: false
```

导览文案在：

```text
src/config/spaces.js
```

字段为：

```js
guideText
```

## 当前五个空间

- `01` 达芬奇机械工坊
- `02` 牛顿星象实验室
- `03` 哥伦布航海甲板
- `04` 未来AI创造广场
- `05` 作品沉浸展厅
