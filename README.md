## 基于 vitepress 1.4.1 搭建的知识库项目

### 👀 成品预览
[老文知识库](https://wensa-946.github.io/)
如果进不去就多刷几次，因为挂载在 github pages 上

### 🌈 使用
- 拉取
```shell
git clone https://gitee.com/wensa946/knowledge-base.git
```
- 安装依赖
```shell
pnpm install
```
- 启动
```shell
pnpm run dev
```
- 打包
```shell
pnpm run build
```

### 🚩 项目亮点
- 使用 vitepress 增强 markdown 语法，文档更加清晰明了
- nav 与 sidebar 配置自动生成，降低冗余
- 打包使用 gzip brotli 压缩算法对 dist 目录 进行压缩，降低带宽与渲染
- 使用 github workflow 自动化打包部署，使开发者更专注于开发