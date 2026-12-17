# CHEN FUBIN 个人主页（纯静态部署版）

零服务器、零数据库依赖的 Next.js 静态导出版本，可直接推送到 GitHub 并通过 **腾讯云 EdgeOne Pages** / **Cloudflare Pages** 一键部署。

## 1. 本地预览（Windows / macOS）

```bash
npm install
npm run dev
```

打开浏览器访问 `http://localhost:3000`。

## 2. 如何维护硕士项目（仅改 1 个文件）

1. 将真实界面截图放进 `public/projects/` 文件夹（支持 `.png` / `.jpg` / `.webp` / `.gif`）。
2. 打开 `app/projects-data.ts`，修改 `masterProjects` 数组里对应项目的文字与图片路径：
   - 在 `docMarkdown` 的任意章节中直接写 `![图注说明](/projects/你的截图.png)`，页面会自动渲染为带图注和点击放大灯箱的图文穿插卡片。
   - 如需展示演示视频，填 `videoUrl`（支持 `/demos/xxx.mp4`、腾讯云 COS / 阿里云 OSS 直链或 B 站 BV 号）；不填则自动隐藏视频区。
3. 执行 `git push` 推送到 GitHub，EdgeOne Pages 会自动构建并更新上线。

## 3. 部署到腾讯云 EdgeOne Pages

1. 将本目录推送到你的 GitHub 仓库。
2. 登录 EdgeOne Pages（国内站需备案，国际版 `edgeone.ai` 免备案），选择导入该 GitHub 仓库。
3. 构建配置填写：
   - **构建命令**：`npm run build`
   - **输出目录**：`out`
4. 点击部署即可自动生成可访问站点并配置免费 HTTPS。
