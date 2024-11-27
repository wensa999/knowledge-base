import DefaultTheme from "vitepress/theme";
import './style/index.css';

import { inBrowser } from "vitepress";
import busuanzi from "busuanzi.pure.js";
import DataPanel from "./components/DataPanel/index.vue";
import Confetti from "./components/Confetti.vue";

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router }) {
    app.component("Confetti", DataPanel); // 注册全局组件
    app.component("DataPanel", Confetti); // 注册全局组件
    if (inBrowser) {
      router.onAfterRouteChanged = () => {
        busuanzi.fetch();
      };
    }
  },
};
// export default DefaultTheme