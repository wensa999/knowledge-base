import { defineConfig } from "vitepress";
import socialLinks from "./config/socialLinks";
import search from "./config/search";
import getVitePlugins from './config/getVitePlugins';

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'zh-Hans',
  title: "knowledge-base",
  description: "wensa 的前端知识库",
  srcDir: "前端",
  head: [
    ['meta', { name: 'description', content: '前端知识库' }],
    ['meta', { name: 'keywords', content: 'vitepress, vite, knowledge-base, wensa, 前端, web, 老文, 博客, 知识库, 面试宝典' }],
    ["link", { rel: "icon", href: "/logo.svg", type: "image/svg+xml" }]
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/logo.svg",
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "返回顶部",
    // nav,
    // sidebar,
    search,
    socialLinks,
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
    externalLinkIcon: true,
    langMenuLabel: "切换语言",
    darkModeSwitchLabel: "主题",
    lightModeSwitchTitle: "切换到浅色模式",
    darkModeSwitchTitle: "切换到深色模式",
    docFooter: {
      prev: "上一页",
      next: "下一页",
    },
    outline: {
      level: "deep", // 右侧大纲标题层级
      label: "目录大纲", // 右侧大纲标题文本配置
    },
  },
  markdown: {
    lineNumbers: true,
  },
  vite: {
    plugins: getVitePlugins,
    build: {
      chunkSizeWarningLimit: 1000 // 将警告阈值调整为1 MB
    }
  },
});
