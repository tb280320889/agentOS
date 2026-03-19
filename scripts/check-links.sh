#!/bin/bash

# VitePress Link Integrity Checker
# 自动检查 sidebar 配置与实际文件的映射关系

set -e

# Avoid splitting file paths/links on spaces.
IFS=$'\n\t'

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== VitePress Link Integrity Checker ===${NC}"
echo ""

# 配置文件路径
CONFIG_FILE="docs/.vitepress/config.mts"
DOCS_DIR="docs"

# 检查配置文件是否存在
if [ ! -f "$CONFIG_FILE" ]; then
    echo -e "${RED}✗ Config file not found: $CONFIG_FILE${NC}"
    exit 1
fi

# 初始化统计
TOTAL_LINKS=0
BROKEN_LINKS=0
ORPHANED_FILES=0
ISSUES=()

echo -e "${YELLOW}1. 检查 sidebar 配置中的链接...${NC}"

# 从配置文件中提取所有链接
# 匹配 pattern: link: '/path/to/page'
LINKS=$(rg -o "link: '([^']+)'" "$CONFIG_FILE" | sed "s/link: '//;s/'//" || true)

for link in $LINKS; do
    # 跳过外部链接
    if [[ $link == http* ]]; then
        continue
    fi
    
    # 移除开头的 /
    relative_path="${link#/}"
    
    # 尝试不同的文件扩展名
    found=false
    for ext in ".md" "/index.md"; do
        file_path="$DOCS_DIR/$relative_path$ext"
        if [ -f "$file_path" ]; then
            found=true
            break
        fi
    done
    
    if [ "$found" = false ]; then
        BROKEN_LINKS=$((BROKEN_LINKS + 1))
        ISSUES+=("Broken link: $link")
        echo -e "${RED}  ✗ $link${NC}"
    else
        TOTAL_LINKS=$((TOTAL_LINKS + 1))
    fi
done

echo -e "${GREEN}  ✓ 找到 $TOTAL_LINKS 个有效链接${NC}"
if [ $BROKEN_LINKS -gt 0 ]; then
    echo -e "${RED}  ✗ 发现 $BROKEN_LINKS 个断开的链接${NC}"
fi

echo ""
echo -e "${YELLOW}2. 检查孤立文档（存在但未在 sidebar 中引用）...${NC}"

# 获取所有 markdown 文件
ALL_MD_FILES=$(rg --files "$DOCS_DIR" | sed 's|\\\\|/|g' | rg "\.md$" | sed "s|$DOCS_DIR/||;s|/index\.md$||;s|\.md$||" || true)

# 提取配置中的所有链接（去重）
CONFIG_LINKS=$(rg -o "link: '([^']+)'" "$CONFIG_FILE" | sed "s/link: '//;s/'//" | sort -u || true)

for md_file in $ALL_MD_FILES; do
    # 跳过特殊文件
    if [[ $md_file == *".vitepress"* ]] || [[ $md_file == "index" ]]; then
        continue
    fi
    
    # 检查文件是否在配置中有引用
    if ! echo "$CONFIG_LINKS" | rg -q "^/$md_file$" && ! echo "$CONFIG_LINKS" | rg -q "^/${md_file}/"; then
        ORPHANED_FILES=$((ORPHANED_FILES + 1))
        echo -e "${YELLOW}  ⚠ /$md_file${NC}"
    fi
done

echo -e "${GREEN}  ✓ 检查完成${NC}"
if [ $ORPHANED_FILES -gt 0 ]; then
    echo -e "${YELLOW}  ⚠ 发现 $ORPHANED_FILES 个孤立文件${NC}"
fi

echo ""
echo -e "${YELLOW}3. 检查 markdown 内部链接...${NC}"

INTERNAL_BROKEN=0

# 检查所有 markdown 文件中的内部链接
for md_file in $(rg --files "$DOCS_DIR" | sed 's|\\\\|/|g' | rg "\.md$"); do
    # 提取 markdown 链接 [text](link)
    LINKS_IN_FILE=$(rg -o '\[([^\]]+)\]\(([^)]+)\)' "$md_file" | rg -o '\]\(([^)]+)\)' | sed 's/\](\(.*\))/\1/' || true)
    
    for link in $LINKS_IN_FILE; do
        # 跳过外部链接和锚点
        if [[ $link == http* ]] || [[ $link == "#"* ]] || [[ $link == "mailto:"* ]]; then
            continue
        fi
        
        # 移除锚点
        link_without_anchor="${link%%#*}"
        
        # 如果是相对路径，转换为文档根目录下的路径
        if [[ $link_without_anchor != /* ]]; then
            dir=$(dirname "$md_file")
            target_base="$dir/$link_without_anchor"
        else
            target_base="$DOCS_DIR${link_without_anchor}"
        fi

        # 统一路径分隔符
        target_base=$(echo "$target_base" | sed 's|\\\\|/|g')
        
        found=false

        # 1) 直接文件路径
        if [ -f "$target_base" ]; then
            found=true
        # 2) 不带扩展名时，尝试 .md / index.md
        elif [[ "$target_base" != *.md ]]; then
            if [ -f "${target_base}.md" ] || [ -f "${target_base}/index.md" ]; then
                found=true
            fi
        fi

        if [ "$found" = false ]; then
            INTERNAL_BROKEN=$((INTERNAL_BROKEN + 1))
            ISSUES+=("Broken internal link in $md_file: $link")
        fi
    done
done

echo -e "${GREEN}  ✓ 检查完成${NC}"
if [ $INTERNAL_BROKEN -gt 0 ]; then
    echo -e "${RED}  ✗ 发现 $INTERNAL_BROKEN 个断开的内部链接${NC}"
fi

echo ""
echo -e "${BLUE}=== 检查结果汇总 ===${NC}"
echo ""
echo -e "Sidebar 链接: ${GREEN}$TOTAL_LINKS 有效${NC}, ${RED}$BROKEN_LINKS 断开${NC}"
echo -e "孤立文件: ${YELLOW}$ORPHANED_FILES${NC}"
echo -e "内部链接: ${RED}$INTERNAL_BROKEN 断开${NC}"
echo ""

# 输出结果
if [ ${#ISSUES[@]} -eq 0 ]; then
    echo -e "${GREEN}✓ 所有检查通过！${NC}"
    exit 0
else
    echo -e "${RED}✗ 发现 ${#ISSUES[@]} 个问题：${NC}"
    echo ""
    for issue in "${ISSUES[@]}"; do
        echo -e "  - $issue"
    done
    echo ""
    echo -e "${YELLOW}建议操作：${NC}"
    echo "1. 修复断开的链接"
    echo "2. 将孤立文件添加到 sidebar 或删除"
    echo "3. 更新 markdown 中的内部链接"
    echo ""
    exit 1
fi
