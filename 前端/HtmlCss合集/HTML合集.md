---
title: HTML合集
description: HTML 元素与属性, 语义化标签的使用, 表单与表单控件, TML5 新特性（如音视频、Canvas）, SEO 基础知识, 网页的结构化布局,DOM 解析与性能优化
keywords: [HTML 元素与属性, 语义化标签的使用, 表单与表单控件, TML5 新特性（如音视频、Canvas）, SEO 基础知识, 网页的结构化布局,DOM 解析与性能优化]
---

## HTML 合集
::: tip 主要考察点
HTML 元素与属性、语义化标签的使用、表单与表单控件、HTML5 新特性（如音视频、Canvas）、SEO 基础知识、网页的结构化布局、DOM 解析与性能优化。
:::

### HTML 的 src 和 href 属性有什么区别 ?
::: details 应用标签不同
- `src` 属性的作用是 **指定要加载的资源路径**，常出现于 `<script>`、`<img>`、`<audio>`、`<video>` 和 `<iframe>` 等标签中，用于加载 JavaScript 脚本、图像、音频、视频或嵌入的网页文件。
- `href` 属性的作用是 **指定超链接的目标地址**或**定义文档与外部资源的关联**，主要用在 `<a>`、`<link>`、`<area>` 等标签中。例如，当你创建一个超链接 `<a>` 时，需要用 `href` 属性指定用户点击后跳转的目标 `URL`；或者当你在文档头部使用 `<link>` 标签引入外部样式表时，也是使用 `href` 属性来指定样式表的地址。
:::
::: details 资源加载方式不同
- 当浏览器解析到适用于 `src` 属性的标签（比如 `<script>` 和 `<img>`）时，会**暂停其他资源的下载和处理**，直到将该资源加载、编译（如果是 JavaScript）、执⾏（如果是脚本）完成。这种方式称为**阻塞加载**，所以⼀般建议将 JavaScript 脚本放在页面底部。
- 当浏览器识别到适用于 `href` 属性的标签（比如 `<a>` 和 `<link>`）时，会**并⾏下载资源，不会停⽌对当前⽂档的处理**。这种方式称为非阻塞加载，浏览器可以同时处理超链接或引入样式表。
:::

### 什么是 HTML 语义化 ?
::: details 含义
HTML 语义化是指根据内容的结构和含义（内容语义化），选择合适的 HTML 标签（代码语义化），以更好地表达内容的意义和层次。通俗来讲，就是用正确的标签做正确的事情，见名知意。
:::
::: details 语义化的优点
- **对机器友好**：
  - SEO 友好：语义化的标签让搜索引擎更容易理解网页内容，有利于搜索引擎优化。
  - 提高可访问性：例如屏幕阅读器，可以通过语义化标签更好地理解和朗读网页内容，帮助视障用户浏览网页。
  - 内容组织：语义化标签有助于搜索引擎爬虫和其他自动化工具更好地抓取和索引网页内容，甚至自动生成目录。
- **对开发者友好**：
  - 代码可读性：语义化标签增强了代码的可读性，开发者可以更清晰地理解网页结构和内容。
  - 维护和协作：清晰的结构有助于团队协作和项目维护，使得开发者能够快速定位和修改代码。
:::
::: details 常见的语义化标签
- `<header>`：定义文档或部分的头部，通常包含导航、logo 等。
- `<nav>`：定义导航链接部分，包含一组导航链接。
- `<section>`：定义文档中的一个区块，用于分隔内容。
- `<main>`：定义文档的主要内容，文档中主体部分的容器。
- `<article>`：定义独立的内容单元，例如文章、博客帖子、新闻等。
- `<aside>`：定义与主内容相关的辅助内容，通常为侧边栏。
:::
::: details HTML 语义化示例代码
在实际开发中，合理选择和使用语义化标签尤为重要。过度使用或滥用语义化标签可能适得其反。开发者应根据内容的实际含义和结构，选择最适合的标签。
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HTML 语义化示例</title>
</head>
<body>
    <header>
        <h1>网站标题</h1>
        <nav>
            <ul>
                <li><a href="#home">首页</a></li>
                <li><a href="#about">关于我们</a></li>
                <li><a href="#contact">联系我们</a></li>
            </ul>
        </nav>
    </header>
    <main>
        <article>
            <h2>文章标题</h2>
            <p>这是文章的内容。</p>
        </article>
        <aside>
            <h2>侧边栏</h2>
            <p>这是侧边栏的内容。</p>
        </aside>
    </main>
    <footer>
        <p>版权信息 &copy; 2024 面试鸭</p>
    </footer>
