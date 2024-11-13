import DefaultTheme from "vitepress/theme";
import './style/index.css';

import { inBrowser } from "vitepress";
import busuanzi from "busuanzi.pure.js";
import DataPanel from "./components/DataPanel/index.vue";
import Confetti from "./components/Confetti.vue";
import Barrage from "./components/Barrage.vue";

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router }) {
    app.component("Confetti", Confetti); // 注册全局组件
    app.component("DataPanel", DataPanel); // 注册全局组件
    app.component("Barrage", Barrage);
    if (inBrowser) {
      router.onAfterRouteChanged = () => {
        busuanzi.fetch();
      };
    }
  },
};
// export default DefaultTheme