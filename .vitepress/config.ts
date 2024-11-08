import { defineConfig } from "vitepress";
import viteCompression from "vite-plugin-compression"; 
// 谨记：vite-plugin-compression 在 vitepress 只能打包 dist/assets/ 下面的代码
import nav from "./nav";
import sidebar from "./sidebar";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "knowledge-base",
  description: "wensa 的前端知识库",
  srcDir: "前端",
  head: [["link", { rel: "icon", href: "/logo.svg", type: "image/svg+xml" }]],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/logo.svg",
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "返回顶部",
    docFooter: {
      prev: "上一页",
      next: "下一页",
    },
    outline: {
      level: "deep", // 右侧大纲标题层级
      label: "目录大纲", // 右侧大纲标题文本配置
    },
    nav,
    sidebar,
    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "搜索知识",
            buttonAriaLabel: "搜索知识",
          },
          modal: {
            noResultsText: "未找到相关结果",
            resetButtonTitle: "清除查询条件",
            footer: {
              selectText: "选择",
              navigateText: "切换",
            },
          },
        },
      },
    },
    socialLinks: [
      {
        icon: {
          svg: '<svg t="1730818404918" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6884" width="200" height="200"><path d="M510.354286 0c281.856 0 510.317714 228.498286 510.317714 510.354286s-228.461714 510.317714-510.317714 510.317714C228.498286 1020.708571 0 792.210286 0 510.354286 0 228.498286 228.498286 0 510.354286 0z" fill="#C71D23" p-id="6885"></path><path d="M768.694857 226.816H415.817143a189.001143 189.001143 0 0 0-189.001143 189.037714v352.804572c0 13.897143 11.300571 25.234286 25.234286 25.234285h371.712a170.093714 170.093714 0 0 0 170.093714-170.130285v-144.896a25.234286 25.234286 0 0 0-25.197714-25.234286h-289.828572a25.234286 25.234286 0 0 0-25.197714 25.234286v62.976c0 13.092571 9.984 23.881143 22.747429 25.088l2.413714 0.146285h176.457143a25.234286 25.234286 0 0 1 25.088 22.747429l0.109714 2.413714v12.617143a75.593143 75.593143 0 0 1-75.593143 75.593143H365.421714a25.234286 25.234286 0 0 1-25.234285-25.197714v-239.396572c0-40.484571 31.817143-73.545143 71.862857-75.52l3.766857-0.109714h352.768a25.234286 25.234286 0 0 0 25.234286-25.197714V252.050286c0.073143-13.897143-11.227429-25.234286-25.124572-25.234286z" fill="#FFFFFF" p-id="6886"></path></svg>'
        },
        link: "https://gitee.com/wensa946/knowledge-base.git",
      },
    ],
    footer: {
      copyright: "knowledge-base | Copyright © 2024 wensa946",
    },
    lastUpdated: {
      text: "上次更新",
      formatOptions: {
        dateStyle: "short", // 默认 short，full
        timeStyle: "medium", // 默认 short，medium
      },
    },
  },
  markdown: {
    lineNumbers: true,
  },
  vite: {
    plugins: [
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
    ],
  },
});
