# AgentOS 使用指南

## 项目概述

AgentOS 是一个三层分离的 agent-first 项目治理体系，支持多种消费者角色访问文档集。

## 消费者角色

### 1. 人类用户
**场景**：学习和了解项目输出的全量文档集

**访问方式**：
```bash
# 启动 VitePress 站点
npm run dev

# 访问
http://localhost:4173
```

**特点**：
- 友好的 Web 界面
- 支持搜索、导航
- 响应式设计

### 2. Web Agent
**场景**：通过 web 访问获取文档内容

**访问方式**：
```bash
# 启动 API 服务器
npm run api:start

# 获取 llms.txt
curl http://localhost:4174/api/llms.txt

# 获取单个文档
curl http://localhost:4174/api/doc/guide-index

# 搜索文档
curl http://localhost:4174/api/search?q=architecture
```

**特点**：
- RESTful API
- 返回 JSON 格式
- 支持按 docId、路径、关键词查询

### 3. MCP Agent
**场景**：通过 MCP 协议直接访问文档集，生成当地项目的 PSP

**访问方式**：
```bash
# 启动 MCP 服务器
npm run mcp:start

# 配置 MCP 客户端
# 将以下配置添加到你的 MCP 配置文件：
{
  "mcpServers": {
    "agentos-docs": {
      "command": "node",
      "args": ["mcp-server/index.js"],
      "env": {}
    }
  }
}
```

**MCP 工具**：
- `get_doc_list` - 获取文档列表
- `get_doc` - 获取指定文档内容
- `get_doc_by_path` - 根据路径获取文档
- `get_dependencies` - 获取文档依赖关系
- `search_docs` - 搜索文档

**工作流程**：
1. MCP Agent 通过 MCP 工具获取文档集
2. 结合用户的产品需求描述
3. 根据文档集中的规范（instantiation-protocol）
4. 生成当地项目的 PSP（Project Starter Pack）
5. 当地 Agent 只通过 PSP 进行后续开发

### 4. 维护 Agent
**场景**：维护和更新文档集

**访问方式**：
```bash
# 查看文档索引（无 frontmatter，节省 token）
bun docs index

# 预览文档内容
bun docs preview <docId>

# 查看依赖图
bun docs graph

# 分析变更影响
bun docs impact <docId>
```

**编辑命令**：
```bash
# 创建新文档
bun docs new <docId> <title> <module>

# 移动文档（自动更新所有引用）
bun docs move <docId> <newPath>

# 废弃文档
bun docs deprecate <docId> [replacement]
```

**验证命令**：
```bash
# 验证文档一致性
bun docs validate

# 完整构建
bun docs build

# 运行所有检查
bun docs check
```

## 文档结构

```
docs/
├── guide/                        # 指南
├── governance-spec/              # 治理规范
├── engineering-standards/        # 工程标准
├── instantiation-protocol/       # PSP 实例化协议
└── project-design/               # 项目设计
```

## 核心概念

### docId
每个文档的唯一标识符，格式：`module-name`，例如：
- `guide-index` - 指南概述
- `governance-core-asset-spec` - 核心资产规范
- `engineering-constitution` - 工程宪法

### frontmatter
每个文档的元数据，包含：
- `docId` - 唯一标识符
- `title` - 标题
- `module` - 所属模块
- `canonicalPath` - 规范路径
- `status` - 状态（active, deprecated, draft）
- `dependsOn` - 依赖的其他文档

### manifest
所有文档的元数据注册表，位于 `scripts/docs-compiler/manifest.ts`，是唯一真相源。

## 工作流程

### 人类用户
1. 访问 VitePress 站点
2. 浏览文档
3. 学习和了解项目

### Web Agent
1. 调用 HTTP API
2. 获取 llms.txt 或单个文档
3. 解析内容
4. 提供服务

### MCP Agent
1. 通过 MCP 工具获取文档集
2. 结合用户需求
3. 生成 PSP
4. 交付给当地 Agent

### 维护 Agent
1. 读取 AGENTS.md 和 BOOT-PROMPT.md
2. 使用命令行工具
3. 维护文档集
4. 验证和构建

## 常见问题

### Q: 如何查看文档索引？
A: 使用 `bun docs index` 命令，它会生成无 frontmatter 的索引，节省 token。

### Q: 如何创建新文档？
A: 使用 `bun docs new <docId> <title> <module>` 命令。

### Q: 如何验证文档一致性？
A: 使用 `bun docs validate` 命令。

### Q: 如何启动 API 服务器？
A: 使用 `npm run api:start` 命令。

### Q: 如何配置 MCP 客户端？
A: 将 `mcp-server/mcp-config.example.json` 添加到你的 MCP 配置文件。

## 更多信息

- [架构检查文档](ARCHITECTURE-CHECK.md)
- [文档自动化指南](docs/guide/doc-automation.md)
- [贡献指南](CONTRIBUTING.md)
