---
docId: instantiation-acp-init
title: "ACP 初始化规范"
module: instantiation-protocol
canonicalPath: /instantiation-protocol/output-contract/04-ACP初始化规范
status: active
owners:
  - docs-maintenance
dependsOn:
  - instantiation-psp-spec
  - governance-design-spec
description: "ACP 初始化规范"
order: 23
---

# 04-ACP 初始化规范（PSP-16 输出合约）

## 4.1 目标

AIDP 产出的 PSP 必须包含 ACP 初始化规范，确保下游 agent 拿到 PSP 后：

1. 知道要创建哪些 ACP 资产
2. 知道自己的角色权限边界
3. 知道工具链如何与 ACP 集成
4. 知道初始状态应该是什么
5. 知道"完成"的正式定义

## 4.2 与 ACP 规范的关系

PSP-16 引用的 ACP 规范版本必须明确声明。ACP 规范为独立治理内核（`governance-spec/`），不随 PSP 版本变化，除非项目显式指定不同版本。

**版本兼容要求**：
- PSP 必须声明引用的 ACP 规范版本
- 下游项目不得私自降低 ACP 完成标准
- ACP 规范更新后，已冻结的 PSP 不受影响；新 PSP 必须引用最新版本

## 4.3 PSP-16 必须包含的内容

### A. ACP 版本与引用
- ACP 规范版本号
- ACP 规范来源（仓库 URL 或内嵌）
- 是否允许项目级扩展
- 扩展审批等级

### B. ACP 资产清单
- 必须创建的文件/目录列表
- 每个资产的用途说明
- 可选资产的建议列表

### C. Agent 角色 → ACP 权限映射
- 每个 PSP-14 角色对应的 ACP 角色契约
- 角色的读取范围（映射到 ACP 入口链 Level 1/2/3）
- 角色的可修改范围（映射到 ACP 权限边界）
- 角色的门禁参与等级

### D. 工具链配置
- 从 PSP-08 继承的工具链清单
- 每个工具在 ACP 中的角色
- CI 门禁要求（从 PSP-09 继承）

### E. 初始 STATE 内容
- 从 PSP 各文档推导的 `STATE.md` 初始值
- 包括当前阶段、里程碑、优先级、活跃计划、风险、文档债务

### F. ACP 资产完整性验证检查清单
- 交接前必须通过的检查项
- 任何一项不通过，PSP 不得标记为"可交接"

## 4.4 与其他 PSP 文档的关联

| PSP 文档 | 关联方式 |
|----------|---------|
| PSP-01 | 推导初始阶段和优先级 |
| PSP-08 | 继承工具链配置 |
| PSP-09 | 继承 CI 门禁要求 |
| PSP-11 | 推导初始风险 |
| PSP-13 | 推导风险注册 |
| PSP-14 | 角色拓扑 → ACP 权限映射的输入 |
| PSP-15 | 包含 ACP 初始化检查清单 |

## 4.5 DoD（Definition of Done）

PSP-16 的完成条件：

- [ ] ACP 版本已明确声明
- [ ] 必须资产清单完整
- [ ] 所有 PSP-14 角色已映射到 ACP 契约
- [ ] 工具链配置已从 PSP-08 继承
- [ ] 初始 STATE 已从 PSP 推导
- [ ] 完整性验证检查清单已填写
- [ ] 所有检查项通过

## 4.6 模板

PSP-16 的标准模板见 `templates/16-acp-initialization-spec-template.md`。
