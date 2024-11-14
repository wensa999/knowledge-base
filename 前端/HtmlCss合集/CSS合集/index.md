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
- 像素密度（Pixel Density）是每英寸拥有的物理像素数，通常用PPI（Pixels Per Inch）表示。<br><br>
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