</body>
</html>
```
通过上述示例，我们可以清晰地看到页面结构和内容层次，使得代码更具可读性和维护性，同时也提升了网页对搜索引擎和辅助技术的友好性。
:::

### DOCTYPE（文档类型）的作用是什么 ?
::: details 告诉浏览器页面使用哪个 HTML 版本进行编写
DOCTYPE 是 HTML5 中一种标准通用标记语言的文档类型声明，它的目的是**告诉浏览器（解析器）应该以什么样（html 或 xhtml）的文档类型定义来解析文档**，`<!DOCTYPE>` 不是一个 HTML 标签，它是一个**指令**，负责告诉浏览器页面使用哪个 HTML 版本进行编写。
:::
::: details 主要作用
- 启用浏览器的标准模式（Standards mode）或怪异模式（Quirks mode）。
- 用于告知浏览器应使用哪种 HTML 版本来解析文档。这一声明对于确保网页在不同浏览器中的正确显示和行为具有至关重要的作用。DOCTYPE 声明位于 HTML 文档的最顶部，是文档的第一行。
:::
::: details 标准模式和怪异模式的区别
- CSS1Compat（标准模式）：浏览器按照 W3C 的标准严格解析代码，网页的显示效果和性能表现更加符合现代web标准。例如：语雀官网的文档类型就是 CSS1Compat。
- BackCompat（怪异模式）：假如文档缺少 DOCTYPE 或使用错误的 DOCTYPE ，浏览器就可能采用这种模式，页面可能不会按照开发者的预期渲染。
:::
::: details 为什么重要 ? 
正确的 DOCTYPE 声明是现代 web 开发的基础，有助于：
- 提高页面的兼容性，确保在不同的浏览器和设备上都能如预期般正常显示。
- 减少调试和维护的时间，避免了因浏览器解析差异导致的多数常见问题。
```html
<!DOCTYPE html>
```
这行代码告诉所有浏览器该页面使用 HTML5 标准解析。推荐所有现代网页都使用以上声明，因为它启用了浏览器的标准模式，并支持所有最新的 HTML 和 CSS 特性。
:::
::: details 补充
- 浏览器模式的具体影响
  - CSS 渲染：在标准模式中，CSS 盒模型的解释会更加严格，边距和填充的处理与 W3C 的规范一致。在怪异模式中，盒模型可能会回到 IE 早期版本的解释方式，其中 width 属性可能会包含边框和填充。
  - JavaScript 行为：旧的 JavaScript 行为只在怪异模式下被支持。
- 模板和框架：在目前主流的 Web 框架和模板中，正确的 DOCTYPE 声明是自动处理的。例如：在 VScode 中，输入 ! 即可获得一个基础的 HTML 模板。
:::

### HTML 的 script 标签中 defer 和 async 有什么区别 ?
::: details defer 和 async 属性用于控制脚本的加载和执行 ，都是异步加载外部的 JS 脚本文件，两者都不会阻塞 HTML 的解析。
![defer-async](./images/defer-async.png)
:::
::: details 主要区别
- 执行顺序：
  - defer 保证脚本按照在 HTML 中出现的顺序执行，一般是在 HTML 解析完成后才执行。
  - async 谁先下载完成谁先执行， async 可能会阻断解析以执行脚本。
- 适用场景：
  - async 适合不依赖于其他脚本且不被其他脚本依赖的独立模块，例如：计数器或广告加载。
  - defer 适用需要在 HTML 完全解析后才能运行的 JS 脚本，尤其是依赖于 DOM 的 JS 脚本。它保证了脚本执行的顺序性和依赖关系，适合用于包含多个脚本的页面。
:::
::: details 补充
- 页面性能影响
  - <u>性能优化</u>：使用 defer 和 async 可以显著改善页面的加载时间。特别是在加载大型脚本或依赖多个脚本的页面时，合理使用这两个属性能减少页面渲染的阻塞时间，提升用户体验。
  - <u>减少首屏加载时间</u>：由于 async 和 defer 脚本不阻塞HTML解析，可以帮助减少首次内容绘制（FCP）和首次有意义绘制（FMP）的时间，在做 SEO 的时候可以运用上这两个属性。
- 脚本管理技巧：可以通过现代的模块打包工具如 Webpack 、Vite 管理脚本依赖，并自动为不同的脚本分配最合适的加载策略（例如动态导入）。
- 历史兼容性：老旧的浏览器中可能不完全支持或表现不一致。开发时需要考虑到目标用户群体可能使用的浏览器类型。
:::

### 常用的 HTML meta 标签有哪些 ?
::: details 含义
`<meta>` 标签由 `name` 和 `content` 属性定义，用来描述网页文档的属性，比如网页的作者，网页描述，关键词等，除了 HTTP 标准固定了一些 `name` 作为大家使用的共识，还可以自定义 `name`。
- `name` 属性在 `<meta>` 标签中用来指定元数据的名称，想描述的信息类型。
- `content` 属性用来提供与 `name` 属性对应的实际数据或信息。值是具体的内容，可以是文本、网址或其他数据。
:::
::: details charset
`charset` 声明文档使用的字符编码。一般是 UTF-8 编码，支持国际化字符集，是现代网页的标准字符集。
```html
<meta charset="UTF-8">
```
:::
::: details viewport
`viewport` 是为了响应式设计而设置的，确保页面在不同设备上正确缩放和渲染。`width=device-width` 使页面宽度等于设备的屏幕宽度，`initial-scale=1.0` 设置初始缩放比例。
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
content 参数有以下几种:
- `width`：宽度(数值/device-width)；
- `height`：高度(数值/device-height)；
- `initial-scale`：初始缩放比例；
- `maximum-scale`：最大缩放比例；
- `minimum-scale`：最小缩放比例；
- `user-scalable`：是否允许用户缩放(yes/no）
:::
::: details description
`description` 提供了页面的简短描述，这些描述在搜索引擎结果中可能会显示为页面的摘要。用于提高页面的SEO效果。
```html
<meta name="description" content="这是一个页面描述。">
```
:::
::: details keywords
`keywords` 可以在 SEO 中设置以尝试优化搜索结果。
```html
<meta name="keywords" content="关键词1, 关键词2">
```
:::
::: details author
`author` 用于指明文档的作者名字。
```html
<meta name="author" content="作者名">
```
:::
::: details refresh
用于设置页面在一定时间后刷新或重定向到另一个URL。`content="30"` 表示每30秒刷新页面一次。
```html
<meta http-equiv="refresh" content="30">
```
:::
::: details robots
`robots` 用于告诉搜索引擎蜘蛛不要索引这个页面，或不要跟踪页面上的链接。`noindex` 防止页面被索引，`nofollow` 防止搜索引擎跟踪链接。
```html
<meta name="robots" content="noindex, nofollow">
```
content 参数有以下几种：
- `all`：文件将被检索，且页面上的链接可以被查询；
- `none`：文件将不被检索，且页面上的链接不可以被查询；
- `index`：文件将被检索；
- `follow`：页面上的链接可以被查询；
- `noindex`：文件将不被检索；
- `nofollow`：页面上的链接不可以被查询。
:::
::: details X-UA-Compatible
`X-UA-Compatible` 为了指定 Internet Explorer 浏览器使用最新的内核渲染当前页面，有助于解决某些兼容性问题。
```html
<meta http-equiv="X-UA-Compatible" content="IE=edge">
```
:::
::: details Open Graph
Open Graph 一般用于社交媒体/平台上，定义了当网页被分享时显示的标题、描述、图片和链接等信息。这些信息有助于提高链接分享的吸引力和信息的完整性。
```html
<meta property="og:title" content="标题">
<meta property="og:description" content="描述">
<meta property="og:image" content="图片URL">
<meta property="og:url" content="网页URL">
```
:::
::: details Twitter Card
Twitter Card 与 Open Graph 类似，Twitter Card 标签允许控制分享到 Twitter 时的呈现方式。用于增加推文的吸引力和点击率。
```html
<meta name="twitter:card" content="summary">
<meta name="twitter:site" content="@用户名">
<meta name="twitter:title" content="页面标题">
<meta name="twitter:description" content="页面描述">
<meta name="twitter:image" content="图片URL">
```
:::
::: details Content-Type
Content-Type 用来定义 HTML 文档的内容类型和字符集，但它的使用已经比较少见，因为较新的 HTML5 规范推荐使用简单的 charset（第一个）定义。
```html
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
```
:::

### HTML5 相比于 HTML 有哪些更新 ?
::: details 语义化更强的 HTML 元素
引入如 `article`、`section`、`nav`、`header` 和 `footer` 等元素，帮助创建结构更清晰、语义明确的网页，有利于 SEO 和内容的可访问性。
- `header`：定义文档的页眉（头部）。
- `footer`：定义文档或节的页脚（底部）。
- `nav`：定义导航链接的部分。
- `article`：定义独立的文章内容。
- `section`：定义文档中的节（section、区段）。
- `aside`：定义与页面主内容相关联但又相对独立的内容，如侧边栏。
:::
::: details 表单控件增强
新增多种表单输入类型（如 `email`、`date`），直接支持数据验证，极大地提高了表单的易用性和功能性。使得收集和验证用户输入更加方便。
- `type="email"`、`type="url"`：自动验证用户输入格式。
- `type="number"`、`type="range"`：输入数字或范围。
- `type="search"`：优化的搜索框。
- `type="color"`：颜色选择器。
- `placeholder`：输入框为空时显示的提示文字。
- `required`、`pattern`：简化了数据验证过程。
- `time`：时分秒
- `data`：日期选择年月日
- `datatime`：时间和日期(目前只有Safari支持)
- `datatime-local`：日期时间控件
- `week`：周控件
- `month`：月控件
:::
::: details 音视频支持
原生支持音频（`audio`）和视频（`video`）内容，无需依赖外部插件，提高了多媒体内容的访问速度和兼容性。
- `audio` 标签：用于嵌入音频内容。
```html
<audio src="audio.mp3" controls autoplay loop></audio>
```
- `video` 标签：用于嵌入视频内容。
```html
<video src="video.mp4" poster="poster.jpg" controls></video>
```
- `source` 标签：在音视频标签内使用，为不同的浏览器提供多种格式的媒体文件。
```html
<video controls>
  <source src="video.mp4" type="video/mp4">
  <source src="video.webm" type="video/webm">
