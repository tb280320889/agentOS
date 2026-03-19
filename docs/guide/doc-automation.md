---
docId: guide-doc-automation
title: "文档自动化检查"
module: guide
canonicalPath: /guide/doc-automation
status: active
owners:
  - docs-maintenance
dependsOn:
  - guide-index
description: "文档自动化检查机制说明"
order: 4
---

# 文档自动化检查机制

本文档说明 AgentOS 项目的文档自动化检查机制，确保文档的完整性和一致性。

## 概述

AgentOS 实现了三层自动化检查机制：

1. **本地检查**：pre-commit hooks
2. **CI/CD 检查**：GitHub Actions
3. **定期健康检查**：文档健康检查脚本

## 检查工具

### 1. `scripts/check-links.sh`

**功能**：检查 VitePress sidebar 配置与实际文件的映射关系

**检查内容**：
- ✅ Sidebar 配置中的链接是否指向存在的文件
- ✅ 是否有孤立文件（存在但未在 sidebar 中引用）
- ✅ Markdown 文件中的内部链接是否有效

**使用方法**：
```bash
bash scripts/check-links.sh
```

**输出示例**：
```
=== VitePress Link Integrity Checker ===

1. 检查 sidebar 配置中的链接...
  ✓ 找到 85 个有效链接

2. 检查孤立文档...
  ⚠ /some-orphaned-file

3. 检查 markdown 内部链接...
  ✓ 检查完成

=== 检查结果汇总 ===

Sidebar 链接: 85 有效, 0 断开
孤立文件: 1
内部链接: 0 断开

✗ 发现 1 个问题：
  - Orphaned file: /some-orphaned-file
```

### 2. `scripts/doc-health-check.sh`

**功能**：综合文档健康检查

**检查内容**：
- ✅ 链接完整性
- ✅ VitePress 构建
- ✅ 文档结构
- ✅ llms.txt 同步
- ✅ 文档内容质量
- ✅ 版本一致性

**使用方法**：
```bash
bash scripts/doc-health-check.sh
```

### 3. `scripts/doc-sync-check.sh`

**功能**：根据文档同步闭环规范检查变更

**检查内容**：
- ✅ 规范/标准变更后是否更新 CHANGELOG.md
- ✅ 架构变更后是否创建 ADR
- ✅ 流程变更后是否更新 AGENTS.md

## CI/CD 集成

### GitHub Actions 工作流

**文件**：`.github/workflows/doc-health.yml`

**触发条件**：
- Push 到 main 分支（docs/ 相关文件变更）
- Pull Request（docs/ 相关文件变更）

**检查步骤**：
1. 运行文档健康检查
2. 构建 VitePress
3. 检查构建后的 HTML 链接

## Pre-commit Hooks

**文件**：`.husky/pre-commit`

**功能**：
- 检测文档相关文件变更
- 自动运行链接检查
- 提示新增的 markdown 文件需要添加到 sidebar

**工作流程**：
```
git add .
git commit -m "docs: add new documentation"
  ↓
检测到 docs/ 变更
  ↓
运行 check-links.sh
  ↓
检查通过 → 继续提交
检查失败 → 阻止提交并提示修复
```

## 最佳实践

### 1. 添加新文档

```bash
# 1. 创建文档文件
touch docs/governance-spec/new-doc.md

# 2. 添加内容
vim docs/governance-spec/new-doc.md

# 3. 更新 sidebar 配置
vim docs/.vitepress/config.mts
# 在对应模块的 sidebar 中添加：
# { text: '新文档', link: '/governance-spec/new-doc' }

# 4. 运行检查
bash scripts/check-links.sh

# 5. 提交
git add .
git commit -m "docs: add new documentation"
```

### 2. 删除或重命名文档

```bash
# 1. 删除/重命名文件
rm docs/old-doc.md
# 或
mv docs/old-doc.md docs/new-doc.md

# 2. 更新 sidebar 配置
vim docs/.vitepress/config.mts
# 移除或更新对应的链接

# 3. 更新所有引用该文档的其他文件
rg "old-doc" docs/ | grep "\.md:"
# 手动更新这些文件中的链接

# 4. 运行检查
bash scripts/check-links.sh

# 5. 提交
git add .
git commit -m "docs: remove old documentation"
```

### 3. 修改文档内容

```bash
# 1. 修改文档
vim docs/some-doc.md

# 2. 检查是否有其他文档引用了修改的内容
rg "old-content" docs/

# 3. 运行检查
bash scripts/check-links.sh

# 4. 提交
git add .
git commit -m "docs: update documentation"
```

## 故障排除

### 问题：链接检查失败

**症状**：
```
✗ 发现 3 个问题：
  - Broken link: /governance-spec/missing-doc
  - Broken link: /engineering-standards/old-doc
```

**解决方案**：
1. 检查链接指向的文件是否存在
2. 如果文件已删除，从 sidebar 中移除链接
3. 如果文件已重命名，更新链接

### 问题：孤立文件警告

**症状**：
```
⚠ 发现 2 个孤立文件
  ⚠ /some-doc
  ⚠ /another-doc
```

**解决方案**：
1. 如果文件需要公开访问，添加到 sidebar
2. 如果文件是内部使用，可以忽略警告
3. 如果文件不再需要，删除它

### 问题：CI/CD 检查失败

**症状**：GitHub Actions 工作流失败

**解决方案**：
1. 查看 Actions 日志获取详细信息
2. 在本地运行 `bash scripts/doc-health-check.sh`
3. 修复问题后重新提交

## 配置

### 修改检查规则

编辑 `scripts/check-links.sh` 中的检查逻辑：

```bash
# 跳过某些目录的检查
if [[ $md_file == *".vitepress"* ]] || [[ $md_file == "internal/"* ]]; then
    continue
fi
```

### 修改 pre-commit 行为

编辑 `.husky/pre-commit`：

```bash
# 禁用文档检查（不推荐）
# 注释掉文档检查部分

# 添加额外检查
bash scripts/custom-check.sh
```

## 相关文档

- [文档同步闭环规范](/governance-spec/rules/01-文档同步闭环.md)
- [质量门禁与证据标准](/engineering-standards/04-质量门禁与证据标准.md)
- [VitePress 配置](https://vitepress.dev/reference/site-config)

## 总结

通过这套自动化检查机制，可以确保：

1. ✅ Sidebar 链接始终有效
2. ✅ 没有孤立的文档文件
3. ✅ 文档内链接正确
4. ✅ 文档结构完整
5. ✅ 版本信息一致
6. ✅ 符合文档同步闭环规范

这大大减少了 Agent 在修改文档时可能出现的疏漏，确保文档的时效性和准确性。
