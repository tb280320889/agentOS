# PSP-14 Dev Agent Topology & Context Index Template

## 首读顺序
1. PSP-01
2. PSP-02
3. PSP-09
4. PSP-14
5. PSP-16（ACP 初始化规范）

---

## 角色拓扑

| 角色 | 目标 | Must Read | May Read | 可写范围 | 必须升级条件 | ACP 角色契约 | 门禁等级 |
|------|------|-----------|----------|---------|-------------|-------------|---------|
| Delivery CTO | | | | | | `governance-spec/roles/development.md` 或自定义 | |
| UI Agent | | | | | | `governance-spec/roles/development.md` 或自定义 | |
| Platform Agent | | | | | | `governance-spec/roles/development.md` 或自定义 | |
| QA / Release Agent | | | | | | `governance-spec/roles/test-qa.md` / `governance-spec/roles/release.md` | |

---

## 角色读序映射到 ACP 入口链

| ACP 入口链级别 | 内容 | 哪些角色需要读 |
|---------------|------|---------------|
| Level 1: AGENTS.md | Agent 总入口 | 所有角色 |
| Level 1: STATE.md | 当前盘面 | 所有角色 |
| Level 1: ARCHITECTURE.md | 系统架构 | 所有角色 |
| Level 2: plans/*.md | 当前任务计划 | 按任务分配 |
| Level 2: .agent/tasks/* | 细粒度任务状态 | 按任务分配 |
| Level 3: docs/agents/* | 领域规则 | 按作用域 |
| Level 3: 子目录 AGENTS.md | 模块规则 | 按作用域 |

---

## ACP 资产维护责任分配

| ACP 资产 | 主维护角色 | 协助角色 |
|----------|-----------|---------|
| AGENTS.md | Delivery CTO | 全角色审查 |
| STATE.md | Delivery CTO | 各角色提交状态 |
| PROGRESS.md | 各角色自行追加 | — |
| plans/*.md | 任务负责人 | — |
| adr/*.md | 触发变更的角色 | Delivery CTO 审查 |
| docs/public/* | 产出变更的角色 | Release Agent 导出 |
| llms.txt | Release Agent | — |

---

## 角色自定义契约（如偏离 ACP 预定义角色）

```
## [自定义角色名] Agent 契约
- Goal:
- Must-Read:
- May-Read:
- Writable-Scope:
- Forbidden-Actions:
- Escalation-Conditions:
- Gate-Participation:
- Completion-Criteria:
```
