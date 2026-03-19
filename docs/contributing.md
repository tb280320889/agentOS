---
docId: contributing
title: "贡献指南"
module: guide
canonicalPath: /contributing
status: active
owners:
  - docs-maintenance
dependsOn: []
description: "如何为 AgentOS 项目贡献"
---

# 贡献指南

感谢你对 AgentOS 的兴趣！我们欢迎所有形式的贡献。

## 行为准则

本项目采用 [Contributor Covenant](https://www.contributor-covenant.org/) 行为准则。参与本项目即表示你同意遵守该准则。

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

### 文档贡献

文档位于 `docs/` 目录，使用 Markdown 格式。

**重要**：所有文档操作都通过命令实现：

```bash
# 查看文档索引
bun docs index

# 创建新文档
bun docs new <docId> <title> <module>

# 移动文档
bun docs move <docId> <newPath>

# 废弃文档
bun docs deprecate <docId> [replacement]
```

## 开发流程

### 环境设置

```bash
# 克隆仓库
git clone https://github.com/tb280320889/agentOS.git
cd agentOS

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 验证

```bash
# 验证文档一致性
npm run docs:validate

# 构建文档
npm run build
```

## 社区

- [GitHub Discussions](https://github.com/tb280320889/agentOS/discussions) - 设计讨论
- [Issues](https://github.com/tb280320889/agentOS/issues) - 问题报告

## 许可证

本项目采用 [Apache 2.0 License](https://github.com/tb280320889/agentOS/blob/main/LICENSE)。
