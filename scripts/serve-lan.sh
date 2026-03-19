#!/bin/bash

# AgentOS LAN Server
# 在局域网内提供 VitePress 文档服务

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== AgentOS LAN Server ===${NC}"
echo ""

# 获取本机 IP
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    IP=$(ipconfig getifaddr en0 || ipconfig getifaddr en1 || echo "localhost")
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    IP=$(hostname -I | awk '{print $1}' || echo "localhost")
elif [[ "$OSTYPE" == "msys"* || "$OSTYPE" == "cygwin"* ]]; then
    # Windows
    IP=$(ipconfig | grep -A 1 "Wireless\|Ethernet" | grep "IPv4" | awk '{print $NF}' || echo "localhost")
else
    IP="localhost"
fi

PORT=4173

echo -e "${GREEN}Starting VitePress development server...${NC}"
echo ""
echo -e "${YELLOW}Local access:${NC}"
echo -e "  http://localhost:${PORT}"
echo ""
echo -e "${YELLOW}LAN access:${NC}"
echo -e "  http://${IP}:${PORT}"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop the server${NC}"
echo ""

# 检查是否已构建
if [ ! -d "docs/.vitepress/dist" ]; then
    echo -e "${YELLOW}Building documentation...${NC}"
    bun run docs:build
fi

# 启动开发服务器
bun run docs:dev -- --host 0.0.0.0 --port ${PORT}
