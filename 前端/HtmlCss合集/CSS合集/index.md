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

### 什么是物理像素，逻辑像素和像素密度 ? 为什么在移动端开发时需要用到 @3x, @2x 这种图片 ? <Badge type="warning" text="响应式" />
- 物理像素（Physical Pixel）是设备屏幕上实际存在的最小显示单元。
- 逻辑像素（Logical Pixel）则是与编程和设计中使用的抽象单位，它与设备独立像素（Device Independent Pixel, DIP）对应。
- 像素密度（Pixel Density）是每英寸拥有的物理像素数，通常用PPI（Pixels Per Inch）表示。

在移动端开发中使用 @3x, @2x 这种图片，是为了适应不同设备的屏幕分辨率和像素密度，确保在高像素密度的设备上，图片显示依然清晰而不会模糊。

@2x 和 @3x 是对像素密度为2倍和3倍的设备提供的高分辨率图片资源。
::: details 补充
- **物理像素（Physical Pixel）**：这是硬件层面上屏幕实际的物理点。现代设备通常拥有非常高的物理像素密度，比如 iPhones，尤其是带 Retina 显示屏的设备。
- **逻辑像素（Logical Pixel）**：也叫设备独立像素（Device Independent Pixel，DIP），这是开发和设计时使用的抽象单位，它与物理像素的比例由设备设置决定。例如，iPhone上的逻辑像素与物理像素比例可能是1:2或1:3。
- **像素密度（Pixel Density）**：即每英寸内的像素数量，通常用PPI表示。像素密度越高，显示效果越细腻。
- **@2x 和 @3x 图片**：在不同像素密度的设备上，如果使用相同大小的图片，低像素密度的设备上图片会显示清晰，但在高像素密度设备上图片会显得模糊。通过使用 @2x 和 @3x，这些设备可以加载分辨率更高的图片以保持清晰度。例如，@2x 图片的分辨率是标准分辨率的两倍，每个逻辑像素对应2x2个物理像素。
- **响应式图片**：为不同设备准备合适的图片资源不仅仅是为了清晰度，还有助于优化性能。提供多套图片资源并根据设备的像素密度加载相应的图片，避免了高像素密度设备加载低分辨率图片带来的模糊，同时也避免了低像素密度设备加载高分辨率图片带来的浪费。
- **CSS 中的实践**：在使用CSS设计时，可以通过媒体查询（media queries）和像素密度特性来为不同设备提供合适的图片资源。例如，可以使用 `background-image` 属性的 `image-set()` 函数来加载不同分辨率的背景图。
- **影响显示的其他因素**：除了像素密度，设备的色彩深度、显示技术（比如LCD、OLED）等也是影响显示效果和用户体验的重要因素。在设计和开发时需要综合考虑这些方面。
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

### CSS 预处理器 / 后处理器是什么 ? 为什么要使用它们 ? <Badge type="warning" text="前端工程化" />
> 含义

CSS 预处理器和后处理器是用于提升 CSS 编写和管理效率的工具。

> 作用

CSS 预处理器如 Sass、Less 可提供变量、嵌套、混合等高级功能来编写更具结构性和模块化的 CSS 代码。

CSS 后处理器如 PostCSS 则侧重于通过插件机制自动优化和增强CSS，例如自动添加浏览器前缀等。

这些工具的使用可以使CSS代码更简洁、易维护，同时提升开发效率和项目的可扩展性。
#### 补充
::: details CSS 预处理器的功能和优势
- **变量**：允许你定义变量，以便在整个样式表中复用同一组值，如颜色、字体大小等，从而减少重复定义并提高代码的可维护性。
- **嵌套**：支持嵌套规则，使代码更加直观，类似于 HTML 结构，从而增加代码的可读性。
- **混合**：通过混合（`mixin`）功能，允许你定义可复用的代码片段，并且可以带有参数，进一步减少重复代码。
- **文件拆分**：允许将 CSS 代码拆分成多个文件，便于模块化开发和团队协作。
:::
::: details 常见的 CSS 预处理器
Sass (Syntactically Awesome Style Sheets):
- 拥有强大的变量、混合、继承等功能；
- 可以用 .scss 和 .sass 两种不同的语法书写；
- 广泛支持，社区资源丰富。

Less (Leaner Style Sheets):
- 语法简洁，学习成本低；
- 支持 JavaScript 风格的操作，可以动态计算值；
- 与现有 CSS 完全兼容。
:::
::: details CSS 后处理器的功能和优势
- 自动添加浏览器前缀：通过插件如 Autoprefixer，能自动根据目标浏览器的兼容性需求添加必要的前缀。
- 优化和压缩：可利用插件进行 CSS 代码的优化和压缩，减少文件大小，提高加载速度。
- 转译现代 CSS 特性：通过插件，如 cssnext，可以使用未来的 CSS 特性，让代码更具前瞻性。
:::
::: details 常见的 CSS 后处理器
PostCSS：

