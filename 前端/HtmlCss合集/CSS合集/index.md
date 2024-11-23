---
title: CSS合集
description: 深入学习 CSS，提炼 CSS 知识点。
keywords: [css, css3, css 选择器, css 优先级, css 继承, css 盒模型, css 响应式设计, css 动画, css 媒体查询, css 伪类与伪元素, css 性能优化, css 兼容性]
---

## CSS 合集
::: tip 主要考察点
选择器的优先级、盒模型、Flexbox 与 Grid 布局、响应式设计、CSS3 动画效果、媒体查询、伪类与伪元素、CSS 性能优化以及跨浏览器兼容性问题。
:::

### 有哪些 CSS 选择器 ? 请分别介绍 ?
- **基础选择器**：类型选择器、类选择器、ID选择器、通配符选择器
- **层次选择器**：后代选择器、子选择器、相邻兄弟选择器、通用兄弟选择器
- **属性选择器**：如 `[attr=value]`
- **伪类选择器**：如 `:hover`、`:nth-child()`
- **伪元素选择器**：如 `::before`、`::after`
::: details 通配选择器
- 语法: `*`
- 作用: 选择所有元素
- 优先级权重: 0
```css
* {
  margin: 0;
  padding: 0;
}
```
:::
::: details 元素选择器（标签选择器）
- 语法: `element`
- 作用: 选择所有指定的元素
- 优先级权重: 1
```css
p {
  color: blue;
}
```
:::
::: details 伪元素选择器
- 语法: `::pseudo-element`
- 作用: 选择元素的某个部分，如首字母、首行等
- 优先级权重: 1
```css
p::first-line {
  font-weight: bold;
} 
```
:::
::: details 后代选择器
- 语法: `ancestor descendant`
- 作用: 选择所有属于指定祖先元素的后代元素
- 优先级权重: 2
```css
div p {
  color: red;
}
```
:::
::: details 子元素选择器
- 语法: `parent > child`
- 作用: 选择所有属于指定父元素的直接子元素
- 优先级权重: 2
```css
ul > li {
  list-style: none;
}
```
:::
::: details 相邻兄弟选择器
- 语法: `previous + next`
- 作用: 选择紧接在指定元素后的相邻兄弟元素
- 优先级权重: 2
```css
h1 + p {
  margin-top: 0;
}
```
:::
::: details 通用兄弟选择器
- 语法: `previous ~ siblings`
- 作用: 选择指定元素之后的所有兄弟元素
- 优先级权重: 2
```css
h1 ~ p {
  color: grey;
}
```
:::
::: details 类选择器
- 语法: `.class`
- 作用: 选择所有具有指定类名的元素
- 优先级权重: 10
```css
.intro {
  font-size: 14px;
}
```
:::
::: details 属性选择器
- 语法: `[attribute]`
- 作用: 选择具有指定属性的所有元素
- 优先级权重: 10
```css
[type="text"] {
  border: 1px solid;
} 
```
:::
::: details 伪类选择器
- 语法: `:pseudo-class`
- 作用: 选择特定状态的元素，如悬停、焦点等
- 优先级权重: 10
```css
a:hover {
  color: red;
}
```
:::
::: details 属性值选择器
- 语法: `[attribute=value]`
- 作用: 选择具有指定属性值的所有元素
- 优先级权重: 10
```css
[type="button"] {
  background: green;
}
```
:::
::: details 部分属性值选择器
- 语法: `[attribute^=value]`
- 作用: 选择指定属性值以某个值开头的元素
- 优先级权重: 10
```css
[class^="btn-"] {
  padding: 5px;
}
```
- 语法: `[attribute$=value]`
- 作用: 选择指定属性值以某个值结尾的元素
- 优先级权重: 10
```css
[href$=".pdf"] {
  color: red;
}
```
- 语法: `[attribute*=value]`
- 作用: 选择指定属性值包含某个值的元素
- 优先级权重: 10
```css
[title*="hello"] {
  font-style: italic;
}
```
:::
::: details 群组选择器
- 语法: `selector1, selector2`
- 作用: 选择多个元素，并对它们应用相同的样式
- 优先级权重: 根据其中优先级最高的选择器确定
```css

```
:::
::: details 通配选择器
- 语法:
- 作用:
- 优先级权重:
```css
h1, h2, h3 {
  margin: 0;
} 
```
:::
::: details ID选择器
- 语法: #id
- 作用: 选择具有指定ID的单个元素
- 优先级权重: 100
```css
#header {
  background: yellow;
}
```
:::

### 如何计算 CSS 的优先级 ?
::: details 优先级等级
从高到低，依次为：
- 内联样式（直接在 HTML 元素上的 `style` 属性）。
- ID 选择器（如 `#id`）。
- 类选择器、属性选择器和伪类选择器（如 `.class`、`[attr=value]`、`:hover`）。
- 元素选择器和伪元素选择器（如 `div`、`::before`）。
- 通配符选择器（如 `*`）、后代选择器（如 `div p`）、子选择器（如 `div > p`）等组合选择器。
:::
::: details 优先级计算
按照以下方式计算选择器的权重：
- 每个内联样式加 1000 分。
- 每个 ID 选择器加 100 分。
- 每个类选择器、属性选择器和伪类选择器加 10 分。
- 每个元素选择器和伪元素选择器加 1 分。
:::
::: details 比较优先级
根据上述计算结果进行比较，分数高的优先级高。若优先级相同，则后定义的样式优先。
```html
<div id='div' class='div'>测试 CSS 优先级</div>
<style>
/* 优先级为 `100` */
#div {
  width: 100px;
  height: 100px;
  color: red;
}
/* 优先级为 `10` */
.div {
  border: 1px solid #333;
  color: green;
}
/* 优先级为 `1` */
div {
  font-size: 16px;
  color: #333;
  /* color: blue !important; 若 !important 优先级最高 */
}
</style>
```
:::
#### 补充
::: details 更为详细的权重值表格
| 选择器类型  |    格式    | 优先级权重 |
| ---------- | :--------: | -------:  |
| ID选择器    |     #id    |    100    |
| 类选择器    | .classname  |    10    |
| 属性选择器  | a[ref="eee"] |   10    |
| 伪类选择器  | li:last-child |  10    |
| 标签选择器  |      div    |    1     |
| 伪元素选择器 |  li:after  |    1     |
| 相邻兄弟选择器 | h1 + p |    0    |
| 子选择器  | ul > li |    0    |
| 后代选择器  | li a |    0    |
| 通配符选择器  | * |    0    |
:::
> [!WARNING] 注意事项
> - !important 声明的样式的优先级最高。
> - 优先级相同：如果优先级相同，则最后出现的样式生效。
> - 继承样式：继承得到的样式的优先级最低。
> - 权值为 0：通用选择器（*）、子选择器（>）和相邻同胞选择器（+）的权值为 0。
> - 内联样式 > 内部样式 > 外部样式 > 浏览器用户自定义样式 > 浏览器默认样式。

### CSS 中可继承与不可继承属性有哪些 ?
CSS 中的属性分为可继承和不可继承两类。可继承属性会从父元素传递给子元素，而不可继承属性则只应用于定义它们的元素。一般来说，可继承属性主要涉及文本和字体相关的属性，以及一些布局相关属性。
::: details 可继承属性
- `color`
- `font-family`
- `font-size`
- `font-style`
- `font-variant`
- `font-weight`
- `letter-spacing`
- `line-height`
- `text-align`
- `text-indent`
- `text-transform`
- `visibility`
- `white-space`
- `word-spacing`
:::
::: details 不可继承属性
- `background`
- `border`
- `display`
- `height`
- `margin`
- `padding`
- `width`
- `position`
- `top`, `right`, `bottom`, `left`
- `z-index`
- `float`
- `clear`
:::
::: details 补充
- **默认值和继承**: 某些CSS属性虽然不是继承属性，但它们在没有明确定义时，某些浏览器会默认继承。例如，`line-height` 通常会被继承用于更好的文本对齐。
- **`inherit` 关键字**: 明确地让某个属性继承其父元素的值。
```css
.child {
  color: inherit; // 强制继承父元素的文字颜色
}
```
- **全局关键字**
  - `initial` ：把属性设置为其默认值。
  - `unset` ：对于可继承属性，行为与 `inherit` 相同；对于不可继承属性，行为与 `initial` 相同。
- **特殊情况**：有一些属性是部分可继承的，比如 `list-style` 属性，其中 `list-style-type` 和 `list-style-position` 是可继承的，而 `list-style-image` 则不是。 
:::