</video>
```
:::
::: details 新的 API 支持
引入了多个强大的 API，如 `canvas`、`geolocation`、`drag` and `drop`，增强了网页的功能性，使其能支持更复杂的用户交互。
- 拖放API：允许用户拖放文件直接到网页中。
```html
<img draggable="true" />
```
- Canvas API：用于在网页上绘制图形
```html
<canvas id="myCanvas" width="200" height="100"></canvas>
```
- Geolocation API：用于获取用户设备的地理位置。
:::
::: details Web 存储和 WebSockets
提供了更先进的数据存储方案（localStorage 和 sessionStorage）和实时通信能力（WebSockets），让网页应用更像传统的桌面应用。
- Web Storage：提供 localStorage 和 sessionStorage，用于在客户端存储数据。
- WebSockets：用于创建实时的、双向的、无状态的、基于文本或二进制数据的通信连接。
:::
::: details 更好的连接性和离线支持
通过应用程序缓存（Application Cache）支持离线应用，使得 Web 应用能够更灵活地在没有网络的环境下使用。
- Offline Web Applications：HTML5 提供了应用程序缓存，允许网站在离线状态下运行。
:::
::: details 进度条和度量器
- progress：显示操作的进度（IE、Safari不支持）。
- meter：显示磁盘使用情况的标量值。（IE、Safari不支持）
:::
::: details 更丰富的图形和效果
- CSS3 Integration：HTML5 与 CSS3 紧密集成，支持更复杂和动态的视觉效果。
- SVG Integration：支持可缩放矢量图形 (SVG) 的直接嵌入。
:::
::: details 移除过时元素
- 比如纯表现的元素：basefont，big，center，font, s，strike，tt，u;
- 对可用性产生负面影响的元素：frame，frameset，noframes；
:::
::: details 补充
- <u>HTML5 解析算法</u>：HTML5 规范定义了如何解析标记语言的详细算法，这对开发兼容性更强、更健壮的浏览器和工具有重要意义。
- <u>微数据（Microdata）</u>：HTML5 支持微数据，这是一种将数据嵌入 HTML 文档的方式，有助于搜索引擎和其他应用程序更好地理解、索引和利用网页的数据。
- <u>HTML5 安全性</u>：虽然 HTML5 带来了许多新特性，但也引入了新的安全挑战。例如，跨源资源共享（CORS）、Web 存储和离线应用等特性需要开发者采取额外的安全措施。
- <u>HTML5 和 CSS3 的关系</u>：HTML5 常与 CSS3 一同使用，共同支持网页的布局、样式和动画效果，使网页更具吸引力和动态性。
- <u>全局属性的扩展</u>：HTML5 扩展了一些全局属性，如 contenteditable，允许用户编辑网页的任何元素，spellcheck，自动检查拼写错误。
- <u>HTML5 的未来发展</u>：随着 Web 技术的不断进步，HTML5 也在持续发展中。例如，Web Components 技术允许开发者创建封装好的可重用的组件，这将进一步改变 Web 开发的方式。
:::

### HTML 中，img 标签 srcset 属性的作用是什么 ?
::: details 为`<img>`标签指定多个源图像，并根据设备的屏幕大小和分辨率来选择最合适的图像
在开发响应式页面时，经常需要考虑图像在不同设备上的显示效果。`srcset` 属性就非常有用，它允许我们为 `<img>` 标签指定多个源图像，并根据设备的屏幕大小和分辨率来选择最合适的图像。这样做的好处是可以**避免在小屏设备上加载过大的图像，节省带宽并提升页面的加载速度**。
:::
::: details 主要作用
`srcset` 属性可为同一图像提供多个文件源和各自的分辨率描述符。浏览器会根据当前设备的屏幕尺寸（如宽度）和像素密度（如 DPI ）来选择最合适的图像源进行加载。这样，就能 **获得与其设备相匹配的最佳图像体验，而不必加载比所需更大或更高分辨率的图像，从而节省带宽并加快页面加载速度**。用法如下：
```html
<img 
  src="small.jpg" 
  srcset="small.jpg 500w, 
  medium.jpg 1000w, 
  large.jpg 1500w" 
  alt="示例图片"