- 灵活的插件机制，可以根据需求按需添加插件；
- 插件生态丰富，如 Autoprefixer、cssnano（用于压缩）、postcss-preset-env（未来CSS特性转译）等；
- 与多种构建工具集成方便，如 Webpack、Gulp。
:::
::: details 实践中的应用
在现代前端开发中，我们通常会结合使用这两类工具。比如，先通过 Sass 预处理器进行编写，实现模块化和复用，随后利用 PostCSS 后处理器进行自动化优化和兼容性处理。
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

### 说说你对媒体查询的理解 ? <Badge type="warning" text="响应式" />
媒体查询（Media Query）是 CSS3 中提供的一种功能强大的机制，用于针对不同的设备类型或设备特性应用不同的样式。

通过媒体查询，我们可以根据设备的宽度、高度、分辨率、方向等条件，加载不同的 CSS 样式表，从而实现响应式设计。

响应式设计指的是一个网站能根据用户所使用设备的不同，实现自动调整布局和样式，以提供最佳的用户体验。
#### 补充
::: details 使用方法
媒体查询的语法相对简单，常见用法有内联样式、`link`标签、和`import`语句。
::: code-group
```css [直接在CSS文件中使用]
@media (min-width: 600px) {
  body {
    background-color: lightblue;
  }
}
```
```html [通过link标签]
<link rel="stylesheet" media="screen and (max-width: 600px)" href="style.css">
```
```js [使用import语句]
@import url("style.css") screen and (max-width: 600px);
```
:::
::: details 媒体特性
除了屏幕宽度和高度，媒体查询还支持多种其他特性。
- `aspect-ratio`: 元素的宽高比
- `resolution`: 设备的分辨率
- `orientation`: 设备的方向（横向或纵向）
- `color`: 设备是否支持颜色，以及颜色深度
:::
::: details 逻辑操作符
媒体查询支持逻辑操作符比如 `and`, `not`, 和 `only`，用于组合和否定条件
```css
@media screen and (min-width: 600px) and (max-width: 800px) {
  body {
    background-color: yellow;
  }
}
```
:::
::: details 移动优先设计
在响应式设计中，“移动优先”是一种推荐的实践方式。即先设计移动端的样式，再通过媒体查询针对更大屏幕进行增强。
```css
/* 默认样式：移动端优先 */
body {
  font-size: 14px;
}

/* 针对大屏幕的增强 */
@media (min-width: 768px) {
  body {
    font-size: 16px;
  }
}
```
:::
::: details 适配不同设备
通过媒体查询，我们可以轻松适配各种设备，包括手机、平板、桌面电脑等。
```css
/* 手机设备 */
@media (max-width: 480px) {
  body {
    background-color: pink;
  }
}

/* 平板设备 */
@media (min-width: 481px) and (max-width: 1024px) {
  body {
    background-color: lightgreen;
  }
}

/* 桌面电脑 */
@media (min-width: 1025px) {
  body {
    background-color: lightblue;
  }
}
```
:::

### 说说你对 CSS 工程化的理解 ? <Badge type="warning" text="工程化" />
CSS 工程化，顾名思义就是将 CSS 开发过程中的相关问题，从工程角度去解决，使得 CSS 开发更符合工程化的标准、更高效。核心目的就是**提高开发效率、维护性和可扩展性**。在实际使用中，通常会用到以下几个技术和方法：

**模块化**：将 CSS 按照模块拆分，比如使用 BEM（Block Element Modifier）命名法，或采用 Sass、LESS 等预处理器来实现模块化开发。

**自动化工具**：使用工具如 Webpack、Gulp 进行资源打包、自动化构建，减少人为错误，提升工作效率。

**规范化**：制定和遵守 CSS 编码规范，保持代码风格一致，便于团队协作和代码审查。

**预处理器和后处理器**：预处理器（如 Sass、LESS）可以让 CSS 具备编程语言的一些特性，而后处理器（如 PostCSS）可以对生成的 CSS 进行优化和处理。

**组件化**：通过 CSS-in-JS 或者 CSS Modules 等技术手段，将样式与组件的逻辑更紧密地结合，便于维护和复用。
::: details 补充
**1、CSS Modules 和 Scoped CSS**：
- CSS Modules：通过模块化的方式，让每个 JavaScript 文件都有独立的 CSS，避免了全局命名冲突。
- Scoped CSS：如 Vue 和 Svelte 等框架，允许在组件内部写样式并让样式只作用于当前组件。

**2、PostCSS 和 Autoprefixer**：
- PostCSS 是一个强大的工具，可以使用各种各样的插件实现不同的功能，例如自动添加浏览器前缀、压缩 CSS 代码等。
- Autoprefixer：可以根据目标浏览器的不同，自动为 CSS 属性添加前缀，保持兼容性。

**3、CSS-in-JS**：
这种方法将 CSS 样式写在 JavaScript 里，通过 JavaScript 动态生成样式。常见的库有 Styled-components、Emotion 等。它们提供了更强的动态和条件样式能力。

