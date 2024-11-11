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
