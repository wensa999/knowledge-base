import viteCompression from "vite-plugin-compression"; 
// 谨记：vite-plugin-compression 在 vitepress 只能打包 dist/assets/ 下面的代码。
// 对于 html 文件，需要单独打包。

export default [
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