**4、静态分析和代码检查**：
使用工具如 Stylelint 来进行静态分析和代码质量检查，这些工具可以捕获潜在问题并确保代码风格的一致性。

**5、构建和优化**：
使用 Webpack、Gulp 等工具进行构建和打包。通过 Tree Shaking、代码压缩等手段，减少 CSS 文件的体积，提高加载速度。

**6、探索新标准**：
当前已有一些 CSS 新标准和提案，如 CSS Variables、Grid Layout 等，这些新特性可以使 CSS 写法更加灵活和强大。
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

### 如何根据设计稿进行移动端适配 ? <Badge type="warning" text="响应式" />
根据设计稿进行移动端适配的关键在于灵活运用CSS和媒体查询来响应不同的屏幕尺寸及设备类型。

- **使用流式布局**：避免使用固定宽度，采用百分比来定义元素的宽度。
- **媒体查询**：通过 CSS 的 media query 根据不同的屏幕宽度和设备类型调整样式。
- **视口单位**：利用 `vw`、`vh` 等视口单位定义尺寸，以适应不同设备。
- **弹性单位**：使用 `rem` 或 `em` 来定义元素的尺寸，确保字体等比例缩放。
- **图片适配**：使用灵活的百分比宽度或者 `srcset` 属性，使图片能在各尺寸设备上正常显示。
- **测试与调试**：在实际设备上或模拟器中进行测试，确保在各种环境下都能正常显示。

::: details 补充
- **CSS框架**
利用 CSS框架 如 Bootstrap、Foundation，可以快速实现响应式设计，这些框架内置了很多用于移动端适配的工具和样式。
- **视口 `meta` 标签**
添加视口meta标签来控制布局和缩放行为。
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
- **Flexbox和Grid布局**
现代CSS布局方式如Flexbox和CSS Grid在处理响应式设计时非常有用，可以大大简化布局代码。例如，使用Flexbox可以轻松实现元素的自适应排列。
- **响应式图片**
使用`<picture>`元素和`srcset`属性来加载不同分辨率的图片，从而提高加载效率和视觉效果。
```html
<picture>
  <source srcset="small.jpg" media="(max-width: 600px)">
  <source srcset="large.jpg" media="(min-width: 601px)">
  <img src="default.jpg" alt="Example Image">
</picture>
```
- **JavaScript响应式设计**
有时通过 CSS 实现可能不够，我们可以利用JavaScript来辅助进行更复杂的响应式调整。
```js
window.addEventListener('resize', function() {
  if (window.innerWidth < 600) {
    document.body.style.backgroundColor = 'lightblue';
  } else {
    document.body.style.backgroundColor = 'white';
  }
});
```
- **使用高倍图像**
考虑到高DPI屏幕（如视网膜屏），使用更高分辨率的图像来确保在这些设备上的显示质量。
:::

### 说说响应式设计的概念及基本原理 ? <Badge type="warning" text="响应式" />
::: details 含义及作用
响应式设计（Responsive Design）是一种网页设计方法，它使网页能够在各种设备和窗口或屏幕尺寸上良好地显示和操作。

核心目标是提供良好的用户体验，不论用户使用的是PC、平板还是手机。
:::
::: details 基本原理
响应式设计的基本原理是通过使用灵活的网格布局、可调整的图像和媒体查询，根据设备的特征自动调整网页的布局。这里主要有几个关键点：

- 灵活的网格布局：使用百分比而不是固定的像素来定义页面元素的宽度。
- 可调整的图像：根据设备窗口大小动态调整图像尺寸，避免溢出或失真。
- 媒体查询：CSS3提供的功能，根据不同的屏幕尺寸和设备类型应用不同的样式规则以适应不同的显示环境。
:::
::: details 补充
**视口（Viewport）设置**：
在响应式设计里，HTML的`<meta>`标签通常用于设置视口，使得页面宽度和缩放符合设备。
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```
**流动布局（Fluid Layouts）**：
使用百分比、视口宽度（`vw`）或视口高度（`vh`）等相对单位，而不是固定宽度。
```css
.container {
  width: 80%;
}
```
**媒体查询（Media Queries）**：
通过CSS的媒体查询，可以分别为不同的设备或屏幕尺寸定义不同的样式。
```css
@media (max-width: 600px) {
  .container {
    width: 100%; /* 当屏幕宽度小于600px时，.container的宽度将会被设置为100%。 */
  }
}
```
**弹性图片与视频**：
为了保证图片和视频的大小能够自适应，通常会设置最大宽度为100%，这样它们就不会溢出容器。
```css
img {
  max-width: 100%;
  height: auto;
}
```
**设计模式**： 在实际设计中，我们常用“移动优先”设计，即首先设计适应小屏幕的页面，然后逐步适应大屏幕。这种方法有助于确保关键功能在所有设备上都能良好地呈现。还可以搭配 Flexbox 或 CSS Grid 等现代布局工具，以更灵活和高效地实现响应式设计。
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