# the-linux-command

最全的 Linux 命令中文速查手册 —— 以 [jaywcjlove/linux-command](https://github.com/jaywcjlove/linux-command) 为基础，融合 8 个权威来源扩展而成。

- 880 个命令文档，全部中文
- 12 个分类，支持模糊搜索（Fuse.js）
- Astro 静态站：每个命令一个真实 HTML 页面，可直接被搜索引擎收录

## 来源

| 来源 | 说明 |
|---|---|
| 上游基础 | jaywcjlove/linux-command（621 个中文命令文档） |
| 新增扩展 | 259 个文档：239 条来自 RockyLinux Admin Guide、freeCodeCamp Handbook、101-linux-commands、ss64.com/bash、Nikoo Cheat-Sheet、GeeksforGeeks、labex、Iowa State Guide 的命令清单，另有 17 个云原生工具（kind、helm、terraform、argocd 等）以及 netplan、resolvectl、wg、docker-compose、everything 等补充 |
| 合计 | 880 个命令文档 |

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
│   ├── deploy-edgeone-makers.md      # 部署到 EdgeOne Makers
│   └── README-upstream.md            # 上游 README
└── site/                # Astro 站点
    ├── scripts/build-data.mjs        # 解析 commands/*.md 生成数据
    ├── src/pages/                    # 首页、/c/[name] 详情页、404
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
cd site
npm ci
npm run dev        # http://localhost:4321
```

构建与预览：

```bash
npm run build      # 输出到 site/dist，约 882 个页面
npm run preview
```

## 部署

站点是纯静态产物，已针对 EdgeOne Makers 配好 `site/edgeone.json`。完整步骤（Git 导入、CLI、CI、自定义域名、故障排查）见 [docs/deploy-edgeone-makers.md](docs/deploy-edgeone-makers.md)。

## 许可

命令文档内容版权归各原作者所有，仅供学习使用。