/>
<!-- 如果屏幕宽度接近 500 像素，它会加载 small.jpg -->
<!-- 如果接近 1000 像素，则会加载 medium.jpg -->
<!-- ... 以此类推  -->
```
一般情况下，`srcset` 和 `sizes` 属性一起使用，因为 `sizes` 可以帮助浏览器更准确地知道在不同视图下应该显示多大的图像，这样浏览器在选择图像时就更加精准了。
```html
<img 
  src="small.jpg"
  srcset="small.jpg 500w, 
  medium.jpg 1000w, 
  large.jpg 1500w"
  sizes="(max-width: 600px) 500px, (max-width: 900px) 1000px, 1500px"
  alt="示例图像"
>
<!-- 当视口宽度最大为 600px 时，图像的显示大小应为 500px 宽。 -->
<!-- 当视口宽度最大为 900px 时，图像的显示大小应为 1000px 宽。 -->
<!-- 如果视口宽度超过 900px 时，图像的显示大小应为 1500px 宽。 -->
```
它确保了图像不会过大或过小，从而避免了不必要的带宽消耗，并确保图像在各种设备上都能快速且正确地加载。
:::
::: details 补充
`srcset` 还可以与 `<picture>` 元素结合使用。`<picture>` 元素提供了更复杂的图像源选项，可以根据不同的媒体条件（如屏幕宽度和分辨率）指定不同的图像源。这对于艺术方向性的响应式图像特别有用，比如当你希望在不同设备上显示不同裁剪或方向的图片。
```html
<picture>
  <source 
    media="(min-width: 800px)"
    srcset="large-1.jpg 1x, large-2.jpg 2x"
    sizes="(min-width: 1200px) 600px, (min-width: 1000px) 50vw, 100vw">
  <!-- source 针对视口宽度至少为 800px 的设备 -->
  <!-- srcset 提供了两种分辨率（1x 和 2x）的大图像，适用于高分辨率显示设备 -->
  <!-- sizes 属性进一步定义了不同视口宽度下图像的显示宽度，提供更精细的控制 -->
  <source 
    media="(min-width: 400px)"
    srcset="medium-1.jpg 1x, medium-2.jpg 2x">
  <!-- source 元素针对视口宽度至少为 400px 的设备。同样使用 srcset 提供普通和高分辨率的中等尺寸图像。 -->
  <img 
    src="default.jpg" 
    srcset="small-1.jpg 1x, small-2.jpg 2x"
    alt="Responsive image">
    <!-- img 作为所有 <source> 元素的后备选项。 -->
    <!-- 如果没有任何 <source> 元素的条件被满足，或者浏览器不支持 <picture> 元素，将加载 <img> 中定义的图像。 -->
    <!-- 这里还使用了 srcset 来为小图提供不同分辨率的版本。 -->
