# 贡献指南

感谢你对 AgentOS 的兴趣！我们欢迎所有形式的贡献。

## 行为准则

本项目采用 [Contributor Covenant](https://www.contributor-covenant.org/) 行为准则。参与本项目即表示你同意遵守该准则。详见 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。

## 如何贡献

### 报告问题

1. 使用 [GitHub Issues](https://github.com/tb280320889/agentOS/issues) 报告问题
2. 使用 Issue 模板提供详细信息
3. 包含复现步骤、预期行为和实际行为

### 提交代码

1. Fork 本仓库
2. 创建特性分支：`git checkout -b feature/amazing-feature`
3. 提交更改：`git commit -m 'feat: add amazing feature'`
4. 推送分支：`git push origin feature/amazing-feature`
5. 创建 Pull Request

### 提交规范

我们使用 [Conventional Commits](https://www.conventionalcommits.org/)：

- `feat:` 新功能
- `fix:` Bug 修复
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `perf:` 性能优化
- `test:` 测试相关
- `build:` 构建系统或外部依赖
- `ci:` CI 配置
- `chore:` 其他更改

Breaking change 必须在提交消息中明确标注。

### Pull Request 要求

每个 PR 必须包含：

- 变更摘要
- 关联 issue / req / adr / policy
- 影响范围
- 风险级别
- 验证方式
- 是否触发 A/B/C 更新
- 是否需要重新索引

### 文档贡献

文档位于 `docs/` 目录，使用 Markdown 格式。

1. 修改相关文档
2. 确保文档符合 [文档同步闭环](./governance-spec/rules/01-文档同步闭环.md) 规范
3. 如果涉及架构变更，更新 `llms.txt`

## 开发流程

### 环境设置

```bash
# 克隆仓库
git clone https://github.com/tb280320889/agentOS.git
cd agentos

# 安装依赖
bun install

# 启动开发服务器
bun dev
```

### 版本管理

我们使用 [Changesets](https://github.com/changesets/changesets) 管理版本：

```bash
# 添加变更记录
bun changeset

# 更新版本
bun version

# 构建并发布
bun release
```

### 质量门禁

- 所有代码必须通过 lint 检查
- 所有代码必须通过类型检查
- 文档变更必须符合同步闭环规范
- Breaking change 必须有 ADR 记录

## 社区

- [GitHub Discussions](https://github.com/tb280320889/agentOS/discussions) - 设计讨论、路线图
- [Discord](https://discord.gg/agentos) - 实时互动

## 许可证

本项目采用 [Apache 2.0 License](./LICENSE)。贡献即表示你同意你的贡献将在相同许可证下发布。
