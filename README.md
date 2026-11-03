# the-linux-command

最全的 Linux 命令大全 —— 以 [jaywcjlove/linux-command](https://github.com/jaywcjlove/linux-command) 为基础，融合 8 个权威来源扩展而成。

## 来源

| 来源 | 说明 |
|---|---|
| 上游基础 | jaywcjlove/linux-command（621 个中文命令文档） |
| 新增扩展 | 239 个补充命令文档（来自 RockyLinux Admin Guide、freeCodeCamp Handbook、101-linux-commands、ss64.com/bash、Nikoo Cheat-Sheet、GeeksforGeeks、labex、Iowa State Guide 的命令清单 + VPS/云原生高频命令） |
| 合计 | 862 个命令文档 |

## 目录结构

```
the-linux-command/
├── commands/            # 命令文档（每个命令一个 .md，便于维护与翻译）
├── collection/          # 搜罗过程的原始清单与对比数据
│   ├── existing-commands.txt         # 上游 621 个命令
│   ├── new-commands.txt              # 待补充的 240 个新命令（纯列表）
│   ├── new-commands-with-source.md   # 新命令 + 来源标注
│   └── src-*.md                      # 8 个来源的原始抓取清单
├── docs/                # 项目文档（上游 README 等）
└── site/                # 原型网站（frontend skill 产出）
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

## 使用

```bash
# 生成站点
cd site && npm install && npm run dev
```
