import DefaultTheme from "vitepress/theme";
import './style/index.css';

import { inBrowser } from "vitepress";
import busuanzi from "busuanzi.pure.js";

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router }) {
    app.component("Confetti", () => import("./components/Confetti.vue")); // 注册全局组件
    app.component("DataPanel", () => import("./components/DataPanel/index.vue")); // 注册全局组件
    if (inBrowser) {
      router.onAfterRouteChanged = () => {
        busuanzi.fetch();
      };
    }
  },
};
// export default DefaultTheme