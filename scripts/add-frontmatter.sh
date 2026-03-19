#!/bin/bash

# Script to add frontmatter to all markdown files
# 根据 manifest 自动为所有文档添加 frontmatter

set -e

DOCS_DIR="docs"
MANIFEST="scripts/docs-compiler/manifest.ts"

echo "🔧 Adding frontmatter to documents..."
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# 计数器
TOTAL=0
UPDATED=0
SKIPPED=0

# 读取 manifest 并为每个文档添加 frontmatter
# 这里我们使用一个简化的方法：直接遍历已知的文档

add_frontmatter() {
    local file="$1"
    local docId="$2"
    local title="$3"
    local module="$4"
    local canonicalPath="$5"
    local description="${6:-}"
    local owners="${7:-[docs-maintenance]}"
    local dependsOn="${8:-[]}"
    local order="${9:-}"
    
    # 检查文件是否已有 frontmatter
    if head -n 1 "$file" | grep -q "^---$"; then
        echo -e "${YELLOW}⚠ Skipping (already has frontmatter): $file${NC}"
        SKIPPED=$((SKIPPED + 1))
        return
    fi
    
    # 读取原内容
    local content=$(cat "$file")
    
    # 构建 frontmatter
    local frontmatter="---
docId: $docId
title: \"$title\"
module: $module
canonicalPath: $canonicalPath
status: active
owners: $owners
dependsOn: $dependsOn"
    
    if [ -n "$description" ]; then
        frontmatter="$frontmatter
description: \"$description\""
    fi
    
    if [ -n "$order" ]; then
        frontmatter="$frontmatter
order: $order"
    fi
    
    frontmatter="$frontmatter
---

"
    
    # 写入新内容
    echo "$frontmatter$content" > "$file"
    
    echo -e "${GREEN}✓ Added frontmatter: $file${NC}"
    UPDATED=$((UPDATED + 1))
}

# 遍历 docs 目录下的所有 md 文件
for file in $(rg --files "$DOCS_DIR" | rg "\.md$"); do
    TOTAL=$((TOTAL + 1))
    
    # 跳过 .vitepress 目录
    if echo "$file" | grep -q ".vitepress"; then
        continue
    fi
    
    # 跳过 index.md（VitePress 首页）
    if echo "$file" | grep -q "index.md$"; then
        # 但处理 guide/index.md
        if ! echo "$file" | grep -q "docs/index.md$"; then
            continue
        fi
    fi
    
    # 提取相对路径
    relative_path="${file#$DOCS_DIR/}"
    relative_path="${relative_path%.md}"
    
    # 根据路径推断 docId 和其他信息
    # 这里简化处理，实际应该从 manifest 读取
    docId=$(echo "$relative_path" | sed 's/\//-/g' | sed 's/^-//')
    title=$(basename "$file" .md | sed 's/^[0-9]*-//' | sed 's/-/ /g')
    module=$(echo "$relative_path" | cut -d'/' -f1)
    canonicalPath="/$relative_path"
    
    # 提取 order（如果有数字前缀）
    basename=$(basename "$file" .md)
    if echo "$basename" | grep -q "^[0-9]"; then
        order=$(echo "$basename" | grep -o "^[0-9]*")
    fi
    
    # 添加 frontmatter
    add_frontmatter "$file" "$docId" "$title" "$module" "$canonicalPath" "" "[docs-maintenance]" "[]" "$order"
done

echo ""
echo "📊 Summary:"
echo "  Total files: $TOTAL"
echo "  Updated: $UPDATED"
echo "  Skipped: $SKIPPED"
echo ""

if [ $UPDATED -gt 0 ]; then
    echo -e "${GREEN}✓ Frontmatter added successfully!${NC}"
else
    echo -e "${YELLOW}⚠ No files were updated${NC}"
fi
