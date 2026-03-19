# AGENTS.md — 仓库控制面总入口

> **如果你是 agent，先读 `BOOT-PROMPT.md`（启动提示词），它会告诉你怎么识别意图、读什么、怎么交互。**
> 本文档是结构参考，`BOOT-PROMPT.md` 是你的操作手册。

## 1. 本仓库是什么

这是一个 **AgentOS 文档集**，采用三层分离的 agent-first 项目治理体系：

### 文档结构
```
docs/                          # 文档源（带 frontmatter）
├── guide/                     # 指南
├── governance-spec/           # 治理规范（跨项目可复用）
├── engineering-standards/     # 工程标准（跨项目可复用）
├── instantiation-protocol/    # PSP 实例化协议
└── project-design/            # 项目设计（本项目特有）
```

### 核心文件
- `AGENTS.md` - 本文件，仓库控制面总入口
- `BOOT-PROMPT.md` - Agent 启动提示词
- `README.md` - 项目概述
- `docs-agent-index.md` - Agent 专用文档索引（无 frontmatter，节省 token）
- `llms.txt` - LLM 最短索引
- `llms-full.txt` - LLM 展开版索引

### 自动化工具
- `scripts/docs-compiler/` - 文档编译器
- `scripts/docs-migrate.ts` - 迁移工具
- `scripts/docs` - 统一命令入口

## 2. 必读顺序

### Level 1：所有 agent 必读
1. `BOOT-PROMPT.md` — 启动提示词（意图识别、读取流程、交互规则）
2. `README.md` — 仓库概述与目录结构
3. `docs-agent-index.md` — Agent 专用文档索引（快速了解文档结构）

### Level 2：按意图读取
- 维护文档 → `governance-spec/roles/docs-maintenance.md` → 相关领域文档
- 生成 PSP → `instantiation-protocol/protocol/01-实例化生命周期.md` → 相关协议
- 查询理解 → 只读相关文档
- 规划讨论 → 相关领域文档

### Level 3：按作用域读取
- 项目设计 → `project-design/core/` → `project-design/architecture/`
- 实例化协议 → `instantiation-protocol/core/` → `instantiation-protocol/protocol/`
- 工程标准 → `engineering-standards/`
- 治理详细规则 → `governance-spec/rules/`

## 3. 工作规则

### 修改前检查
- [ ] 已读 `BOOT-PROMPT.md` 并识别了意图
- [ ] 已进入 Level 2 对应角色契约或任务实体
- [ ] 已进入 Level 3 对应领域文档
- [ ] 已确认本次修改的作用域

### 完成前检查
- [ ] 文档变更已完成
- [ ] 运行 `bun docs:validate` 验证一致性
- [ ] 按 `governance-spec/rules/01-文档同步闭环.md` 判断是否需要同步其他文档
- [ ] 是否需要更新 `llms.txt`（运行 `bun docs:llms`）
- [ ] 是否需要创建 ADR

### 修改权限
- **可直接修改**：`docs/` 下的所有文档、`llms.txt`（通过命令生成）
- **仅起草需审批**：`AGENTS.md`（本文件）、`README.md` 的结构变更
- **禁止修改**：安全策略、权限边界、发布签名流程

## 4. Agent 角色

| 角色 | 契约文件 | 核心职责 |
|------|---------|---------|
| docs-maintenance | `governance-spec/roles/docs-maintenance.md` | 设计文档维护 |
| development | `governance-spec/roles/development.md` | 代码交付 |
| test-qa | `governance-spec/roles/test-qa.md` | 质量保障 |
| release | `governance-spec/roles/release.md` | 发布管理 |

## 5. 文档操作规范

### 重要原则
- **不要直接编辑带 frontmatter 的文档**，会浪费 token
- **所有操作都通过命令实现**，保持一致性
- **查看时用索引，编辑时才进入具体文件**

### 查看命令（日常使用）
```bash
# 查看文档索引（无 frontmatter，节省 token）
bun docs index
# 或
bun docs i

# 预览文档内容（无 frontmatter）
bun docs preview <docId>
# 或
bun docs p <docId>

# 查看依赖图
bun docs graph
# 或
bun docs g

# 分析变更影响
bun docs impact <docId>
# 或
bun docs im <docId>
```

### 编辑命令（需要修改时）
```bash
# 创建新文档
bun docs new <docId> <title> <module>
# 或
bun docs n <docId> <title> <module>

# 移动文档（自动更新所有引用）
bun docs move <docId> <newPath>
# 或
bun docs m <docId> <newPath>

# 废弃文档
bun docs deprecate <docId> [replacementDocId]
# 或
bun docs d <docId> [replacementDocId]
```

### 验证命令（提交前）
```bash
# 验证文档一致性
bun docs validate
# 或
bun docs v

# 完整构建
bun docs build
# 或
bun docs b

# 运行所有检查
bun docs check
```

### 统一入口
所有命令都可以通过 `bun docs <command>` 访问：
```bash
bun docs help    # 查看所有命令
bun docs index   # 查看索引
bun docs new ... # 创建文档
```

## 6. 构建和部署

```bash
# 开发
npm run dev              # 启动 VitePress 开发服务器
npm run serve:lan        # 局域网访问

# 构建
npm run build            # 构建静态站点
npm run preview          # 预览构建结果

# 文档管理
bun docs:validate        # 验证文档一致性
bun docs:build-all       # 完整构建（验证 + 生成 sidebar + llms）
```

## 7. 消费者访问

本仓库支持多种消费者角色：

### 人类用户
通过 VitePress 站点浏览文档：
```bash
npm run dev
# 访问 http://localhost:4173
```

### Web Agent
通过 HTTP API 访问：
```bash
npm run api:start
# 访问 http://localhost:4174/api/llms.txt
```

### MCP Agent
通过 MCP 协议访问：
```bash
npm run mcp:start
# 配置 mcp-server/mcp-config.example.json
```

详见 `README.md` 和 `USAGE-GUIDE.md`。
