# 部署到 EdgeOne Makers

站点是 Astro 静态站（`site/`），构建产物为纯静态 HTML，无需 Node 运行时，也不需要 SPA fallback。部署到 EdgeOne Makers（原 EdgeOne Pages）有两种方式，推荐 Git 集成。

## 0. 前置信息

| 项目 | 值 |
|---|---|
| 代码仓库 | https://github.com/cangwuorg/the-linux-command（public，分支 `master`） |
| 站点目录 | `site/` |
| 构建命令 | `npm run build`（Astro `astro build`，会自动先跑 `scripts/build-data.mjs`） |
| 输出目录 | `site/dist` |
| Node 版本 | `22.11.0`（Astro 5 要求 `^18.20.8 \|\| ^20.3.0 \|\| >=22.0.0`） |
| 构建规模 | 882 个静态页面，产物约 22 MB |

`site/edgeone.json` 已提交，平台会自动读取，因此控制台里的构建配置可被它覆盖：

```json
{
  "name": "the-linux-command",
  "installCommand": "npm ci",
  "buildCommand": "npm run build",
  "outputDirectory": "./dist",
  "nodeVersion": "22.11.0",
  "headers": [
    {
      "source": "/_astro/*",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

> `outputDirectory` 相对"根目录"计算。下面控制台步骤中根目录填 `site`，所以是 `./dist`。

## 1. Git 集成（推荐）

1. 打开 [EdgeOne Makers 控制台](https://edgeone.ai/pages/new) 并开通服务，绑定 GitHub，授权访问 `cangwuorg/the-linux-command`。
2. 导入仓库，按下表填写构建配置：

   | 配置项 | 值 |
   |---|---|
   | 框架预设 | Astro（识别不到时选"其他"） |
   | 根目录 | `site` |
   | 安装命令 | `npm ci` |
   | 构建命令 | `npm run build` |
   | 输出目录 | `dist` |
   | Node 版本 | `22.11.0` |

3. **把生产分支改为 `master`**。平台默认是 `main`，本仓库没有 `main`；不改的话 push 不会触发生产部署。
4. 点击部署。构建日志出现 `882 page(s) built` 即成功，平台会给出 `*.edgeone.app` 域名。
5. 之后每次 push 到 `master` 自动重新部署；在控制台也可手动"重新部署"。

### 自定义域名

控制台 → 项目 → 域名管理 → 添加域名。加速区域选**中国大陆**需要域名已完成 ICP 备案；选**全球（不含中国大陆）**无需备案。按提示到 DNS 服务商添加 CNAME 记录即可。

## 2. CLI 部署

```bash
npm install -g edgeone
edgeone login            # 按提示选 Global，浏览器完成登录
edgeone whoami           # 确认账号

cd site
edgeone makers deploy -n the-linux-command
```

`deploy` 会自动构建并上传。预览环境：

```bash
edgeone makers deploy -n the-linux-command -e preview
```

如果已经手动构建过，也可以直接上传产物（纯静态站不需要 edgeone.json 里的构建字段）：

```bash
cd site
npm run build
edgeone makers deploy ./dist -n the-linux-command
```

### CI 自动部署（可选）

如果不想用 Git 集成，可在 GitHub Actions 里用 API Token 部署。Token 在控制台的 API Token 页面生成，存为仓库 Secret `EDGEONE_API_TOKEN`：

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

## 3. 本地验证构建

```bash
cd site
npm ci
npm run build
npm run preview        # http://localhost:4321
```

检查三个地址：`/`、一个详情页（如 `/c/ssh`）、一个不存在的命令（应返回 404 页面）。

## 4. 版本约束（重要）

Astro 的版本直接受构建环境 Node 版本限制：

| Astro 版本 | Node 要求 | EdgeOne（22.11.0）可用 |
|---|---|---|
| 5.x | `^18.20.8 \|\| ^20.3.0 \|\| >=22.0.0` | ✅ |
| 6.x | `>=22.12.0` | ❌ |
| 7.x | `>=22.23.4` | ❌ |

因此锁定 `astro@5`。升级 Astro 前先确认平台 Node 版本已提高，否则构建会报 `engine "node" is incompatible`。

## 5. 常见问题

| 现象 | 原因 / 处理 |
|---|---|
| `Output directory dist does not exist` | 根目录没填 `site`，构建在仓库根目录执行了 |
| `engine "node" is incompatible` | 升级了 Astro 6/7，回退到 Astro 5 或提高 Node 版本 |
| push 后不自动部署 | 生产分支仍是 `main`，改成 `master` |
| `/c/ssh` 返回 404 | 确认没有把 Astro 的 `build.format` 改成 `file`；默认的目录格式会生成 `c/ssh/index.html` |
| `npm ci` 报错 | 确认 `site/package-lock.json` 已提交；临时可改用 `npm install` |
| 首页样式错乱 | 检查是否漏构建 `scripts/build-data.mjs`（`npm run build` 的 `prebuild` 会自动执行） |
| 自定义域名无法访问 | 中国大陆加速区域必须完成 ICP 备案 |
