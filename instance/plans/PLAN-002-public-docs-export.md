# PLAN-002 Public Docs 与 llms.txt 导出管线

## Objective

建立从内部设计文档到 Public Docs 和 llms.txt 的导出管线，确保对外知识入口的完整性和时效性。

## Why now

- ACP 规范要求 `docs/public/` 和 `llms.txt` 作为必须资产
- 当前 `docs/public/` 和 `llms.txt` 仅为占位符
- 三层分离重构后，目录结构发生变化，llms.txt 必须更新

## Scope

- 创建 `docs/public/` 内容（公开可读的架构总览、使用指南）
- 创建 `llms.txt`（LLM/agent 最短知识入口）
- 创建 `llms-full.txt`（展开版上下文）
- 定义 Internal → Public 导出规则
- 验证所有链接有效性

## Out of scope

- VitePress 站点化（后续计划）
- CI 自动化导出（后续计划）
- 外部文档翻译

## Dependencies

- `governance-spec/` 目录结构已完成
- `instance/` 已对齐 governance-spec
- 根 `README.md` 已更新

## Steps

- [x] 创建 `instance/docs/public/index.md`（已有占位）
- [ ] 创建 `docs/public/index.md` 内容（架构总览、公开使用指南）
- [ ] 创建 `llms.txt`（精简索引）
- [ ] 创建 `llms-full.txt`（展开版）
- [ ] 定义 Internal → Public 内容过滤规则
- [ ] 验证所有文档内链接有效性
- [ ] 更新 STATE.md 的 doc-debt 字段

## Current status

进行中 — PLAN-002 已创建，内容填充待执行

## Risks

- Public 边界需要人工审查，防止内部细节泄露
- 链接随目录重构变化，需持续验证

## Decisions needed

- Public Docs 应包含哪些内容？（建议：架构总览 + 使用指南 + FAQ，不含治理细节）
- llms.txt 的推荐格式？（建议：遵循 llms.txt 标准格式）

## Exit criteria

- `docs/public/index.md` 包含可用的公开文档
- `llms.txt` 包含至少：项目概述 + 关键文档链接 + 构建/测试/发布入口
- `llms-full.txt` 包含展开版上下文
- 所有链接有效（可通过 lychee 验证）

## Links

- `governance-spec/toolchain/01-工具链集成指南.md`（llms.txt 定位）
- `governance-spec/rules/01-文档同步闭环.md`（同步规则）
- `project-design/runbooks/06-从内部文档到Public Docs与llms导出.md`（导出流程）