</picture>
```
:::

### HTML 行内元素有哪些 ? 块级元素有哪些 ? 空（void）元素有哪些 ?  
::: details 行内元素（Inline Elements）
行内元素通常用于文本内部，它们不会导致文本换行，而是在内容流中连续展示。这些元素主要用来改变一小块内容的样式或行为，而不影响周围内容的布局。
- `<span>`：用于对文本的小块部分进行分组和样式设置。
- `<a>`：定义超链接，用于从一个页面链接到另一个页面。
- `<img>`：将图像嵌入到文档中，虽然它看起来像是块级，但实际上它是行内的。
- `<b>` 和 `<i>`：分别用于加粗和倾斜文本，用于文本的简单样式改变。
- `<input>`：可以在文本行中直接显示，不会创建新的行。用于创建各种类型的数据输入字段
- `<select>`：用于在表单中创建下拉选择菜单，不打断行的连续性
- `<strong>`：用于为文本提供强调（通常表现为粗体），表现在行内，不会引起文本换行。
:::
::: details 块级元素（Block-level Elements）
块级元素在页面中通常表现为“块”，会在其前后自动创建换行。块级元素用于结构上的组织，它们会占据其父元素（容器）的完整宽度。
- `<div>`：用于文档中的分区或布局目的，非常灵活。
- `<p>`：定义段落，是文本的基本块级元素。
- `<h1>` 到 `<h6>`：定义六级标题，`<h1>`是最重要的，通常用于主标题。
- `<ul>`、`<ol>`：分别定义无序和有序列表。
- `<li>`：列表项，通常包含在 `<ul>` 或 `<ol>` 元素中。
:::
::: details 空元素（Empty Elements）
空元素是那些没有结束标签、只有开始标签的元素，因为它们不包含任何内容。
- `<img>`：插入图片，需要 `src` 属性指定图像源。
- `<br>`：在文本中插入一个换行，用于改变内容的排列方式。
- `<hr>`：创建一条水平线，用于分隔内容。
- `<input>`：用于创建输入字段，如文本框、复选框、单选按钮等。
- `<meta>`：提供关于 HTML 文档的元数据，如定义字符集、页面描述等。
- `<link>`：用于链接外部资源，如 CSS 文件。
:::

### HTML5 的离线储存怎么使用 ? 它的工作原理是什么 ?
::: details 含义
HTML5 引入了一些强大的技术来支持离线存储，使得我们可以创建在无网络状态下也能正常工作的应用。这些技术包括本地存储（Local Storage）和离线存储（Application Cache）。

离线存储指的是：允许开发者指定哪些文件（如 HTML 页面、图像、JS 脚本和 CSS 样式表）应该被浏览器缓存，并能够在没有网络连接时访问它们。
:::
::: details 工作原理
- **缓存清单文件**：首先，需要创建一个清单文件（通常以 `.appcache` 扩展名保存），在这个文件中列出要缓存的资源。这个文件必须声明正确的 MIME 类型，即 `text/cache-manifest`。
- **引用清单文件**：在 HTML 页面的 `<html>` 标签中使用 `manifest` 属性引用这个清单文件。
```html
<html manifest="example.appcache">
```
- **结构清单文件**：清单文件的结构通常如下
  - CACHE：后面列出的文件在首次下载后会被浏览器缓存，即使用户离线也可以访问。
  - NETWORK：指定的资源永远不会被缓存，总是从服务器请求，*表示默认情况下所有其他资源都需要网络连接。
  - FALLBACK：提供备用页面的路径，如果用户请求的资源无法访问，将返回这个备用页面。
```text
# 2024-01-01 v1.0.0
CACHE:
/css/style.css
/js/app.js
/images/logo.png

NETWORK:
*

