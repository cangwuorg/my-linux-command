#!/usr/bin/env bash
# 一次性验证搜索改造与仓库状态，供人工/自动化复核。
# 用法: bash scripts/verify-search.sh   （在仓库根目录执行）
set -u
cd "$(dirname "$0")/.." || exit 1
fail=0
ok() { echo "PASS  $1"; }
bad() { echo "FAIL  $1"; fail=1; }

echo "== 1. 正文索引与检索实现 =="
if [ -s site/public/search-index.json ]; then
  ok "site/public/search-index.json 存在 ($(wc -c < site/public/search-index.json) bytes)"
else
  bad "search-index.json 缺失"
fi
grep -q "const INTENT_HINTS" site/src/lib/search-rank.ts && ok "意图词表 INTENT_HINTS"
grep -q "export function tokenizeQuery" site/src/lib/search-rank.ts && ok "中文分词 tokenizeQuery"
grep -q "export function rankCommands" site/src/lib/search-rank.ts && ok "IDF 排序 rankCommands"
grep -q "englishFuse" site/src/lib/search.ts && ok "Fuse.js 英文容错"

echo "== 2. 评测集 =="
cd site || exit 1
npm run eval:search --silent 2>&1 | sed 's/^/      /'
cd .. || exit 1

echo "== 3. 类型检查与构建产物 =="
if (cd site && npx tsc --noEmit); then ok "tsc --noEmit"; else bad "tsc"; fi
pages=$(find site/dist -name '*.html' | wc -l)
if [ "$pages" -ge 909 ]; then ok "dist HTML 页面数 $pages"; else bad "HTML 页面数 $pages < 909"; fi
if [ -f site/dist/search-index.json ]; then ok "dist/search-index.json 存在"; else bad "dist/search-index.json 缺失"; fi
if [ -f site/dist/system-admin/ps/index.html ]; then ok "详情页产物 system-admin/ps"; else bad "详情页产物缺失"; fi
if [ -f site/dist/404.html ]; then ok "404 页面产物"; else bad "404 页面缺失"; fi

echo "== 4. 仓库状态 =="
if [ -z "$(git status --porcelain)" ]; then ok "工作区干净"; else bad "工作区有未提交改动"; fi
head=$(git rev-parse HEAD)
remote=$(git rev-parse origin/master)
if [ "$head" = "$remote" ]; then ok "HEAD == origin/master ($head)"; else bad "HEAD($head) != origin/master($remote)"; fi
grep -q "## 搜索" README.md && ok "README 含搜索章节"
grep -q "eval:search" README.md && ok "README 含评测命令"

echo
if [ "$fail" -eq 0 ]; then echo "RESULT: ALL PASS"; else echo "RESULT: FAILURES PRESENT"; fi
exit "$fail"
