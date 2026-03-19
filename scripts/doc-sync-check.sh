#!/bin/bash

# Documentation Sync Checker
# 根据治理规范 01-文档同步闭环.md 检查文档同步状态

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}=== Documentation Sync Checker ===${NC}"
echo ""

# 获取变更文件
CHANGED_FILES=$(git diff --name-only HEAD~1 2>/dev/null || git diff --name-only HEAD)

# 初始化检查结果
SYNC_REQUIRED=false
ISSUES=()

# 检查行为/API 变化
if echo "$CHANGED_FILES" | grep -q "governance-spec\|engineering-standards\|instantiation-protocol\|project-design"; then
    echo -e "${YELLOW}⚠ 检测到规范/标准变更${NC}"
    SYNC_REQUIRED=true
    
    # 检查是否需要更新 CHANGELOG.md
    if ! echo "$CHANGED_FILES" | grep -q "CHANGELOG.md"; then
        ISSUES+=("需要更新 CHANGELOG.md")
    fi
    
    # 检查是否需要更新 llms.txt
    if ! echo "$CHANGED_FILES" | grep -q "llms.txt"; then
        ISSUES+=("需要检查是否需要更新 llms.txt")
    fi
fi

# 检查架构边界变化
if echo "$CHANGED_FILES" | grep -q "ARCHITECTURE.md\|project-design/architecture"; then
    echo -e "${YELLOW}⚠ 检测到架构变更${NC}"
    SYNC_REQUIRED=true
    
    # 检查是否需要创建 ADR
    if ! echo "$CHANGED_FILES" | grep -q "adr/"; then
        ISSUES+=("需要创建 ADR 记录架构决策")
    fi
    
    # 检查是否需要更新 STATE.md
    if ! echo "$CHANGED_FILES" | grep -q "STATE.md"; then
        ISSUES+=("需要更新 STATE.md")
    fi
fi

# 检查开发/发布流程变化
if echo "$CHANGED_FILES" | grep -q "CONTRIBUTING.md\|docs/agents/release-policy\|engineering-standards"; then
    echo -e "${YELLOW}⚠ 检测到流程变更${NC}"
    SYNC_REQUIRED=true
    
    # 检查是否需要更新 AGENTS.md
    if ! echo "$CHANGED_FILES" | grep -q "AGENTS.md"; then
        ISSUES+=("需要检查是否需要更新 AGENTS.md")
    fi
fi

# 检查文档结构变化
if echo "$CHANGED_FILES" | grep -q "README.md\|docs/"; then
    echo -e "${YELLOW}⚠ 检测到文档结构变更${NC}"
    SYNC_REQUIRED=true
    
    # 检查是否需要更新 llms.txt
    if ! echo "$CHANGED_FILES" | grep -q "llms.txt"; then
        ISSUES+=("需要更新 llms.txt")
    fi
fi

# 检查 agent 工作方式变化
if echo "$CHANGED_FILES" | grep -q "AGENTS.md\|docs/agents/\|governance-spec/roles"; then
    echo -e "${YELLOW}⚠ 检测到 Agent 工作方式变更${NC}"
    SYNC_REQUIRED=true
fi

# 输出结果
echo ""
if [ ${#ISSUES[@]} -eq 0 ]; then
    echo -e "${GREEN}✓ 文档同步检查通过${NC}"
    exit 0
else
    echo -e "${RED}✗ 文档同步检查失败${NC}"
    echo ""
    echo -e "${YELLOW}需要处理的问题：${NC}"
    for issue in "${ISSUES[@]}"; do
        echo "  - $issue"
    done
    echo ""
    echo -e "${YELLOW}请根据文档同步闭环规范处理上述问题后重新提交。${NC}"
    echo ""
    echo "参考文档：governance-spec/rules/01-文档同步闭环.md"
    exit 1
fi