FALLBACK:
/ /offline.html
```
:::
::: details 如何更新缓存
- 更新 manifest 文件
- 通过 JS 操作
- 清除浏览器缓存
:::
::: details 使用场景和优势
离线应用缓存最大的好处是**提高了应用在离线状态时的可用性**，同时也可以**减少服务器的负载**，因为许多资源都是从本地缓存加载的。这对于那些需要**在网络不稳定的环境下工作的应用**特别有用，例如**移动应用或在偏远地区使用的服务**。
:::
> [!WARNING] 注意事项
> - 确保更新缓存清单文件时，更改文件内的任何部分（如注释中的版本号），以触发浏览器重新下载文件。
> - 离线缓存可能导致开发过程中的资源更新问题。开发者在测试阶段需要频繁清理浏览器缓存，或使用版本控制技巧。
> - HTML5 的离线应用缓存功能在新的 HTML 规范中已被弃用，被更强大的 Service Workers 取代，后者提供了更精细的控制能力和缓存管理功能。
#### Service Workers
现代 Web 应用开发趋向于使用 Service Workers 来实现离线功能和资源缓存，因为它们提供了更高的灵活性和控制能力。

::: details 含义
Service Workers 允许你在用户的浏览器中运行一个脚本作为一种网络代理。这意味着 Service Workers 可以控制网络请求，缓存资源，以及在用户离线时提供网页功能。

Service Workers 运行在 Web Worker 的上下文中，这意味着它们不依赖于具体的网页脚本，可以独立于网页背后运行。
:::
::: details 工作原理
- 注册：首先，在 JS 相关文件中注册 Service Worker。
```js
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js').then(function(registration) {
    console.log('Service Worker 注册成功 with scope:', registration.scope);
  }).catch(function(err) {
    console.log('Service Worker 注册失败:', err);
  });
}
```
- 安装：注册成功后，Service Worker 将进入安装阶段。在这个阶段，我们需要缓存一些静态资源，如 HTML 页面、CSS 文件、JS 文件和图像。
```js
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open('v1').then(function(cache) {
      return cache.addAll([
        '/index.html',
        '/style.css',
        '/script.js'
      ]);
    })
  );
});
```
- 激活：安装后，Service Worker 需要激活。在激活阶段，还可以处理旧缓存的清理。
```js
self.addEventListener('activate', function(event) {
  var cacheWhitelist = ['v1'];

  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
```
- 拦截请求：一旦激活，Service Worker 将能够拦截所有对其作用域内资源的请求。这使得Service Worker可以返回缓存的资源或调用网络请求。
```js
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request);
    })
  );
});
```
:::
::: details 特点和优势
- 离线体验：用户在离线状态下依然可以访问网站和应用。
- 性能提升：通过缓存资源来加速页面加载时间，特别是在网络条件不佳的情况下。
- 背景同步：Service Workers可以在后台同步数据，即使用户已经离开了网页。
- 推送通知：即使在浏览器关闭的情况下也可以向用户发送推送通知。
:::
::: details 注意事项
- Service Workers 只支持 HTTPS 的环境下使用，因为涉及到敏感的网络请求拦截。
- 开发和调试 Service Workers 可能会有些复杂，特别是在处理缓存策略和更新机制时。
:::

### 浏览器是如何对 HTML5 的离线储存资源进行管理和加载的 ?
::: details 管理过程
- 清单文件：创建一个包含资源列表的清单文件（通常命名为 manifest.appcache ），并在 HTML 文件中通过 `<html manifest="example.appcache">` 引用。
- 缓存下载：当用户首次访问应用时，浏览器解析清单文件并下载列出的所有资源到应用程序缓存中。
- 缓存更新：每次页面访问时，浏览器都会检查清单文件是否有更新。如果检测到清单文件或其中一个资源发生变化，浏览器将重新下载改变的资源并更新缓存。
- 离线访问：一旦资源被缓存，即使在离线状态下，浏览器也会使用缓存的资源来加载页面。
:::
::: details 加载过程
- 当一个请求的资源存在于应用程序缓存中时，即使设备处于离线状态，浏览器也会直接从缓存中加载该资源。
- 如果请求的资源不在缓存中，且设备处于离线状态，浏览器将使用清单文件中定义的备用资源（如果有设置的话）。
:::

### HTML 中，title 与 h1 标签的区别是什么 ?
- **位置和作用**
  - `<title>` 用于定义浏览器工具栏或标签页上的标题，对用户在浏览器外部的可见性和 SEO影响最大；
  - `<h1>` 用于页面内部，标识主要内容，对页面结构和内部 SEO 有重要作用。
- **可见性**：`<title>` 在页面外可见，`<h1>` 在页面内可见。
- **SEO重要性**：两者都非常重要
  - `<title>` 更影响搜索引擎结果页中如何展示网页
  - `<h1>` 影响搜索引擎对页面内容的理解
::: details title 标签
- 用途：
`<title>` 标签定义的是整个网页的标题。它是 HTML 文档头部 (`<head>`) 中的一个必要元素，主要用于指定网页的标题。
- 功能：
这个标题会显示在浏览器的标签页上，是用户在浏览器标签页或书签中看到的描述性文本。

搜索引擎结果页 (SERP) 上显示的标题通常取自于这个标签，对 SEO 至关重要。
- 可见性：
`<title>` 标签的内容不会在网页的视图区域直接显示，只在浏览器的标题栏或页面的标签上显示。
:::
::: details h1 标签
- 用途：
`<h1>` 标签用于定义网页中的主要标题，是 HTML 文档体 (`<body>`) 中的内容，通常用来指示页面的主要内容或主题。
- 功能：
在 HTML 文档中，`<h1>` 标签用于突出显示重要的标题，是页面结构的一部分。理论上，一个页面应该只有一个 `<h1>` 标签，以标明页面的主要主题，尽管在实际应用中，有时会根据设计需要使用多个。

它对搜索引擎优化（SEO）也很重要，因为搜索引擎算法倾向于把 `<h1>` 标签视为页面内容层次的重要指示。
- 可见性：
`<h1>` 标签的内容直接显示在网页上，通常是最大和最显眼的标题，以吸引人注意。
:::

### HTML 中，b 与 strong 标签的区别是什么 ?
`<b>` 和 `<strong>` 标签都用于文本的样式展示，都能使文本加粗显示。
- 但是它们的使用应当根据内容的语义需要来选择。
  - 如果文本的加粗仅仅是为了吸引视觉注意力而没有其他特别的意义，使用 `<b>` 标签是合适的。
  - 如果文本需要表达额外的重要性或强调，则应选择 `<strong>` 标签。
::: details b 标签
- **语义含义**：`<b>` 标签没有特定的语义含义，仅用于从视觉上加粗文本，而不表示文本是重要或强调的。它主要用于那些仅需视觉改变，而没有其他语义重要性的场景。
- **用途**：常用于不需要特别强调但希望突出的文本，如关键词、产品名称、或界面中的某些元素，这些内容并不比周围文本更为重要。
:::
::: details strong 标签
- **语义含义**：`<strong>` 标签具有强调的语义意义，表示其内的文本是重要的、严肃的或紧急的。浏览器会以加粗的方式显示其内容，但使用这个标签还表明了文本具有高度的重要性。
- **用途**：用于需要表达强烈情感、重要性或紧迫性的文本。例如，在警告或提示信息中，可能会用 `<strong>` 来强调特别需要用户注意的部分。
:::
::: details 样式与可访问性
- 样式：默认情况下，两者 都会使文本加粗。然而，因为 `<strong>` 具有额外的语义重要性，所以使用 `<strong>` 更适合那些需要强调的内容。
- 可访问性：屏幕阅读器会读取 `<strong>` 标签包裹的内容时加重语气，因为这些内容被视为有特别强调的信息。 `<b>` 标签的内容则仅仅是正常语气，因为它只表示普通的文本样式更改。
:::

### HTML 中，i 与 em 标签的区别是什么 ?
`<i>` 和 `<em>` 标签都用于改变文本的样式，都是使文本以斜体显示。

`<i>` 标签只展示样式，不强调内容。

`<em>` 标签不仅展示样式，还具有强调文本的语义意义。
::: details i 标签
主要用于 **在视觉上改变文本样式**，使文本以斜体形式显示。它并不携带任何特定的语义重要性或强调意味，而仅仅是为了样式效果。通常用来表示技术术语、外来语、思想或船只名称等。
```html
<p>我最喜欢的书是<i>哈利·波特</i>系列。</p>
```
如上的 `<i>` 标签用于表示书名，主要是出于传统的排版习惯。
:::
::: details em 标签
`<em>` 标签具有强调文本的语义意义。当使用 `<em>` 时，表示包裹的内容在上下文中具有较高的重要性。通常也会以斜体显示 `<em>` 标签中的内容，但其主要目的是**强调文本的重要性**，这一点**对屏幕阅读器尤为重要**，因为**会改变语音的语调来反映文本的强调**。
```html
<p>你<strong>必须</strong>记得带上你的<em>护照</em>和<em>机票</em>。</p>
```
如上的 `<em>` 标签用来强调 “护照” 和“机票”这两个关键事项，传达它们的重要性。
:::

### iframe 有哪些优点和缺点 ?
`<iframe>` 是一个非常强大的 HTML 元素，允许我们在当前网页中嵌入另一个独立的网页。在集成第三方内容如视频、地图等方面非常有用。但是用了太多的 `<iframe>` 会影响页面加载速度，并对 SEO 和网页的可访问性带来挑战。
::: details 优点
- **内容隔离**：将第三方内容（如视频、地图）嵌入页面，不影响主页面的样式和脚本。
- **防止嵌入内容的恶意脚本**：可以阻止嵌入内容与主页面直接交互，减少 XSS 风险。
- **应用集成**：方便集成支付网关、社交媒体等外部服务，无需重构页面。
- **简化管理**：适用于频繁更新的内容（如新闻、天气），集中管理更简单。
:::
::: details 缺点
- **性能问题**：每个 `<iframe>` 都需要独立的 HTTP 请求，会增加页面加载时间，会阻塞主页面的 onload 事件，特别是多个 `<iframe>` 时。
- **SEO 影响**：搜索引擎会忽略 `<iframe>` 中的内容，影响搜索排名。
- **可访问性**：对屏幕阅读器不友好，需要适当的标题和描述。
- **布局和响应式设计**：固定大小的 `<iframe>` 难以适应不同屏幕，需要额外的 CSS 调整。
- **跨域问题**：同源政策限制了与不同域的 `<iframe>` 内容交互，但绕过这些限制可能带来安全风险。
:::

### HTML 中，label 标签的作用是什么 ? 如何使用 ?
`<label>` 标签用于提升表单的可用性和可访问性，它把文本标签和相应的表单控件（如输入框）关联起来，让用户点击标签时，输入焦点自动跳到相应控件上。 
::: details 作用
- **提升可用性**：用户点击 `<label>` 标签时，会自动聚焦到对应的表单控件。
- **增强可访问性**：对使用屏幕阅读器的用户尤为重要，屏幕阅读器会读取 `<label>` 的内容，帮助用户理解表单控件的用途。
:::
::: details 使用
::: code-group
```html [包裹控件]
<!-- 将 <label> 标签直接包裹表单控件 -->
<label>
  用户名:
  <input type="text" name="username">
