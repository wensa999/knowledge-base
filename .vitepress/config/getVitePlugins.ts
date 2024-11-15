import viteCompression from "vite-plugin-compression"; // 压缩 dist/assets/ 目录
import AutoNav from "vite-plugin-vitepress-auto-nav"; // 自动生成导航栏和侧边栏 目录

export default [
  // https://github.com/Xaviw/vite-plugin-vitepress-auto-nav/blob/master/README-CN.md
  AutoNav({
    itemsSetting: {
      "快速开始": { hide: true},
      "JS合集": { sort: 1 },
      "JS基础": { sort: 11 },
      "JS进阶": { sort: 12 },
      "ES6合集": { sort: 13 },
      "TS合集": { sort: 14 },
      "HtmlCss合集": {sort: 2 },
      "HTML合集": { sort: 21 },
      "CSS合集": { sort: 22 },
      "其它": { sort: 3 }
    }
  }),
  // https://github.com/vbenjs/vite-plugin-compression/blob/main/README.zh_CN.md
  viteCompression({
    verbose: true,
    disable: false,
    threshold: 10240,
    algorithm: "gzip",
    ext: ".gz",
  }),
  viteCompression({
    verbose: true,
    disable: false,
    threshold: 10240,
    algorithm: "brotliCompress",
    ext: ".br",
  }),
]


// pattern: ["**/!(README|TODO).md"], // 也可以在这里排除不展示的文件，例如不匹配 README 和 TODO 文件
// settings: {
//  a: { hide: true }, // 不显示名称为 a 的文件夹或 md 文件
//  b: { title: 'bb' }, // 名称为 b 的文件夹或文件在菜单中显示为 bb
//  c/b: { sort : 3 }, // 通过路径精确匹配 c 文件夹下的 b 进行配置，排序时位于下标3的位置或最后
//  c/b2: { useArticleTitle: false }, // 关闭使用文章一级标题作为文章名称
//  d: { collapsed: true }, // 文件夹折叠配置
// },
// compareFn: (a, b) => {
//  // 按最新提交时间(没有提交记录时为本地文件修改时间)升序排列
//  return (b.options.lastCommitTime || b.options.modifyTime) - (a.options.lastCommitTime || a.options.modifyTime)
// },
// useArticleTitle: true // 全局开启使用文章一级标题作为文章名称