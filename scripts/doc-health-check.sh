#!/bin/bash

# AgentOS Documentation Health Check
# 综合检查文档完整性、链接有效性、同步状态

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   AgentOS Documentation Health Check                  ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════╝${NC}"
echo ""

# 配置
DOCS_DIR="docs"
CONFIG_FILE="docs/.vitepress/config.mts"
ERRORS=0
WARNINGS=0

# 函数：运行检查并统计结果
run_check() {
    local name="$1"
    local script="$2"
    local required="$3"
    
    echo -e "${BLUE}▶ $name${NC}"
    echo ""
    
    if bash "$script"; then
        echo -e "${GREEN}  ✓ 通过${NC}"
    else
        if [ "$required" = "true" ]; then
            echo -e "${RED}  ✗ 失败（必需检查）${NC}"
            ERRORS=$((ERRORS + 1))
        else
            echo -e "${YELLOW}  ⚠ 警告（可选检查）${NC}"
            WARNINGS=$((WARNINGS + 1))
        fi
    fi
    echo ""
}

# 1. 链接完整性检查
run_check "链接完整性检查" "scripts/check-links.sh" "true"

# 2. VitePress 构建检查
echo -e "${BLUE}▶ VitePress 构建检查${NC}"
echo ""
if bun run docs:build > /dev/null 2>&1; then
    echo -e "${GREEN}  ✓ 构建成功${NC}"
else
    echo -e "${RED}  ✗ 构建失败${NC}"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# 3. 文档结构检查
echo -e "${BLUE}▶ 文档结构检查${NC}"
echo ""

# 检查必需文件
REQUIRED_FILES=(
    "docs/index.md"
    "docs/guide/index.md"
    "docs/governance-spec/README.md"
    "docs/engineering-standards/01-工程宪法.md"
    "docs/instantiation-protocol/README.md"
    "docs/project-design/core/01-定位与系统边界.md"
)

for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}  ✓ $file${NC}"
    else
        echo -e "${RED}  ✗ 缺少: $file${NC}"
        ERRORS=$((ERRORS + 1))
    fi
done
echo ""

# 4. llms.txt 同步检查
echo -e "${BLUE}▶ llms.txt 同步检查${NC}"
echo ""

if [ -f "llms.txt" ]; then
    # 检查 llms.txt 中提到的文件是否存在
    LLMS_LINKS=$(rg -o '\[([^\]]+)\]\(([^)]+)\)' llms.txt | rg -o '\]\(([^)]+)\)' | sed 's/\](\(.*\))/\1/' || true)
    
    LLMS_BROKEN=0
    for link in $LLMS_LINKS; do
        if [[ $link != http* ]] && [ ! -f "$link" ]; then
            echo -e "${YELLOW}  ⚠ llms.txt 中的断开链接: $link${NC}"
            LLMS_BROKEN=$((LLMS_BROKEN + 1))
        fi
    done
    
    if [ $LLMS_BROKEN -eq 0 ]; then
        echo -e "${GREEN}  ✓ llms.txt 链接有效${NC}"
    else
        echo -e "${YELLOW}  ⚠ llms.txt 有 $LLMS_BROKEN 个断开链接${NC}"
        WARNINGS=$((WARNINGS + 1))
    fi
else
    echo -e "${YELLOW}  ⚠ llms.txt 不存在${NC}"
    WARNINGS=$((WARNINGS + 1))
fi
echo ""

# 5. 文档内容质量检查
echo -e "${BLUE}▶ 文档内容质量检查${NC}"
echo ""

# 检查是否有空文件
EMPTY_FILES=$(rg --files "$DOCS_DIR" | rg "\.md$" | while read f; do
    if [ ! -s "$f" ]; then
        echo "$f"
    fi
done || true)

if [ -n "$EMPTY_FILES" ]; then
    echo -e "${YELLOW}  ⚠ 发现空文件:${NC}"
    echo "$EMPTY_FILES" | while read f; do
        echo -e "    - $f"
    done
    WARNINGS=$((WARNINGS + 1))
else
    echo -e "${GREEN}  ✓ 无空文件${NC}"
fi

# 检查是否有 TODO/FIXME 标记
TODO_COUNT=$(rg -c "TODO|FIXME" "$DOCS_DIR" 2>/dev/null | wc -l || echo 0)
if [ $TODO_COUNT -gt 0 ]; then
    echo -e "${YELLOW}  ⚠ 发现 $TODO_COUNT 个 TODO/FIXME 标记${NC}"
    WARNINGS=$((WARNINGS + 1))
else
    echo -e "${GREEN}  ✓ 无 TODO/FIXME 标记${NC}"
fi
echo ""

# 6. 版本一致性检查
echo -e "${BLUE}▶ 版本一致性检查${NC}"
echo ""

# 检查 package.json 版本
if [ -f "package.json" ]; then
    ROOT_VERSION=$(rg -o '"version": "([^"]+)"' package.json | sed 's/"version": "//;s/"//' || echo "unknown")
    echo -e "  根 package.json: ${GREEN}$ROOT_VERSION${NC}"
fi

if [ -f "docs/package.json" ]; then
    DOCS_VERSION=$(rg -o '"version": "([^"]+)"' docs/package.json | sed 's/"version": "//;s/"//' || echo "unknown")
    echo -e "  docs/package.json: ${GREEN}$DOCS_VERSION${NC}"
fi

# 检查 sidebar 中的版本号
SIDEBAR_VERSION=$(rg -o "text: 'v[0-9.]+'" "$CONFIG_FILE" | sed "s/text: '//;s/'//" || echo "unknown")
echo -e "  Sidebar 版本: ${GREEN}$SIDEBAR_VERSION${NC}"
echo ""

# 最终结果
echo -e "${BLUE}╔════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   检查结果汇总                                        ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════╝${NC}"
echo ""

if [ $ERRORS -eq 0 ] && [ $WARNINGS -eq 0 ]; then
    echo -e "${GREEN}✓ 所有检查通过！文档状态健康。${NC}"
    exit 0
elif [ $ERRORS -eq 0 ]; then
    echo -e "${YELLOW}⚠ 检查通过，但有 $WARNINGS 个警告${NC}"
    echo -e "${YELLOW}  建议处理警告以提高文档质量${NC}"
    exit 0
else
    echo -e "${RED}✗ 检查失败！${NC}"
    echo -e "${RED}  错误: $ERRORS${NC}"
    echo -e "${YELLOW}  警告: $WARNINGS${NC}"
    echo ""
    echo -e "${YELLOW}请修复错误后重新运行检查${NC}"
    exit 1
fi