</label>
```
```html [通过 for 属性关联]
<!-- 使用 for 属性，将 <label> 标签和表单控件的 id 关联 -->
<label for="username">用户名:</label>
<input type="text" id="username" name="username">
```
```html [完整示例]
<!-- 用户点击“邮箱”或“密码”标签时，输入焦点会自动跳到对应的输入框。 -->
<form>
  <label for="email">邮箱:</label>
  <input type="email" id="email" name="email">

  <label for="password">密码:</label>
  <input type="password" id="password" name="password">

  <button type="submit">提交</button>
</form>
```
:::

### Canvas 和 SVG 有什么区别 ?
Canvas 和 SVG 都是用于在网页上**绘制图形的技术**，但它们在实现方式、性能和使用场景上有明显的区别。
- Canvas 是**基于像素的即时绘制技术**，适合频繁更新和复杂动画。
- SVG 是**基于矢量的图形格式**，适合需要无损缩放和高分辨率的静态图形。
::: details 具体的区别
- **渲染方式**
  - Canvas：逐像素渲染，适合实时动态绘制。
  - SVG：基于矢量描述，适合静态和简单的动态绘制。
- **性能**
  - Canvas：高性能，适合频繁更新的图形和复杂动画。
  - SVG：在处理复杂图形时，性能可能会下降。
- **交互和 DOM 集成**
  - Canvas：不具备内置的 DOM 交互，需要额外的事件处理代码。
  - SVG：每个图形元素都是 DOM 节点，天然支持交互和事件处理。
- **使用场景**
  - Canvas：游戏开发、实时数据可视化、复杂动画。
  - SVG：图标、标志、图表、需要高分辨率和可缩放性的图形。
:::
::: details Canvas 的主要特点及优缺点
- **特点**
  - 基于像素：Canvas 绘图是逐像素操作，类似于在位图画布上绘制。
  - 即刻渲染：一旦图形绘制完成，就无法直接访问或修改其内容，除非重新绘制。
  - 不具备DOM特性：绘制在 Canvas 上的图形不是 DOM 元素，不能通过 DOM 直接访问和修改。
  - 动态绘图：非常适合需要频繁更新和复杂图形操作的应用，如游戏、动态数据可视化等。
- **优点**
  - 高性能：对于频繁变化和复杂的动画，Canvas 提供了较高的性能。
  - 细粒度控制：通过 JavaScript API，可以对每个像素进行精确控制，适用于精细的图形绘制。
  - 适合实时渲染：能高效处理大批量图形的实时渲染。
- **缺点**
  - 无法缩放：因为是基于像素的图形，缩放时可能失真。
  - 无内置交互：需要额外编写代码来处理用户交互。
  - 复杂性：处理复杂图形时，代码量和复杂度较高。
```html
<canvas id="myCanvas" width="500" height="500"></canvas>
<script>
  const canvas = document.getElementById('myCanvas');
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'green';
  ctx.fillRect(10, 10, 100, 100);