### CSS 中 display 属性的值及其作用
`display` 属性是用于定义元素的显示，即元素应如何在页面上布局和显示。每种取值都影响元素的渲染方式和布局特性。以下是常见的 `display` 属性值及其作用。
- **`flex`**: 将元素显示为弹性容器，子元素使用弹性布局。
- `inline-flex`: 将元素显示为行内弹性容器，子元素使用弹性布局。
- **`grid`**: 将元素显示为网格容器，子元素使用网格布局。 
- `inline-grid`: 将元素显示为行内网格容器，子元素使用网格布局。
- `none`: 元素不显示，并且不会占据任何空间。
- `block`: 元素显示为块级元素，占据一整行。
- `inline`: 元素显示为行内元素，不会在前后产生换行。
- `inline-block`: 元素显示为行内块级元素，不会换行，但可以设置宽高。
- `table`: 将元素显示为块级表格容器。
- `table-row`: 将元素显示为表格行。
- `table-cell`:	将元素显示为表格单元格。
- `table-row-group`: 将元素显示为表格行组。
- `table-header-group`: 将元素显示为表格头部组。
- `table-footer-group`: 将元素显示为表格底部组。
- `table-column`: 将元素显示为表格列。
- `table-column-group`: 将元素显示为表格列组。
- `table-caption`: 将元素显示为表格标题。
- `list-item`: 将元素显示为列表项，并带有列表标记。
- `initial`: 将 `display` 属性设置为默认值。
- `inherit`: 继承父元素的 `display` 属性值。
::: details Flex 布局
Flexbox 是一种**一维布局模型**，可以在容器内排列子元素，使其能够以灵活和直观的方式布局和对齐。
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Flexbox Demo</title>
  <style>
    .container {
      display: flex;
      flex-direction: row; /* 可以设置为 row, column, row-reverse, column-reverse */
      justify-content: center; /* 可以设置为 flex-start, flex-end, center, space-between, space-around */
      align-items: center; /* 可以设置为 flex-start, flex-end, center, baseline, stretch */
      height: 100vh;
    }
    .box {
      width: 100px;
      height: 100px;
      margin: 10px;
      background-color: #f06;
      color: white;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="box">1</div>
    <div class="box">2</div>
    <div class="box">3</div>
  </div>
</body>
</html>
```
- `display: flex;`: 将容器设为弹性容器。
- `flex-direction: row;`: 设置主轴方向，可以为行或列。
- `justify-content: center;`: 设置主轴方向上的对齐方式。
- `align-items: center;`: 设置交叉轴方向上的对齐方式。
- `.box`: 子项的样式，设置宽高和背景颜色等。
:::
::: details Grid 布局
CSS Grid 是一种**二维布局模型**，可以在行和列的基础上定义布局。
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Grid Layout Demo</title>
  <style>
    .container {
      display: grid;
      grid-template-columns: repeat(3, 1fr); /* 创建3列，宽度相等 */
      grid-gap: 10px; /* 网格间的间隙 */
      height: 100vh;
      padding: 10px;
    }
    .box {
      background-color: #f06;
      color: white;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="box">1</div>
    <div class="box">2</div>
    <div class="box">3</div>
    <div class="box">4</div>
    <div class="box">5</div>
    <div class="box">6</div>
  </div>
</body>
</html>
```
- `display: grid;`: 将容器设为网格容器。
- `grid-template-columns: repeat(3, 1fr);`: 定义3列，宽度相等。
- `grid-gap: 10px;`: 设置网格项之间的间隙。
- `.box`: 子项的样式，设置高度和背景颜色等。
:::

### 利用 CSS 隐藏元素的方法有哪些 ?
::: details display: none; 
元素不显示，并且不占据任何空间。
```css
.display-none {
  display: none;
}
```
:::
::: details visibility: hidden;
元素不可见，但仍占据空间。
```css
.visibility-hidden {
  visibility: hidden;
}
```
:::
::: details opacity: 0;
元素完全透明，但仍占据空间并且可以交互。
```css
.opacity-zero {
  opacity: 0;
}
```
:::
::: details position: absolute; left: -9999px;
将元素移出可视区域。
```css
.position-absolute {
  position: absolute;
  left: -9999px;
}
```
:::
::: details height: 0; overflow: hidden;
将元素高度设为0，并隐藏其内容。
```css
.height-zero {
  height: 0;
  overflow: hidden;
}
```
:::
::: details clip: rect(0, 0, 0, 0);
将元素裁剪为不可见的区域。
```css
clip-rect {
  position: absolute;
  clip: rect(0, 0, 0, 0);
}
```
:::
::: details transform: scale(0); 
将元素缩放到不可见。
```css
.transform-scale {
  transform: scale(0);
}
```
:::
::: details 补充
- `display: none;` 和 `visibility: hidden;` 是最常用的隐藏元素的方法，分别适用于完全移除和保留布局空间的场景，适用于大多数情况。
- `opacity: 0;` 适用于需要隐藏但仍希望元素保持交互的情况。
- `height: 0;` 和 `overflow: hidden;` 适用于需要在动画中隐藏和显示元素的情况。
- 负的 `z-index` 和 `clip-path` 适用于需要特殊裁剪和层级控制的情况。
- 移出视口 适用于临时将元素从可视区域移除的情况。
- `transform: scale(0);` 适用于通过变换效果隐藏元素的情况。
- 性能影响：`display: none;` 和 `visibility: hidden;` 通常对初始渲染性能友好，但动态操作时可能有性能影响。其他方法由于元素仍然参与渲染和布局，对性能有一定影响。
:::

### 使用 link 和 @import 引用 CSS 的区别
| 特性	| `<link>` 标签	| `@import` |
| :----- | :----- | :----- |
| 用法 |	在 HTML 文档的 `<head>` 部分使用 |	在 CSS 文件或 `<style>` 标签内使用 |
| 加载顺序	| 页面加载时立即加载样式表 |	在加载包含它的 CSS 文件后加载 |
| 浏览器支持	| 支持所有主流浏览器 |	支持 IE5+ 和所有现代浏览器 |
| 性能	| 加载并行进行，速度较快 |	加载顺序依赖，速度较慢 |
| DOM 可操作性 |	可通过 JavaScript 操作和控制 |	不易通过 JavaScript 操作 |
| 样式权重 |	样式权重相同 |	样式权重相同 |

为了提高页面加载性能和保持较好的浏览器兼容性，推荐使用 `<link>` 标签来引入 CSS 样式，但在某些情况下，为了实现样式模块化，可以在 CSS 文件中使用 `@import` 规则，不过需注意其对性能的影响。

::: details `<link>`
用于 HTML 文档中引用 CSS 文件，因为其加载速度更快，兼容性更好，并且可以通过 JavaScript 操作。
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Link vs Import</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <h1>Hello, world!</h1>
  </body>
</html>
```
:::
::: details `@import`
可以在 CSS 文件中引用其他 CSS 文件，但由于加载速度较慢，不建议在需要高性能的应用中使用。
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Link vs Import</title>
    <style>
      @import url("styles.css");
    </style>
  </head>
  <body>
    <h1>Hello, world!</h1>
  </body>
</html>
```
:::

### CSS 中 transition 和 animation 的区别 <Badge type="warning" text="CSS3" />
- `transition` 是用于定义元素属性变化时的过渡效果。它需要触发某个事件（如鼠标悬停、点击等）来启动。简单来说，`transition` 只能在两个状态之间转换，并且需要一个触发条件。
- `animation` 提供了更多的控制选项，它允许我们定义关键帧（keyframes），并且可以在复数个状态之间进行变化。`animation` 可以在页面加载时自动开始运行，不需要特定的触发事件。
::: details transition
- 只能从一种状态过渡到另一种状态。
- 需要一个触发条件来启动。
- 简单且适合属性变化较少的动画效果。
```css
.box {
  width: 100px;
  height: 100px;
  background-color: red;
  transition: width 2s, height 2s, background-color 2s;
}

.box:hover {
  width: 200px;
  height: 200px;
  background-color: blue;
}
```
当 `.box` 触发了 `:hover` 事件（鼠标悬停）时，元素的 `width、height` 和 `background-color` 会在2秒内平滑地从初始状态过渡到目标状态。
:::
::: details animation
- 可以定义多个关键帧，实现更复杂的动画。
- 不需要触发条件即可自动启动。
- 更灵活，适用于复杂动画效果。
```css
@keyframes example {
  from { background-color: red; }
  to { background-color: yellow; }
}

.box {
  width: 100px;
  height: 100px;
  background-color: red;
  animation: example 5s infinite;
}
```
在这个 `animation` 示例中，我们定义了一个名为 `example` 的关键帧动画。`.box` 元素的 `background-color` 会在5秒内从红色过渡到黄色，并且会无限循环。
:::

### display:none 与 visibility:hidden 的区别 ?
- `display: none` 会**完全从页面上移除该元素**，**元素占用的空间也会被移除**，相当于这个元素从未存在过，因此它后面的元素会顶上来，并重新排列。
- `visibility: hidden` 则是**将元素设置为不可见**，但**元素依然占据它原本的空间**，页面的布局不会变化，只是看不到这个元素。
::: details 补充
- 性能影响：
  - `display: none`：浏览器不会为这个元素进行绘制和事件处理，因此性能上来说更有效率；特别是在一些需要频繁添加和移除元素的场景中，使用 `display: none` 更为适合。
  - `visibility: hidden`：浏览器仍然需要保留这个元素的布局信息，且会绘制这个元素只是渲染为不可见状态，因此会占用更多的内存和资源。
- 动画效果：
  - `display: none`：通常不能直接使用 CSS 的动画或过渡（transition）来实现显示和隐藏，因为display属性不能过渡。你需要通过如改变opacity、height等属性来达到类似的动画效果。
  - `visibility: hidden`：可以与 CSS 的动画和过渡效果结合使用，平滑地使元素从可见到不可见，或从不可见到可见。
- 交互性：
  - `display: none`：元素不在文档流中，用户不能与这个元素进行任何交互。
  - `visibility: hidden`：元素虽然不可见，但仍然在文档流中，用户不能看到，但仍能通过光标和键盘等进行交互（如果通过 CSS 控制指针事件，则用户鼠标可能不会触发该元素上的事件）。
- 页面重新布局：
  - `display: none`：会触发页面的重新布局（reflow），因为它对页面的布局有显著影响。
  - `visibility: hidden`：不会触发重新布局（reflow），只会重绘（repaint）元素。
:::

### 说说你对盒模型的理解 
盒模型是 CSS 中的一个重要概念，用于描述元素在网页布局中的空间占用。它包含了四个主要部分：
- 内容(content)：这是元素的实际内容，文本或图片等。
- 内边距(padding)：紧贴内容区域内的一层区域，用以定义内容与边框之间的距离。
- 边框(border)：包围内容和内边距的一层线条，可以设置其宽度、样式和颜色。
- 外边距(margin)：位于边框外的一层区域，用以定义元素与相邻元素之间的距离。
总结来说，盒模型是理解和处理元素在网页中的布局和间距的基础。
::: details 补充
- 标准盒模型和IE盒模型：
  - 标准盒模型（W3C Model）：内容宽度只包含 content 部分，padding、border 和 margin 会额外增加到总宽度和高度。
  - IE盒模型（怪异盒模型）：内容宽度包含 content + padding + border，也就是说设置的宽度就包括了 padding 和 border。
```css
/* 可以使用 CSS 中的 box-sizing 属性来切换这两种模型 */
.box {
  box-sizing: content-box; /* 标准盒模型 */
}
.box {
  box-sizing: border-box; /* IE盒模型 */
}
```
- 应用场景：
  - 标准盒模型在做精确的尺寸和间距控制时更方便，适用于大多数场景。
  - IE盒模型在处理多层嵌套的布局时，更容易调整和理解整体宽度和高度。
- 调整和调试工具：
  - 浏览器开发者工具的“元素”界面，可以清晰地展示每个 HTML 元素的盒模型，查看其 `padding`、`border` 和 `margin`。
  - 使用 CSS 灵活调节: 像 `padding`, `margin`, 和 `border` 属性都可以分别设置不同的方向（如 `padding-left`, `margin-top` 等），帮助实现更复杂的布局。
- 与响应式设计结合：
  利用盒模型结合 CSS 媒体查询，可以更好地实现响应式设计，根据不同屏幕尺寸灵活调整盒模型的各属性值，保证界面设计在各种设备上的一致性和美观。
:::

### CSS3 中有哪些新特性 ?
::: details 盒子模型（Box Model）
在 CSS3 中，`box-sizing` 属性可以设置为 `content-box` 或 `border-box`。前者是默认值，后者则包括内边距和边框，使得盒子的尺寸计算更直观。可以更好地控制元素的尺寸和边框。
:::
::: details 背景与边框（Backgrounds and Borders）
- 多重背景允许你为一个元素设置多个背景图片，并使用不同的位置和大小。
- `border-image` 属性可以使用图片作为边框，这使得设计更加灵活和生动。
:::
::: details 文本效果（Text Effects）
- `text-shadow` 可以为文本添加阴影效果，增加视觉层次感。
- `word-wrap: break-word` 可以在必要时断行，避免长单词溢出容器。
:::
::: details 变形和过渡（Transforms and Transitions）
- `transform` 属性可以对元素进行平移（`translate`）、旋转（`rotate`）、缩放（`scale`）等变形操作。
- `transition` 属性可以为元素的属性变化设置动画效果，参数包括属性名、持续时间、过渡效果等。
:::
::: details 动画（Animations）
使用 `@keyframes` 规则定义动画的各个关键帧，然后通过 animation 属性引用这些动画。
:::
::: details 多列布局（Multi-column Layout）
通过 `column-count` 和 `column-gap` 等属性，可以简单地将文本内容分为多列。
:::
::: details Flexbox 和 Grid 布局
- Flexbox 布局是一维的，专注于行或列的布局，常用于简单的导航菜单和弹性盒子布局。
- Grid 布局是二维的，可以同时控制行和列，更适合复杂的布局。
:::
::: details 媒体查询（Media Queries）
媒体查询让开发者可以针对不同设备和屏幕尺寸编写不同的样式，从而实现响应式布局。
:::
::: details 自定义属性（CSS 变量）
使用 `--variable-name` 的格式定义变量，然后通过 `var(--variable-name)` 引用这些变量。适用于重复使用的值，如颜色、字体大小等。
:::
::: details 伪类和伪元素
`:nth-child()` 允许更复杂的元素选择规则，适用于样式交替或循环的情况。
`::before` 和 `::after` 可以在元素内部添加内容，常用于装饰性效果。
:::

### 什么是替换元素 ? 说说其概念及计算规则 ?
::: details 含义
替换元素是指在CSS中，元素的内容不是由CSS所控制的，而是由外部资源来决定的，例如图像 (`<img>`)、视频 (`<video>`)、嵌入内容 (`<iframe>`) 等。这类元素的内容及尺寸通常是由其自身的属性或外部资源来决定，浏览器根据资源的固有尺寸来渲染这些元素。 
- `<img>`：显示外部图片。
- `<video>`：嵌入外部视频。
- `<object>`：嵌入外部对象资源。
- `<embed>`：嵌入外部程序或插件。
- `<iframe>`：嵌入一个文档中的另一个HTML文档。
:::
::: details 计算规则
- **固有尺寸**：替换元素通常会有一个固有尺寸，即资源本身的宽度和高度，如图片的分辨率。
- **宽度和高度属性**：可以通过CSS或者HTML属性明确设置替换元素的宽高。注意：CSS中的 `width` 和 `height` 属性是用来覆盖固有尺寸的。
- **默认盒模型**：替换元素通常默认使用内容盒模型（`content-box`），即属性 `box-sizing` 默认为 `content-box`。在这个模型下，宽度和高度不包括内边距和边框。
- **CSS规则**：可以通过CSS规则对替换元素进行进一步的样式设置，如边框 (`border`)、内边距 (`padding`)、外边距 (`margin`) 等。
:::
::: details 补充
- 注意事项
  - **在响应式设计中的应用**：替换元素在响应式设计中经常需要使用，如对图片使用百分比的宽高设置，以便在不同设备上适应窗口尺寸。
  - **兼容性问题**：老旧浏览器对某些替换元素的支持可能存在兼容性问题，需要做额外的处理。
- 替换元素和非替换元素的对比
  - **控制内容的不同**：替换元素的内容是外部资源，内容不是由HTML本身的标签和文本定义的。而非替换元素由标签和文本内容组成，完全受CSS控制。
  - **固有尺寸**：替换元素有固有尺寸，而非替换元素的尺寸完全受CSS控制。
:::

### iframe 嵌套在页面中时，如何通过子容器改变父容器的宽高和 url 呢 ?
::: details 父子页面交互
父页面访问子页面: 通过 `contentWindow` 属性访问子页面的内容和方法。
```html
<!-- parent.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Parent Page</title>
</head>
<body>
  <iframe id="childFrame" src="child.html"></iframe>
  <script>
    window.addEventListener('message', function(event) {
      console.log('Received message from parent:', event.data);
      // 从 data 中获取到子页面的高度和宽度
      // 重新设置父页面的高度和宽度
    });
  </script>
</body>
</html>
```
子页面访问父页面: 通过 `window.parent` 访问父页面的内容和方法。
```html
<!-- child.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Child Page</title>
</head>
<body>
  <script>
    function sendMessageToParent() {
      // 传递页面渲染的高度和宽度 给父页面
      window.parent.postMessage('Hello from Child', '*');
    }
  </script>
  <button onclick="sendMessageToParent()">Send Message to Parent</button>
</body>
</html>
```
:::
#### 补充
::: details URL 替换规则
子页面 URL 替换: 父页面可以通过更改 `iframe` 的 `src` 属性来替换子页面的 URL。
```js
document.getElementById('childFrame').src = 'newChild.html';
```
父页面 URL 替换: 子页面可以通过 `window.location.href` 来替换父页面的 URL。
```js
window.parent.location.href = 'newParent.html';

window.top.location.href = 'newParent.html';
```
:::
::: details 判断是否为当前容器
要判断脚本是否在当前容器（即顶层窗口）中运行，可以使用 `window.top` 和 `window.self` 属性。如果它们相等，则当前窗口是顶层窗口。
```js
if (window.top === window.self) {
  console.log('This is the top-level window.');
} else {
  console.log('This is an iframe.');
}
```
:::
::: details 安全性考虑
当进行跨域父子页面交互时，需要注意以下安全性问题：
- **使用`postMessage`**：在跨域情况下，建议使用 `window.postMessage` 方法进行安全通信。
- **验证消息来源**：在接收消息时，验证消息的来源以防止安全漏洞。
```js
window.addEventListener('message', function(event) {
  if (event.origin !== 'https://trusted-origin.com') {
    return; // 忽略不可信的消息
  }
  // 处理可信的消息
  console.log('Received message:', event.data);
});
```
- **CSP（内容安全策略）**：使用 CSP 头部来限制嵌入内容的来源，减少被恶意攻击的风险。
```html
<meta http-equiv="Content-Security-Policy" 
content="default-src 'self'; frame-src 'self' https://trusted-origin.com;">
```
:::

### 说说你对 line-height 的理解及其赋值方式 
::: details 含义
`line-height` 是 CSS 中一个很重要的属性，它主要用于控制行高，也就是多行文本之间的垂直间距。这个属性对文本的可读性和布局有很大影响。
:::
::: details 作用
`line-height` 的主要作用是定义行与行之间的距离，它不仅影响文本的垂直空间，还能间接作用于元素的高度计算。
:::
::: details 常见的 `line-height` 赋值方式
**数字值**：例如 `line-height: 1.5`，这种方式是一个无单位的乘数，会根据字体大小计算实际的行高。

**百分比**：例如 `line-height: 150%`，这种方式以当前字体大小为基准，设置的百分比值作为行高。

**长度值**：例如 `line-height: 20px`，直接使用具体的长度单位来设置行高。

**关键字**：常见的关键字有 `normal`，浏览器会根据默认算法来计算行高，一般接近 1.2 到 1.4 倍的字体大小。
:::
::: details `line-height` 的一些细节和使用技巧
**继承性**：

`line-height` 是一个继承属性，这意味着它会从父元素继承值。如果你在父元素上设置了 `line-height`，子元素会自动继承这个值，除非子元素有自己定义的 `line-height`。这在布局时特别有用，因为你可以设置一次，全局应用。


**合适值的选取**：

在选择 `line-height` 时，通常建议使用无单位的数字值，比如 1.5，这能更好地与不同字体和字号适应。如果使用具体长度（如 `20px`），在响应式设计中可能会遇到一些问题。


**行内元素的影响**：

`line-height` 可以被行内元素影响。例如，如果一个 `<span>` 有自己的 `line-height`，它会影响整个行高。这在处理多种字体混排时需要特别注意。

**与 `vertical-align` 的关系**：

`line-height` 的另一个有趣点是与 `vertical-align` 属性的关系。如果你想水平居中文本或图片，通过同时调整 `line-height` 和 `vertical-align` 属性，可以达到很好的效果。


**行高塌陷**：

使用 `line-height` 还需要注意的一个问题是行高塌陷。比如，有时候我们设置了一个父元素的 `line-height`，但由于子元素设置了较大的行高，会导致整体的行高被撑开，这在设计布局时需要特别注意和调整。
:::


### ::before 和 :after 的双冒号和单冒号有什么区别 ? <Badge type="warning" text="伪类" />
`::before` 和 `:after` 是 CSS 的伪元素，用于在元素的内容之前或之后插入额外的内容。

双冒号和单冒号的不同之处在于

双冒号（`::`）是 CSS3 的语法
单冒号（`:`）是 CSS2 中的旧语法
浏览器出于向后兼容的原因，同时支持这两种语法。

::: details 补充
**伪元素与伪类区别**：
- 伪元素（pseudo-elements）用来选中元素的某一部分内容，如第一个字母、第一个行，或者在内容之前或之后插入内容。典型的伪元素包括 `::before`、`::after`、`::first-letter` 等。
- 伪类（pseudo-classes）用于选择元素的一种特定状态，如 `:hover`、`:active`、`:nth-child` 等。

**CSS2 与 CSS3 的历史发展**：
- 在 CSS2 规范中，伪元素仅有单冒号（`:`）语法。
- 当 CSS3 规范提出时，为了与伪类区分，规定伪元素使用双冒号（`::`）语法。
- 但是为了向后兼容，单冒号的写法仍然被支持。这种变化旨在提高 CSS 语法的清晰度和可维护性。

**浏览器兼容性问题**：几乎所有现代浏览器都支持双冒号和单冒号语法，但若需要支持非常老旧的浏览器，如 IE8 及更早版本，建议使用单冒号语法。

**实践应用**：利用 `::before` 和 `::after` 伪元素，可以在不修改 HTML 结构的情况下，进行页面视觉效果的增强，例如图标、修饰符等。
```css
.example::before {
  content: "★";
  color: gold;
  margin-right: 5px;
}
.example::after {
  content: "Read More";
  color: blue;
}
```
:::

### Sass、Less 是什么 ? 为什么要使用它们 ?
Sass 和 Less 是两种动态样式表语言（也被称为CSS预处理器），它们被用于编写更简洁、可维护和灵活的CSS代码。通过使用 Sass 和 Less，开发者能够利用变量、嵌套规则、混合、运算以及函数等特性，极大地提高了CSS的可重用性和扩展性。
#### 补充
::: details Sass 和 Less 的定义
**Sass（Syntactically Awesome Stylesheets）**：是由 Hampton Catlin 和 Natalie Weizenbaum 开发的一种 CSS 预处理器。Sass 有两种语法，缩进式语法（.sass 文件）和 SCSS 语法（.scss 文件），其中 SCSS 是 Sass 的扩展，会更接近 CSS 的语法。

**Less（Leaner Style Sheets）**：是由 Alexis Sellier 开发的 CSS 预处理器。Less 允许开发者以更动态的方式编写 CSS。在语法上，Less 与 CSS 非常接近，减少了学习成本。
:::
::: details 为什么使用 Sass 和 Less
**变量**：通过变量，可以减少重复代码，便于全局修改。例如，定义颜色变量，一个地方改动，全局生效。

**嵌套**：支持嵌套结构，让样式表更具层次性和可读性。有点像编写HTML结构，通过嵌套，可以更清晰地表达层级关系。

**混合（Mixins）**：把一段可复用的样式定义成一个混合，这样在使用时可以像调用函数一样，避免重复撰写冗长的属性集合。

**运算**：能够进行数学运算，使得样式的编写更灵活，比如计算长度、宽度、边距、填充等。

**继承**：通过继承来简化代码，减少冗余，增强样式的可维护性。

**函数**：支持定义自己的函数，对样式进行逻辑处理和计算，使得样式更加智能化。
:::
::: details 实际应用中的好处
**提高开发效率**：重复代码少了，创建和维护样式的时间显著减少。

**提升样式一致性**：通过预处理器的特性，避免了样式表的分散和凌乱，全面提升了样式的一致性。

**增强代码可维护性**：当需要改变某个全局变量（如主色调）时，只需要改变一处即可，无需找到每一个地方逐一修改。

**分工协作更轻松**：预处理器文件可以分模块管理，团队成员可以各自负责一部分，提升协作性。
:::
::: details 相互比较
**语法差异**：Sass 有两种语法(Sass 和 SCSS)，而 Less 只有一种。SCSS 与 CSS 十分相似，学习曲线较平缓。

**社区支持**：Sass 的社区贡献较活跃，尤其在一些新特性和组件库的支持上（例如 Bootstrap 选择了 Sass）。

**功能特性**：虽然两者具备众多相似的特性，但Sass在某些高级功能（如函数和高级选择器的支持）上表现更加突出。
:::

### z-index 属性在什么情况下会失效 ?
元素的定位方式不是 `position:absolute`、`position:relative`、`position:fixed` 或 `position:sticky`。

`z-index` 值设置为 `auto` 值。

元素不在同一个堆叠上下文中。

::: details 补充
**堆叠上下文（stacking context）**

当一个元素拥有特定的 CSS 属性时，会创建一个新的堆叠上下文。新堆叠上下文中的子元素会按照它们的 `z-index` 属性在父亲堆叠上下文之中进行相对的排列。以下这些情况都会创建新的堆叠上下文：
- 设置了 `position` 属性为 `absolute`、`relative`、`fixed` 或 `sticky` 并且 `z-index` 不为 `auto`。
- 父元素设置了 `transform`、`opacity`、`filter`、`will-change`、`perspective`、`clip-path` 等特性。

**自动 `z-index`**

当 `z-index` 为 `auto` 时，元素会遵循文档流的顺序和兄弟元素在当前堆叠上下文中的位置，而不允许任何自定义的堆叠顺序。

**定位 `context`**
- `z-index` 只对那些有明确定位的元素生效，这些定位通常指的是 `position: relative、absolute、fixed 或 sticky`。
- 如果元素的定位方式是 `static` 或没有指定 `position`，那么 `z-index` 是不生效的。

**实际应用**
- 在实际的 CSS 开发中，通常会通过工具（如浏览器的开发者工具）调试 `z-index` 的问题。如果发现 `z-index` 属性没有生效，可以逐步检查上述几点来排查问题。
- `z-index` 相关问题时常出现于复杂布局时，比如多层弹窗、浮动元素等。当我们明确了堆叠上下文的概念，就能更好地进行调试。
:::

### CSS3 中的 transform 有哪些属性 ? <Badge type="warning" text="CSS3" />
CSS3 中的 `transform` 属性主要包含以下几个子属性
::: details `translate`：用于移动元素的位置
`translate` 属性用于移动元素，可以在 2D 和 3D 空间中使用，有 `translateX`、`translateY`、`translateZ` 和综合的 `translate`。它们分别控制元素在 X 轴、Y 轴和 Z 轴的移动。
```css
.demo {
  transform: translateX(50px); /* 水平方向移动50像素 */
  transform: translateY(-20px); /* 垂直方向移动-20像素 */
}
```
在网页动画中，`translate` 通常用于实现平滑移动，比如滑动菜单或卡片翻转效果。
:::
::: details `scale`：用于缩放元素的尺寸。
`scale` 属性用于缩放元素尺寸，也可以用于 2D 和 3D 空间，有 `scaleX`、`scaleY`、`scaleZ` 和综合的 `scale`。它们分别控制元素在 X 轴、Y 轴和 Z 轴的缩放。
```css
.demo {
  transform: scale(1.5); /* 同时放大元素1.5倍 */
  transform: scaleX(2);  /* 仅在水平放大2倍 */
}
```
在响应式设计中，`scale` 处理图标或图片的自适应缩放效果很常见。
:::
::: details `rotate`：用于旋转元素。
`rotate` 属性用于旋转元素，可以在 2D 和 3D 空间中使用，有 `rotateX`、`rotateY`、`rotateZ` 和综合的 `rotate`。它们分别控制元素围绕 X 轴、Y 轴和 Z 轴旋转。
```css
.demo {
  transform: rotate(45deg); /* 2D旋转45度 */
  transform: rotateY(180deg); /* 围绕Y轴旋转180度 */
}
```
在图形设计和动画中，`rotate` 常用于实现旋转按钮或指针等效果。
:::
::: details `skew`：用于扭曲元素。
`skew` 属性用于扭曲元素，仅在 2D 空间中使用，有 `skewX` 和 `skewY`。它们分别控制元素在 X 轴和 Y 轴的倾斜角度。
```css
.demo {
  transform: skewX(30deg); /* 水平方向倾斜30度 */
  transform: skewY(-15deg); /* 垂直方向倾斜-15度 */
}
```
在斜体文本特效和一些斜角设计中，`skew` 属性应用广泛。
:::
::: details `matrix`：结合以上多个功能综合变换元素。
`matrix` 是一个综合性的变换属性，可以实现平移、缩放、旋转和扭曲。它接受6个参数，用于表示 2D 变换的矩阵。
```css
.demo {
  transform: matrix(1, 0, 0, 1, 50, 50); /* 平移50像素 */
}
```
这种方法较为底层，一般在复杂变换中使用。
:::
简要地看，这些属性帮助我们操作元素的位置、大小和形态，它们是构建现代网页动效的核心工具。

### 常见的 CSS 布局单位有哪些 ?
在 CSS 中，我们常用的布局单位可以分为两类：
- 一种是绝对单位，如 `px`（像素），
- 另一种是相对单位，如 `em`、`rem`、`%`、`vw`、`vh` 等。
::: details 详解
**px（像素）**：这种单位是最常见的绝对单位。它表示屏幕上独立的像素点，在不同的设备和屏幕分辨率下，`px` 的表现一般是一致的。

**em**：这种单位是相对单位，表示当前元素字体大小的倍数。比如，若一个元素的字体大小为 `16px`，则 `2em` 就等于 `32px`。

**rem**：`rem` 也是一种相对单位，但是它是相对于根元素（`html` 元素）的字体大小。

**%（百分比）**：百分比单位是一个相对单位，其大小是相对其父元素的大小。比如，宽度设置为 50%，那么其宽度将是父元素宽度的一半。

**vw（视窗宽度）**：这种单位是相对于视口宽度的百分比。`1vw` 表示视口宽度的 `1%`。

**vh（视窗高度）**：这种单位是相对于视口高度的百分比。`1vh` 表示视口高度的 `1%`。

**vmin 和 vmax**：这两个单位与视窗尺寸有关。`vmin` 是视口宽度和高度中较小的那个的百分比，而 `vmax` 是视口宽度和高度中较大的那个的百分比。
:::
::: details 补充
了解了常见的 CSS 布局单位后，我们还需要知道它们的使用场景和区别。
- **绝对单位 vs 相对单位**
  - 在布局固定尺寸的元素时，绝对单位（如 `px`）很有用。
  - 在响应式设计，相对单位（如 `%`、`em`、`rem`、`vw`）则更为重要。
- **em vs rem**
  - `em` 是基于当前元素的字体大小，因此它在嵌套的元素里会累积，计算起来可能会比较复杂。
  - `rem` 基于根元素的字体大小，更加简单和稳定，在大多数情况下推荐使用 `rem`。
- **响应式设计**
  - 使用 `vw`、`vh` 等视窗单位，可以根据视口的变化自动调整元素大小，实现更好的响应式设计。
  - 也可以通过媒体查询配合不同单位来实现更加灵活的布局。
- **Flexible 布局**
  - CSS3 引入了 Flexbox 和 Grid 布局，这些布局模式结合相对单位可以实现复杂的响应式布局。
  - 例如，使用 `display: flex` 或 `display: grid` 配合相应的单位，可以轻松实现多栏布局、自适应布局等。
:::

### 说说 px、em、rem 的区别及使用场景 ?
`px`(像素)、`em` 和 `rem` 都是 CSS 中常用的长度单位，但它们在具体应用上有所不同。
::: details px (像素)
`px` 是一个相对固定的单位，它表示屏幕上的一个点（或一个像素）。

使用 `px` 时，元素的尺寸不会根据外部因素（如父元素或根元素的字体大小）自动调整。

适用于需要精确控制尺寸、位置的情况，比如边框、图片大小等。

- 优点：简单直观，适用于需要精确控制布局的场景。
- 缺点：不利于响应式设计，元素在不同屏幕尺寸下不会自适应。
- 使用场景：图片大小、边框宽度、某些固定布局。
:::
::: details em
`em` 是相对单位，它基于当前父元素的字体大小。

例如，如果父元素的字体大小设为 `16px`，那么 `2em` 就是 `32px`。

使用 `em` 可以使布局相对灵活，适用于那些希望根据父元素进行调整的场景，比如按钮、输入框的 `padding` 和 `margin`。

- 优点：灵活，可相对于父元素进行缩放，非常适合嵌套元素的布局。
- 缺点：多层嵌套容易造成尺寸难以管理，计算复杂。
- 使用场景：内边距、外边距、字体大小。
:::
::: details rem
`rem` 也是相对单位，但它与 `em` 的区别在于，它是相对根元素（`html` 元素）的字体大小。

例如，如果 `html` 的字体大小设为 `16px`，那么无论在何处，`1rem` 都等于 `16px`。

使用 `rem` 可以使整个页面更一致，适用于希望整个页面相对统一且易于维护的场景。

- 优点：统一性强，修饰过的元素会与根元素的尺寸变化成比例，非常适合响应式设计。
- 缺点：依赖于根元素的字体设置，需要在设计初期做好规划。
- 使用场景：页面布局、字体大小。
:::
::: details 补充: 响应式设计与单位选择
在现代 Web 设计中，响应式设计显得越来越重要。响应式设计要求元素能够根据不同的屏幕大小进行调整。在这种情况下，使用 `em` 和 `rem` 会更加合理。

**媒体查询与 rem**：媒体查询常常与 rem 配合使用，以此实现基于视口的设计调整。
```css
html {
  font-size: 16px; /* 默认字体大小 */
}
@media (min-width: 600px) {
  html {
    font-size: 18px; /* 大屏设备上的字体大小 */
  }
}
```
这段代码意在根据设备宽度调整根元素的字体大小，从而以 `rem` 为单位的其他元素会随之调整。

**渐进增强与 em**: 有时我们需要逐步实例化某些设计上的改变。通过 `em` 的使用，可以更自然地递进式调整。
```css
button {
  font-size: 1em;
  padding: 0.5em 1em;
}
```
这能确保按钮的字体和内边距会随着父元素的字体大小变化进行调整。
:::

### 说说网页元素的层叠顺序 ?
网页元素的层叠顺序主要由 CSS 中的 **`z-index`** 属性决定。`z-index` 的值越大，元素在堆叠顺序中就越靠前。

需要注意的是，`z-index` 只有在元素有定位属性（`position` 为 `relative`、`absolute`、`fixed`或`sticky`）时才会生效。如果元素没有指定 `z-index` 或者 `z-index` 值相同，则它们的层叠顺序取决于它们**在 DOM 树中的顺序**，**后面的元素会覆盖前面的元素**。

::: details 补充
- **默认层叠顺序**：
在没有指定 `z-index` 的情况下，浏览器会按照元素在DOM树中出现的顺序进行堆叠，DOM树中靠后的元素层级更高。

- **层叠上下文**：
`z-index` 属性的工作是相对当前层叠上下文来说的。新层叠上下文可以通过某些特定属性创建，比如：

  - `position` 为 `absolute`、`relative`、`fixed` 并且 `z-index` 不为 `auto`。
  - `transform` 非 `none` 或 `filter` 非 `none`。
  - `opacity` 小于 1。

- **全局与局部 z-index**：
每个独立的层叠上下文内部元素的 `z-index` 值只在该上下文内部比较，换句话说，子元素的 `z-index` 无法超越父层叠上下文的 `z-index`。

- **层叠上下文的创建规则**：
层叠上下文不仅由于 `z-index` 创建，许多 CSS 属性也会创建层叠上下文，例如：

使用 `transform`、`opacity`、`filter`、`perspective`、`clip-path`等样式。

- **CSS优先级和继承**：
在实际项目中，还需要考虑不同选择器的优先级与继承关系。更高优先级的样式会覆盖更低优先级的样式，不过 `z-index` 值的叠加与选择器的优先级无关。

- **实际布局问题**：
理解并正确应用 `z-index` 和层叠上下文是前端开发中解决元素重叠问题的关键。调试网页时，可以通过浏览器自带的开发者工具（如Chrome的开发者工具）观察和修改元素的 `z-index`，快速定位和解决布局问题。
:::

### 说说网页元素的层叠顺序
网页元素的层叠顺序主要由 CSS 中的 `z-index` 属性决定。`z-index` 的值越大，元素在堆叠顺序中就越靠前。

需要注意的是，`z-index` 只有在元素有定位属性（`position` 为 `relative`、`absolute`、`fixed` 或 `sticky`）时才会生效。如果元素没有指定 `z-index` 或者 `z-index` 值相同，则它们的层叠顺序取决于它们在 DOM 树中的顺序，后面的元素会覆盖前面的元素。

::: details 补充
**默认层叠顺序**：
在没有指定 `z-index` 的情况下，浏览器会按照元素在DOM树中出现的顺序进行堆叠，DOM树中靠后的元素层级更高。

**层叠上下文**：
`z-index` 属性的工作是相对当前层叠上下文来说的。新层叠上下文可以通过某些特定属性创建，比如：

- `position` 为 `absolute`、`relative`、`fixed` 并且 `z-index` 不为 `auto`。
- `transform` 非 `none` 或 `filter` 非 `none`。
- `opacity` 小于 1。

**全局与局部 `z-index`**：
每个独立的层叠上下文内部元素的 `z-index` 值只在该上下文内部比较，换句话说，子元素的 `z-index` 无法超越父层叠上下文的 `z-index`。

**层叠上下文的创建规则**：
层叠上下文不仅由于 `z-index` 创建，许多 CSS 属性也会创建层叠上下文，例如：

使用 `transform`、`opacity`、`filter`、`perspective`、`clip-path`等样式。

**CSS优先级和继承**：
在实际项目中，还需要考虑不同选择器的优先级与继承关系。更高优先级的样式会覆盖更低优先级的样式，不过 `z-index` 值的叠加与选择器的优先级无关。

**实际布局问题**：
理解并正确应用 `z-index` 和层叠上下文是前端开发中解决元素重叠问题的关键。调试网页时，可以通过浏览器自带的开发者工具（如Chrome的开发者工具）观察和修改元素的 `z-index`，快速定位和解决布局问题。
:::

### CSS 的 position 有哪些属性值，区别是什么 ?
CSS 的 position 属性有五种主要的属性值：`static`、`relative`、`absolute`、`fixed` 和 `sticky`。每个属性值的作用和行为如下：

- `static`：这是默认值。元素按照正常的文档流进行排列，不会受到 `top`, `bottom`, `left`, `right` 属性的影响。
- `relative`：元素相对其正常位置进行定位。你依然可以使用 `top`, `bottom`, `left`, `right` 属性来调整元素位置，但元素仍然占据原本在文档流中的空间。
- `absolute`：元素被移出普通文档流，相对最近的已定位（`relative`, `absolute`, `fixed`, `sticky`）的祖先元素进行定位。如果没有找到这样的祖先元素，就会相对于初始包含块（通常为窗口）进行定位。
- `fixed`：元素相对于视口（浏览器窗口）进行定位。即使页面滚动，元素也会固定在相应位置。
- `sticky`：元素在跨越特定阈值之前表现为 `relative`，之后表现为 `fixed`。即元素会根据用户滚动行为在 `relative` 和 `fixed` 定位间切换。
::: details 应用场景及注意点
- `static`：
  - 默认定位方式，适用于不需要特别排列的元素。
  - 不适用 `top`, `bottom`, `left`, `right` 属性，因此最适合用于常规文本和段落排列。
- `relative`：
  常用于创建一个局部定位上下文，以便其子元素（特别是使用 `position: absolute` 的子元素）相对该元素定位。
  无论你如何调整元素位置，它在文档流中的空间仍然被保留。
- `absolute`：
  常用于弹出菜单、浮动框等，它们不影响其他元素的布局。
  所有使用 `absolute` 的元素会脱离文档流，因此布局会忽略它们的存在。
- `fixed`：
  常用于头部导航栏和悬浮按钮，这些元素即使在页面滚动时也能保持在特定位置。
  需要注意对移动设备的适配，避免在小屏幕设备上遮挡内容。
- `sticky`：
  一种十分实用的混合定位方式，用于创建粘性导航栏或目录栏等，会根据用户滚动来在 `relative` 和 `fixed` 状态间切换。
  `sticky` 的效果可能在一些较老的浏览器中不完全支持，因此需要做好回退方案
:::

### CSS 中 display、float、position 的关系是什么 ?
在前端开发中，`display`、`float` 和 `position` 是 CSS 的三个核心属性，它们各自对元素的布局和显示方式产生影响，但它们的侧重点和作用有所不同。

**`display`：控制元素的基础布局**
  - 控制元素的基本显示方式。
  - 主要分为块级元素（`block`）、行内元素（`inline`）、行内块元素（`inline-block`）等。
  - 决定元素如何参与文档流，是否独占一行，以及列子元素的排列方式。

**`float`：用于浮动布局**
  - 使元素向左或向右浮动，当元素浮动时，它会脱离文档流，但仍会影响周围元素的位置。
  - 通常用于文字环绕的布局中，同时也会影响父容器的高度计算。

**`position`：精细地控制元素定位和层叠顺序**
  - 决定元素的定位方式。
  - 常见值有：`static`（静态）、`relative`（相对定位）、`absolute`（绝对定位）、`fixed`（固定定位）和 `sticky`（粘性定位）。
  - 通过 `top`、`right`、`bottom`、`left` 等属性来设置元素相对于其包含块的位置。

::: details 组合应用及注意
- **display 和 float**：
  - `float` 会改变元素的 `display` 值。当一个元素被浮动后，它会自动变成块级元素，无论原本是行内还是行内块元素。
  - 浮动元素会影响周围的文档流，但内部的子元素则不会受到浮动影响。
- **display 和 position**：
  - 静态定位（`position: static`）是默认值，不影响 `display` 属性，元素仍参与正常的文档流。
  - 相对定位（`position: relative`）会使元素相对于其正常位置移动，但仍保留其在文档流中的位置。
  - 绝对定位（`position: absolute`）会使元素完全脱离文档流，这时 `display` 的行为意义不大，因为绝对定位元素会覆盖其它元素。
  - 固定定位（`position: fixed`）与绝对定位相似，不过是相对于视窗定位。
  - 粘性定位（`position: sticky`）结合了相对定位和固定定位的特点，在滚动时能“粘”在某个位置。
- **float 和 position**：
  - 一般不会同时使用 `float` 和 `positioning`，因为 `float` 本身会使元素脱离文档流并浮动，而定位属性也会对元素进行重新定位。
  - 在特殊布局需求下，可以结合使用使浮动元素有更复杂的表现。
:::

### 说说 CSS 中 position: absolute 与 fixed 的共同点和区别 ?
::: details 相同点
CSS 中 `position: absolute` 和 `position: fixed` 都是用来定位元素的一种方式。二者的共同点是它们都会使元素脱离文档流，从而不占据原有位置并允许你通过其他属性（例如 `top`、`right`、`bottom`、`left`）来进行精确定位。
:::
::: details 不同点
- 定位参考点不同：
  - `position: absolute`：参考点是离它最近的有定位设置（即非 static）的父级元素。如果没有找到这样的父级元素，则以整个文档（即 `<html>` 元素）为参考点。
  - `position: fixed`：始终以浏览器窗口（viewport）为参考点，无论滚动页面还是其它情况。
- 滚动行为不同：
  - `position: absolute`：元素随着页面内容滚动，而保持在相对位置不变。
  - `position: fixed`：元素固定在浏览器窗口中的位置，页面滚动时也不会改变。
:::
::: details 应用场景
**`position: absolute` 的应用场景**

子元素相对于其包含块进行精确定位。

例如，制作一个悬浮在容器内的按钮，可以使用：`absolute` 定位，从而确保按钮在容器内的某个特定位置固定。
```html
<div style="position: relative; width: 200px; height: 200px; background-color: lightgray;">
  <button style="position: absolute; top: 10px; right: 10px;">Click Me</button>
</div>
```
上面的代码中，按钮会固定在相对于其父容器（一个 div）的右上角，而不是相对于整个文档。

**`position: fixed` 的应用场景**

创建固定在浏览器窗口中的导航栏或浮动广告。

例如，实现一个总是显示在屏幕下方的提示框。
```html
<div style="position: fixed; bottom: 0; width: 100%; background-color: yellow;">
  This is a fixed footer
</div>
```

即使你滚动页面，这个固定的页脚也会始终显示在视口底部。

除了上面的两种值，CSS 定位还有下面两种值：

- `position: relative`：相对于元素自身的初始位置进行偏移，仍然占据文档流中的原始位置。
- `position: static`：这是元素的默认定位方式，不进行特别定位，正常出现在文档流中。
:::

### 说说你对 sticky 定位的理解 ?
::: details 含义
Sticky 定位是 CSS 中的一种定位方式，它通过混合静态和固定定位来实现一个元素在滚动时特定位置的粘滞效果。

> 基本语法与使用
> 要使用 sticky 定位，需要将元素的 `position` 属性设置为 `sticky`，同时指定一个或多个用于计算粘滞位置的方向属性（如 `top`、`right`、`bottom`、`left`）。
```css
.sticky-element {
  position: sticky;
  top: 10px; /* 当用户滚动到元素距离视口顶端 10px 的位置时，元素将变为固定定位 */
}
```
:::
::: details 作用
使用 `position: sticky;` 属性的元素会在达到某个滚动位置时“粘”在窗口视图或某个容器上，而在其他时候它又像相对定位一样处于正常文档流中。类似 `relative` 和 `fixed` 的集合属性。
:::
::: details 工作原理
元素在没有达到指定的方向位置时，它表现为相对定位（`position: relative`）；而一旦达到其滚动位置时，它便切换为固定定位（`position: fixed`），但只固定在指定的相对位置。
:::
::: details 使用场景
Sticky 定位常用于设计一些需求，比如导航栏在滚动到顶部后固定，或是在长列表中实现段落标题的导航。它可以让某些页面内容在用户滚动过程中始终保持可见，不影响整体布局。
:::

::: details 补充
**浏览器支持**

现代浏览器基本都支持 sticky 定位，但仍然建议进行兼容性测试。可以使用 `@supports` 来进行支持性检测，以提供一些备用样式。
```css
@supports (position: sticky) {
  .sticky-element {
    position: sticky;
    top: 10px;
  }
}
```

**注意事项**

父元素不能有 `overflow: hidden;`、`overflow: auto;` 或 `overflow: scroll;`，否则 `sticky` 定位将失效。

Sticky 元素的 `top`、`right`、`bottom`、`left` 值不能全部为 `auto`，否则会无效。

Sticky 定位的父级元素并不会影响 `sticky` 元素的宽高，即使是超过了父级元素的滚动区域。

**与其他定位的区别**

与 `absolute` 和 `fixed` 定位不同，`sticky` 定位只影响到元素在视口中的位置，而不会完全脱离文档流。

相比 `relative` 定位，`sticky` 定位带来了更加灵活的用户体验，可以在滚动过程中保持元素的位置。

:::

### 如何给网页设置小于 12px 的字体 ?
在常规的 CSS 中，直接设置小于 `12px` 的字体在一些浏览器（特别是 Chrome）中是无效的，因为它们有最小字体限制。
::: details 使用 CSS 的 transform 属性
我们可以通过 `transform: scale()` 属性来缩放元素，从而实现小于 `12px` 的视觉效果。

具体的实现方式是先将字体设置为 `12px`，然后使用 `transform: scale()` 来缩小。
```css
.small-font {
  font-size: 12px;
  transform: scale(0.75);
  transform-origin: left top;
}
```
:::
::: details 使用相对于字体大小的单位
使用相对于字体大小的单位（例如 `em` 或 `rem`），可以在父元素中设置一个基础字体大小，然后在子元素中使用相对于基础字体大小的比例。
```html
<div style="font-size: 8px;">
  <p style="font-size: 1em;">这是一个小于 12px 的字体。</p>
</div>
```
:::
::: details 通过图片替代文字
如果只是为了展示一些小文字，可以将文字转换为图片，然后在网页中使用 `<img>` 标签展示图片。

虽然这稍微有点不灵活，但在一些特殊场景下也是一个可行的办法。
```html
<img src="small-text.png" alt="小于 12px 的文字">
```
:::
::: details 补充
**浏览器设置**：

不同的浏览器对于最小字体限制的处理方式不同。

像 Chrome 一般默认不允许小于 12px 的字体，但可以通过浏览器的设置进行调整。

例如，可以在 Chrome 的 chrome://settings/ 里手动修改最小字体大小的设置。

**视网膜屏幕的影响**：

在视网膜屏幕上，高分辨率使得小字体更容易被识别。因此，在这些设备上，小于 `12px` 的字体可能相比普通屏幕更清晰。

**用户体验**：

虽然小于 `12px` 的字体有其应用场景，但应谨慎使用。

如果字体过小，可能会给用户带来视觉负担，影响阅读体验。

最好结合具体场景和用户需求慎重选择字体大小。

**可访问性问题**：

过小的字体可能会影响网页的可访问性。

为了确保网页对所有用户都是友好的，建议遵循 WCAG（Web Content Accessibility Guidelines）中的相关指南，保证文本的可读性。

通常至少 `12px-14px` 的字体大小是推荐标准。
:::

### CSS 中是否存在父选择器 ? 其背后的原因是什么 ?
CSS 中是没有直接的父选择器的。也就是说，在纯 CSS 中，你无法从子元素选择父元素。

::: details 原因
其实，CSS 的设计初衷是为了尽量简单、可控，而且要高效地应用样式，CSS 本质上是一个单向的，它采用的是自上而下的选择器模式。我们从多个方面来看看这背后的原因：

**1）性能考虑**：CSS 选择器的解析是自上而下进行的。让选择器从子元素向上寻找父元素会导致复杂度成倍增加，影响性能。解析器需要检查所有可能包含子选择器的父元素，效率极低。

**2）DOM 一致性**：在 HTML 文档中，元素结构通常是从上到下构建的，父元素自然先于子元素被定义。通过自上而下的选择器，可以保持 DOM 构建逻辑的一致性，容易理解和维护。

**3）CSS 处理模型**：CSS 被设计成一种层叠样式表(Cascading Style Sheets)，意味着样式从上级元素逐渐向下级元素扩展。如果允许从子向父的选择，这种模型会变得非常复杂和难以预测。

:::
::: details 解决方案
**JavaScript**：通过 JavaScript，我们可以在运行时动态地修改父元素样式。例如，使用 `parentElement` 属性及相应的 DOM 操作。
```js
// 将parent class应用于某个特定子元素的父节点
document.querySelector('.child-class').parentElement.classList.add('parent-class');
```
**CSS 变量和自定义属性**：通过 CSS 变量，我们可以让子元素“通知”父元素进行某些样式上的变化，虽然这并不是严格意义上的选择器，但可以在某些场景下实现类似功能。

**预处理器**：像 Sass 或 Less 这样的 CSS 预处理器有一定程度上的父选择支持，不过这只是编译时的伪选择器，最终生成的仍然是自上而下的 CSS 规则。
```scss
.child-class {
  // ...
  
  @at-root .parent-class & {
    // 父选择器的样式
  }
}
```
:::

### 有哪些默认 display: block 元素和 display: inline 元素 ? 你还知道哪些 display 取值 ?
**常见的 `display: block` 元素**

`<div>` `<p>` `<h1> 至 <h6>` `<ul>` `<ol>` `<li>` `<header>` `<footer>` `<section>` `<article>`

**常见的 `display: inline` 元素**

`<span>` `<a>` `<strong>` `<em>` `<img>` `<br>` `<code>` `<s>` `<u>` `<b>`

**`display` 的其他常见取值有**
`block` `inline` `inline-block` `flex` `inline-flex` `grid` `inline-grid` `none` `table` `table-row` `table-cell`

对于 display 属性，它定义了一个元素的显示类型，控制布局的基本构建方式。不同的 display 取值决定了元素布局和排版规则。

::: details 补充
除了上述常见的取值外，还有一些较少用到但也非常重要的值：

1）`list-item`: 通常用于列表元素，比如 `<li>`，会添加项目符号。

2）`table-header-group`: 表示表头的一组。

3）`table-footer-group`: 表示表尾的一组。

4）`table-caption`: 常用于 `<caption>` 元素，显示表格标题。

5）`run-in`: 一种少见的显示模式，可以使元素根据上下文的不同表现得像块级元素或行内元素。

6）`contents`: 使元素的子元素直接作为其父元素的子元素显示，自己不会渲染任何外壳。

7）`inline-table`: 类似 table 但行为上像 inline，即在行内显示的表格。

了解这些 display 值可以帮助我们更灵活地进行页面布局。此外，现代布局方法如 Flexbox 和 CSS Grid 也极大地提升了布局的灵活性和简便性：

1）`display: flex` 和 `display: inline-flex`: 通过弹性盒模型来布局，允许复杂的对齐和排列规则。

2）`display: grid` 和 `display: inline-grid`: 使用网格布局模型来进行二维的布局，提供了强大的行列控制能力。
:::

### line-height: 100% 和 line-height: 1 有什么区别 ?
`line-height` 属性在 CSS 中用于设置行间距。`line-height: 100%` 和 `line-height: 1` 这两个值虽然看起来类似，但它们的行为和计算方式是不同的。
::: details line-height: 100%
**百分比表示**：

当使用 `line-height: 100%` 时，行间距是相对于元素的字体大小的百分比计算的。100% 表示行高等于字体大小，因此不会产生额外的行间距。

**相对单位**：

百分比单位相对字体大小，提供了动态调整行高的能力。当字体大小变化时，`line-height` 会随之变化。
```css
p {
  font-size: 16px;
  line-height: 100%; /* 行高 = 16px * 100% = 16px */
}
```
:::
::: details line-height: 1
**倍数表示**：

当使用 `line-height: 1` 时，行间距是相对于字体大小的倍数计算的。1 表示行高等于字体大小，因此不会产生额外的行间距。

**倍数单位**：

使用倍数单位（如 1）时，行高设置为字体大小的倍数，确保在不同的字体大小下保持相同的比例。

```css
div {
  font-size: 16px;
  line-height: 1; /* 行高 = 16px * 1 = 16px */
}
```
:::
::: details 实际应用中的区别
**动态调整**：

在实际应用中，`line-height: 100%` 和 `line-height: 1` 在字体大小调整时的表现是一致的。

它们都表示行高等于字体大小，因此效果上没有差别。

**可读性**：

两者的主要区别在于单位的表示方式，100% 显得更直观易懂，而 1 更符合计算逻辑和 CSS 规范的设计。

```css
p, div {
  font-size: 20px;
}

p {
  line-height: 100%; /* 行高 = 20px */
}

div {
  line-height: 1; /* 行高 = 20px */
}
```
:::
::: details 补充
**推荐用法**：

在实际开发中，我个人更倾向于使用无单位的数字形式（如 `line-height: 1.5`），原因是它更具适应性。无论字体大小如何变化，行高都会根据字体大小成比例地变化，保证了排版的一致性。

**CSS 初学者常见误区**：

很多初学者认为 100% 和 1 是等价的，因为在某些情况下它们确实能产生类似的效果。

但一旦你开始调整字体大小或者在响应式布局中使用不同的字体大小，它们的区别就会显现出来。

**实践中如何选择**：

如果你希望行高严格按照某个基准值，不随字体大小变化而变化，那么可以用百分比或其他显式单位（如 px, em）。

如果你希望行高能够随着字体大小自适应变化，那么使用无单位的数字是更好的选择。
:::

### 如果在伪元素中不写 content 会发生什么 ? <Badge type="warning" text="伪类" />
在 CSS 中，伪元素是一种特殊的选择器，允许你对特定的部分进行样式化处理。

常见的伪元素有 `::before` 和 `::after`。

伪元素中一个关键的属性是 `content`，它用于设置伪元素的内容。

如果在伪元素中不写 `content` 属性，**伪元素将不会被渲染，因此也就不会显示任何内容或占据任何空间。**

具体地说，如果你在样式中定义了伪元素并应用了一些样式，但未设置 `content` 属性，那么**这些样式将不会生效**。

同样的，伪元素将被认为是不存在的。

::: details 补充
**content 属性值**：

- 可以是字符串：例如 `content: "Hello"`;
- 可以是来自 HTML 的属性：例如 `content: attr(data-content)`;
- 可以是空字符串：例如 `content: ""`;
- 可以是图像：例如 `content: url(image.png)`;

**适用场景**：

- 在按钮或链接中添加装饰性图标。
- 用来清除浮动：利用 `::after` 伪元素和 `content: ""` 来实现 clearfix 清除浮动。
- 实现视觉上的结构标记，例如在某些 UI 设计中对元素添加某些前缀或后缀。

**伪元素和伪类的区别**：

- 伪类（如 `:hover`, `:focus`）描述某种特定状态，例如用户交互。
- 伪元素（如 `::before`, `::after`）描述某些文档中特殊位置的样式。

**注意事项**：

- `::before` 和 `::after` 在绝大多数现代浏览器中都能很好地工作，但老旧的 IE 版本对其支持较差。
- 伪元素的内容（由 `content` 属性设置）不会被语音阅读器读取，因此它们不应被用于传递关键信息。
:::

### flex-shrink 和 flex-grow 的默认值是多少 ? 作用是什么 ?
::: details flex-shrink
- **默认值**：`flex-shrink` 默认值是 1，表示当容器空间不足时，子元素可以缩小。
- **作用**：定义了当父容器的空间不足时，子元素缩小的比例。默认值是 1，意味着所有子元素都会按比例缩小。
- **使用场景**：适用于页面在不同屏幕宽度之间转换时，确保元素不会溢出容器。例如，一个响应式布局中，文本或图片能自动缩小以适应较小屏幕。
```css
.container {
  display: flex;
}
.item {
  flex-shrink: 2;
}
```
:::
::: details flex-grow
- **默认值**：`flex-grow` 默认值是 0，表示当容器空间有多余时，子元素不会放大。
- **作用**：定义了当父容器拥有多余空间时，子元素放大的比例。默认值是 0，意味着如果有余量，子元素不会放大。
- **使用场景**：适用于元素需要根据可用空间动态扩展以填满父容器。例如，在一个导航栏中，一些元素（如搜索栏）需要根据导航栏的总宽度来动态调节宽度。
```css
.container {
  display: flex;
}
.item {
  flex-grow: 1;
}
```
:::
::: details 补充
**默认值的设定**有助于我们在没有显式声明时，布局可以有一定的响应性。

**flex-basis**属性与这两个属性一起使用，指定元素的初始尺寸。

所有这三个属性（`flex-grow`、`flex-shrink` 和 `flex-basis`）可以结合在一起，通过 flex 缩写来统一设置，如`flex: 1 1 auto;`。
:::

### 请解读 `font-family: system-ui,-apple-system,BlinkMacSystemFont,segoe ui,Roboto, Helvetica,Arial, sans-serif` 这个字体设置 
这一串 `font-family` 设置是为了在不同操作系统和设备上提供最佳的字体渲染效果。该字体栈的主要目标是优先使用系统自带的字体，确保文本在各种环境下显示得更加自然和一致。

解释每个字体：

1）`system-ui`：这是一个CSS关键字，用于表示当前操作系统的用户界面的默认字体。

2）`-apple-system`：专用于Apple设备，表示iOS和macOS 系统的默认UI字体，例如San Francisco。

3）`BlinkMacSystemFont`：与Chrome浏览器上的旧架构兼容的字体，专用来显示macOS系统字体。

4）`segoe ui`：Windows系统的默认UI字体。

5）`Roboto`：Android系统的默认字体。

6）`Helvetica` 和 `Arial`：是一些广泛使用的无衬线字体，作为不同操作系统之间的一种通用字体选择。

7）`sans-serif`：最后的保底字体，如果前面指定的字体都不可用，浏览器将选择系统默认的无衬线字体。
::: details 如何工作以及为何如此设置
**1）系统UI字体的重要性**

系统自带的UI字体往往针对特定设备进行了优化，确保字体渲染的最优效果，并且用户对系统字体的熟悉感能够提升用户体验。

**2）跨平台兼容性**

每个操作系统有其独特的系统默认字体，这种方式可以在多设备上确保一致的视觉体验，减少不同系统和浏览器之间的字体差异。例如，macOS 使用San Francisco，而Windows 则使用 Segoe UI。

**3）后备字体**

可以看到，字号越往后越是一些通用的无衬线字体。这样设计的好处是，当特定的系统字体不可用时，还能够保证显示效果不会过于突兀。例如，如果前面的一切字体都不可用，浏览器会使用sans-serif作为一种兜底方案。

**4）用户体验**

使用系统UI字体的另一个好处是，它们通常在各个设备上都已经存在，因此不需要额外的网络加载时间，这能显著提升页面加载速度和用户体验。

**5）字体栈的顺序**

字体栈中的顺序是从特定到通用，从专用到通用。这样可以确保首先匹配到最适合当前环境的字体，然后遵循降级机制，确保在任何情况下都有一个合适的字体进行显示。
:::

### CSS 如何快速选取同组兄弟元素的偶数序号元素 ?
CSS 中可以使用 `:nth-of-type` 伪类选择器来快速选取**同组兄弟元素的偶数序号元素**。

例如，如果需要选择某一类元素的偶数序号元素，可以使用以下选择器：
```css
/* element 可以是任意的 HTML 标签，比如 div, p, li 等。这将选中所有类型为 element 的偶数序号元素。 */
.element:nth-of-type(even) {
  /* 样式 */
}
```
::: details 代码示例
**1）`:nth-of-type` 伪类选择器：**
`:nth-of-type` 可以选择特定类型的元素，它接收一个参数，可以是整数、关键字或函数：

- `nth-of-type(2)`，选择某类型的第2个元素。
- `nth-of-type(odd)`，选择某类型的奇数序号元素。
- `nth-of-type(n)`, `nth-of-type(2n+1)`，`n`可以是表达式，`2n+1`表示索引为1, 3, 5...的元素。

**2）其他相关伪类选择器：**

其他用于选择特定序号元素的伪类选择器：

- `:nth-child`：根据所有同级元素的序号选取元素，不区分类型。例如，`:nth-child(even)` 选择同级所有偶数序号元素。
- `:nth-last-child` 和 `:nth-last-of-type`：功能和 `:nth-child` 和 `:nth-of-type` 类似，但序号从最后一个元素开始计算。
- `:first-child` 和 `:last-child`：选取第一个和最后一个同级元素。
- `:first-of-type` 和 `:last-of-type`：选取指定类型的第一个和最后一个同级元素。

**3）函数参数使用：**

你可以在 `:nth-of-type`、`:nth-child` 等选择器中使用线性函数形式的参数，如 an+b，表示从 b 开始选择每隔 a 个元素。例如：

- `:nth-of-type(2n+1)`：选取序号为1, 3, 5...的元素。
- `:nth-child(2n)`：选取所有偶数序号元素。

**4）结合其他选择器：**

你可以将 `:nth-of-type` 和其他选择器一起使用，以实现更复杂的选择逻辑。例如，选择偶数序号的某类元素下的特定子元素：
```css
.some-class > div:nth-of-type(even) {
  /* 样式 */
}
```
:::

### CSS display 属性值 block、inline 和 inline-block 的区别 ?
`block`、`inline` 和 `inline-block` 是 `display` 属性的三种常见值，它们分别决定了元素在页面上的布局和显示方式。它们的主要区别在于元素的布局特性和如何影响文档流。

::: details block
元素显示为块级元素，占据一整行。

- 每个块级元素都从新的一行开始，并且其后的元素也会另起一行显示。
- 可以设置宽度 `width` 和高度 `height`。
- 默认宽度是容器的 `100%`。

```html
<div style="display: block; background: lightblue;">这是一个块级元素</div>
<p style="display: block; background: lightgreen;">这是另一个块级元素</p>
```
:::
::: details inline
元素显示为行内元素，不会在前后产生换行。

- 行内元素不会从新的一行开始，仅占据它本身所需的宽度。
- 宽度和高度的设置无效，元素的宽高由其内容决定。
- 内边距和外边距的上下值对布局没有影响，但左右值有效。
```html
<span style="display: inline; background: lightblue;">这是一个行内元素</span>
<a href="#" style="display: inline; background: lightgreen;">这是另一个行内元素</a>
```
:::
::: details inline-block
元素显示为行内块级元素，不会换行，但可以设置宽高。

- 行内块级元素像行内元素一样排列，不会自动换行。
- 可以设置宽度 `width` 和高度 `height`。
- 宽度和高度对布局有效。
```html
<span style="display: inline-block; width: 100px; height: 50px; background: lightblue;">
这是一个行内块级元素
</span>
<a href="#" style="display: inline-block; width: 100px; height: 50px; background: lightgreen;">
这是另一个行内块级元素
</a>
```
:::
::: details 代码示例
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS display 属性示例</title>
    <style>
      .block {
        display: block;
        background: lightblue;
        margin: 10px 0;
      }
      .inline {
        display: inline;
        background: lightgreen;
        margin: 10px;
      }
      .inline-block {
        display: inline-block;
        width: 100px;
        height: 50px;
        background: lightcoral;
        margin: 10px;
      }
    </style>
  </head>
  <body>
    <div class="block">块级元素 1</div>
    <div class="block">块级元素 2</div>
    <span class="inline">行内元素 1</span>
    <span class="inline">行内元素 2</span>
    <span class="inline-block">行内块级元素 1</span>
    <span class="inline-block">行内块级元素 2</span>
  </body>
</html>
```
:::

###  CSS 伪元素和伪类的作用和区别 ? <Badge type="warning" text="伪类" />
CSS 伪元素和伪类都是用于修饰文档的特定部分，但它们的作用和应用场景有所不同。

伪元素用于创建你不平常的标记，即增加文档里实际不存在的元素，常用于将样式应用到某个元素的一部分。

而伪类则表示元素的某种状态，因而可以选择和样式化元素的特定状态。

1）伪元素：伪元素主要用于**选取和样式化某个元素的一部分**，比如首字母、第一行文本、或是在某个元素内容之前或之后插入内容。

常见的伪元素有 `::before`、`::after`、`::first-line` 和 `::first-letter`。

2）伪类：伪类则用于选择那些特殊状态下的元素，比如鼠标悬停、被点击等。常见的伪类有 `:hover`、`:focus`、`:active` 和 `:nth-child`。

3）语法区别：伪类一般使用单个冒号 `:`，而伪元素在 CSS3 标准中使用双冒号 `::`。例如：`:hover` 是伪类，而 `::before` 是伪元素。

::: details 伪元素扩展
`::before` 和 `::after`: 

利用这两个伪元素，可以在元素的内容之前和之后插入额外的内容或样式，常用作装饰效果。例如在按钮前添加图标或者在特定文本之后添加引号。
```css
.button::before {
  content: '🔥';
  margin-right: 8px;
}
```

`::first-letter` 和 `::first-line`:

这两个伪元素能够选择并样式化某段文本的首字母和首行，非常适合文章排版中的美化效果。
```css
p::first-letter {
  font-size: 2em;
  font-weight: bold;
}
```
:::
::: details 伪类扩展
动态伪类: 

如 `:hover`、`:focus` 等，用于实现交互效果，比如鼠标悬停高亮、输入框聚焦改变边框颜色。
```css
a:hover {
  color: red;
}
input:focus {
  border-color: blue;
}
```

结构性伪类: 

如 `:nth-child`、`:last-child` 等，用于选择特定位置的元素。
```css
li:nth-child(odd) {
  background-color: #f2f2f2;
}
li:last-child {
  border-bottom: none;
}
```
:::
::: details 综合应用
灵活布局: 

利用伪元素可以实现复杂的布局结构，特别是当我们需要一些不影响文档流的修饰元素时，例如玩具标签云、导航菜单分割线等。
```css
.nav::after {
  content: '';
  display: block;
  clear: both;
}
```

动画和过渡效果:

结合伪类，可以制作一些有趣的动画效果，如按钮点击后的微动效应、图片加载过程中的占位符效果等。
```css
.image:hover::after {
  opacity: 0.5;
}
```
:::