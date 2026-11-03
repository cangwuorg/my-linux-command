# the-linux-command

最全的 Linux 命令中文速查手册 —— 以 [jaywcjlove/linux-command](https://github.com/jaywcjlove/linux-command) 为基础，融合 8 个权威来源扩展而成。

- 895 个命令文档，全部中文
- 12 个分类，中文全文检索：构建期生成正文索引，二元分词 + IDF + 意图词表，英文命令名用 Fuse.js 做拼写容错
- Astro 静态站：每个命令一个真实 HTML 页面，可直接被搜索引擎收录

## 来源

| 来源 | 说明 |
|---|---|
| 上游基础 | jaywcjlove/linux-command（621 个中文命令文档） |
| 新增扩展 | 274 个文档：239 条来自 RockyLinux Admin Guide、freeCodeCamp Handbook、101-linux-commands、ss64.com/bash、Nikoo Cheat-Sheet、GeeksforGeeks、labex、Iowa State Guide 的命令清单；另有 17 个云原生工具（kind、helm、terraform、argocd 等）、netplan、resolvectl、wg、docker-compose、everything、Arch Linux 工具链（yay/paru/makepkg/pacstrap/arch-chroot 等）与国内镜像源替换、Wi-Fi 连接教程 |
| 合计 | 895 个命令文档 |

## 目录结构

```
the-linux-command/
├── commands/            # 命令文档（每个命令一个 .md）
├── collection/          # 搜罗过程的原始清单与对比数据
│   ├── existing-commands.txt         # 上游 621 个命令
│   ├── new-commands.txt              # 补充的 239 个命令清单
│   ├── new-commands-with-source.md   # 新命令 + 来源标注
│   ├── missing-high-demand.md        # 补充进度（已完成）
│   └── src-*.md                      # 8 个来源的原始抓取清单
├── docs/
│   └── README-upstream.md            # 上游 README
└── site/                # Astro 站点
    ├── scripts/build-data.mjs        # 解析 commands/*.md 生成数据
    ├── src/pages/                    # 首页、分类页、/[category]/[name] 详情页、404
    ├── src/components/               # 搜索框、分类浏览、悬浮按钮等
    └── edgeone.json                  # EdgeOne Makers 构建配置
```

## 文档格式

每个命令文档保持上游格式：

```markdown
命令名
===

一句话中文描述

## 补充说明
（详细说明）

### 语法
### 选项
### 参数
### 实例
```

## 本地运行

```bash
cd site   # 需要 Node 22.18+（脚本直接 import .ts）
npm ci
npm run dev        # http://localhost:4321
```

构建与预览：

```bash
npm run build      # 输出到 site/dist，909 个页面
npm run preview
```

## 搜索

搜索完全在浏览器里完成，不依赖后端：

- 构建时 `scripts/build-data.mjs` 把每篇文档的正文抽成纯文本，写入 `public/search-index.json`（约 890 KB，首次搜索时才加载）。
- 查询时中文按二元组切分，标题、描述、正文分别加权，并用 IDF 压低「查看」「文件」这类高频词的权重。
- 另有一张轻量意图词表，把「查看端口」「结束进程」「解压」「用 compose 启动」这类口语映射到 `ss`、`kill`、`tar`、`docker` 等命令。
- 纯英文查询会补一轮 Fuse.js 模糊匹配，所以 `sshh` 也能找到 `ssh`。

改完搜索逻辑后可以跑评测集（134 条新手 / 运维 / Docker 自然语言用例）：

```bash
cd site   # 需要 Node 22.18+（脚本直接 import .ts）
npm run eval:search
```

## 部署

站点是纯静态 Astro 产物，无需 Node 运行时、无需 SPA fallback，已针对 EdgeOne Makers（原 EdgeOne Pages）配好 `site/edgeone.json`（构建命令 `npm run build`、输出 `dist`、Node 22.11.0、`_astro` 静态资源长缓存），平台会自动读取。

### 方式一：Git 集成（推荐）

1. 打开 [EdgeOne Makers 控制台](https://edgeone.ai/pages/new) 开通服务，绑定 GitHub，授权仓库 `cangwuorg/the-linux-command`。
2. 导入仓库，按下表填写构建配置：

   | 配置项 | 值 |
   |---|---|
   | 框架预设 | Astro（识别不到时选「其他」） |
   | 根目录 | `site`（工程在子目录，必须填） |
   | 安装命令 | `npm ci` |
   | 构建命令 | `npm run build` |
   | 输出目录 | `dist` |
   | Node 版本 | `22.11.0` |

3. **把生产分支改为 `master`**：平台默认 `main`，本仓库没有 `main`，不改的话 push 不会触发生产部署。
4. 点击部署，日志出现 `909 page(s) built` 即成功，平台会给出 `*.edgeone.app` 域名。之后每次 push 到 `master` 自动重新部署。

自定义域名：控制台 → 项目 → 域名管理。加速区域选「中国大陆」需域名已完成 ICP 备案；选「全球（不含中国大陆）」免备案。按提示到 DNS 服务商添加 CNAME 记录。

### 方式二：CLI 部署

```bash
npm install -g edgeone
edgeone login            # 选 Global，浏览器完成登录；edgeone whoami 确认账号
cd site   # 需要 Node 22.18+（脚本直接 import .ts）
edgeone makers deploy -n the-linux-command            # 自动构建并上传
edgeone makers deploy -n the-linux-command -e preview  # 预览环境
```

已手动构建过也可以直接上传产物：

```bash
cd site && npm run build
edgeone makers deploy ./dist -n the-linux-command
```

### CI 自动部署（可选）

不想用 Git 集成时，可在 GitHub Actions 用 API Token 部署（Token 于控制台 API Token 页面生成，存为仓库 Secret `EDGEONE_API_TOKEN`）：

```yaml
name: deploy-edgeone
on:
  push:
    branches: [master]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22.11.0
          cache: npm
          cache-dependency-path: site/package-lock.json
      - run: npm ci
        working-directory: site
      - run: npm run build
        working-directory: site
      - run: npx edgeone makers deploy ./dist -n the-linux-command -t "$EDGEONE_API_TOKEN"
        working-directory: site
        env:
          EDGEONE_API_TOKEN: ${{ secrets.EDGEONE_API_TOKEN }}
```

### 本地验证

```bash
cd site && npm ci && npm run build && npm run preview
```

检查三个地址：`/`、一个详情页（如 `/system-admin/ps`）、一个不存在的命令（应返回 404 页面）。

### 版本约束

Astro 版本直接受构建环境 Node 版本限制：

| Astro | Node 要求 | EdgeOne（22.11.0） |
|---|---|---|
| 5.x | `^18.20.8 \|\| ^20.3.0 \|\| >=22.0.0` | ✅ |
| 6.x | `>=22.12.0` | ❌ |
| 7.x | `>=22.23.4` | ❌ |

升级 Astro 前先确认平台 Node 版本已提高，否则构建报 `engine "node" is incompatible`。

### 常见问题

| 现象 | 原因 / 处理 |
|---|---|
| `Output directory dist does not exist` | 根目录没填 `site`，构建在仓库根执行了 |
| `engine "node" is incompatible` | 升级了 Astro 6/7，回退到 5.x 或提高 Node 版本 |
| push 后不自动部署 | 生产分支仍是 `main`，改成 `master` |
| `/system-admin/ps` 返回 404 | 确认没有把 `build.format` 改成 `file`；默认目录格式生成 `system-admin/ps/index.html` |
| `npm ci` 报错 | 确认 `site/package-lock.json` 已提交；临时改用 `npm install` |
| 首页样式错乱 | 检查是否漏构建 `scripts/build-data.mjs`（`npm run build` 的 `prebuild` 自动执行） |
| 自定义域名无法访问 | 中国大陆加速区域必须完成 ICP 备案 |

## 许可

命令文档内容版权归各原作者所有，仅供学习使用。