</script>
```
:::
::: details SVG 的主要特点及优缺点
- **特点**
  - 基于矢量：SVG 使用 XML 描述图形，可以缩放到任意大小而不失真。
  - DOM 集成：SVG 元素是 DOM 节点，可以通过 CSS 和 JavaScript 进行样式和行为操作。
  - 静态和动态支持：既适用于静态图形，也支持简单动画和交互。
  - 高分辨率：图形可以在任何分辨率下保持清晰，不会因为放大或缩小而失真。
- **优点**
  - 可缩放性：图形可以无损缩放，非常适合响应式设计和高分辨率显示。
  - 可访问性：SVG 图形是 DOM 的一部分，可以通过 CSS 和 JavaScript 进行操作，易于实现交互效果。
  - 高可读性：SVG 文件是 XML 格式，具有良好的可读性和可维护性。
  - 内置交互：SVG 中的每个图形元素都是可独立操作的 DOM 节点，支持事件监听和响应。
- **缺点**
  - 性能问题：在处理复杂动画和大量图形元素时，性能可能不如 Canvas。
  - 浏览器兼容性：某些复杂特性在不同浏览器上的支持情况不完全一致。
  - 复杂性：对于非常复杂的图形，SVG 文件的大小和复杂度可能会增加。
```html
<svg width="500" height="500">
  <rect x="10" y="10" width="100" height="100" fill="green"/>
</svg>
```
:::

### HTML 的 head 标签有什么作用 ? 其中哪些标签必不可少 ?
::: details 含义
`<head>` 标签用于包含文档的元数据，这些元数据不会在页面上直接显示，但对页面的设置、SEO、样式、脚本和其他行为有重要影响。
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>我的网页</title>
    <meta name="description" content="这是一个示例网页">
    <link rel="stylesheet" href="styles.css">
    <link rel="icon" href="favicon.ico" type="image/x-icon">
    <script src="scripts.js" defer></script>
  </head>
  <body>
    <h1>欢迎来到我的网页</h1>
  </body>
</html>
```
:::
::: details 作用
- **定义文档标题**：使用 `<title>` 标签定义页面在浏览器标签中的标题。
- **引入样式和脚本**：使用 `<link>` 标签引入外部CSS文件，使用 `<style>` 标签定义内联 CSS，使用 `<script>` 标签引入和定义 JavaScript 脚本。
- **提供文档元数据**：使用 `<meta>` 标签提供关于文档的描述、作者、关键词、字符集等信息。
- **链接图标**：使用 `<link>` 标签定义网站图标（favicon）。 

其中 `<title>` 标签和` <meta>` 标签是必不可少的。
:::