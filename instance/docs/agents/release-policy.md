# Release Policy

> 发布策略与流程。ACP 规范见 `../../governance-spec/toolchain/01-工具链集成指南.md`。

## 发布工具

| 工具 | 用途 |
|------|------|
| Changesets | JS/TS 包发布意图与版本联动 |
| release-plz | Rust crate/workspace 发布自动化 |
| cargo-dist | 桌面应用/二进制分发（如适用） |

## 发布流程

1. 变更合并到 main 分支
2. Changesets / release-plz 自动创建 release PR
3. release agent 审查 release PR
4. CI 全量通过后合并 release PR
5. 发布产物生成并签名（如适用）
6. 更新 CHANGELOG.md、llms.txt、docs/public/
7. 记录到 PROGRESS.md

## 发布门禁

- CI 全量检查通过
- Public Docs 内容审查
- 签名验证（如适用）
- 供应链安全检查（cargo-deny）

## Agent 契约

发布 agent 的角色契约见 `../../governance-spec/roles/release.md`。
