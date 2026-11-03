# Linux 命令速查原型

`the-linux-command` 的纯前端原型：621 条 Linux 命令的中文搜索、分类浏览与 Markdown 详情页。无后端，构建时从仓库根目录的 `commands/*.md` 生成索引和文档数据。

## 技术栈

- Vite 8 + React 19 + TypeScript 5
- React Router 7
- Tailwind CSS 4（`@tailwindcss/vite`）
- Fuse.js 7（模糊搜索）
- react-markdown 10 + remark-gfm
- lucide-react 图标

## 本地启动

```bash
cd site
npm install
npm run dev
```

`dev` / `prebuild` 会自动执行 `node scripts/build-data.mjs`，无需手动准备数据。

生产构建与预览：

```bash
npm run build
npm run preview
```

单独刷新数据：

```bash
node scripts/build-data.mjs
```

## 数据生成

`scripts/build-data.mjs` 读取 `../../commands/*.md`：

- 以文件名作为命令名（避免个别文档标题行笔误），跳过 `===` 前的内容。
- 取 `===` 后第一行非空文本作为一句话描述，并清理行内 Markdown 标记。
- 按固定命令集合 + 命名/描述规则推断 10 个分类，无法归类的进入「其他」。
- 生成 `src/data/commands.json`（`{ name, description, category }[]`）。
- 生成 `public/command-content.json`（`{ [name]: 原始 Markdown }`），仅在进入详情页时加载，并在会话内缓存。
- 命令数少于 600 时构建失败。

当前生成 **621** 条命令；分布：文件管理 64 · 文本处理 62 · 网络 123 · 系统管理 179 · 压缩备份 34 · 用户权限 53 · 软件包 28 · 编辑器 8 · Shell内建 53 · 其他 17。

## 页面与交互

- `/`：自动聚焦搜索框、200ms debounce、Fuse.js 模糊搜索、`↑↓` 选择、`Enter` 打开、`Esc` 清空、命中高亮；热门命令与 10 分类浏览，支持 `/?category=网络` 深链。
- `/c/:name`：命令名、一句话描述、完整 Markdown、面包屑、复制命令名、同分类相关命令；加载 / 错误 / 不存在均有对应状态。
- 深浅色主题：首次跟随 `prefers-color-scheme`，用户切换后写入 `localStorage["tlc-theme"]`。
- 动画时长 150ms，`prefers-reduced-motion` 下关闭动画与平滑滚动。

## 已知说明

- 热门名单共 17 条；其中 `vim` 在仓库中暂无独立文档，卡片会明确标注并指向 `vi` 的文档。
- 「其他」中的 `git`、`gcc`、`perl` 等属于开发工具，不在需求给定的 10 个分类内。
- 单页应用部署到静态托管时，需要把 `/c/*` 回退到 `index.html`（例如 Nginx `try_files $uri /index.html`）。
