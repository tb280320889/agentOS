# PSP-16 ACP 初始化规范模板

> **PSP-16 定义下游项目的 Agent Control Plane 初始化方式，确保下游 agent 拿到 PSP 后知道如何建立治理面。**

## 首读顺序
1. PSP-01（项目宪章）
2. PSP-08（工程架构与约束）
3. PSP-09（验收与质量门禁）
4. PSP-14（Dev Agent 拓扑）
5. PSP-16（本文件）

---

## 1. ACP 版本要求

- 引用的治理规范版本：`governance-spec v1.0`
- ACP 规范来源：`[ACP 规范仓库 URL 或内嵌引用]`
- 是否允许项目级扩展：`是/否`
- 扩展审批要求：`[G1/G2/G3]`

## 2. 必须创建的 ACP 资产清单

| 资产 | 是否必须 | 说明 |
|------|---------|------|
| `AGENTS.md` | 必须 | Agent 总入口，包含读取顺序、工作规则、完成检查清单 |
| `STATE.md` | 必须 | 项目当前真相快照 |
| `PROGRESS.md` | 必须 | 追加式进度日志 |
| `ARCHITECTURE.md` | 必须 | 系统架构总览 |
| `plans/README.md` | 必须 | 计划实体目录索引 |
| `adr/README.md` | 必须 | 架构决策记录目录索引 |
| `docs/public/` | 必须 | 公共文档目录 |
| `docs/public/llms.txt` | 必须 | LLM/agent 最短知识入口 |
| `.agent/skills/` | 建议 | 可复用 SOP |
| `.agent/templates/` | 建议 | 项目模板 |
| `.agent/tasks/` | 建议 | 细粒度任务状态 |
| `docs/agents/` | 建议 | Agent 详细规则文档 |
| `CONTRIBUTING.md` | 建议 | 贡献指南 |
| `CHANGELOG.md` | 建议 | 面向发布的变更日志 |

## 3. Agent 角色 → ACP 权限映射

> 从 PSP-14 的角色拓扑继承，映射到 ACP 角色契约格式。

| PSP-14 角色 | ACP 角色契约引用 | 读取范围 | 可修改范围 | 门禁参与 |
|-------------|-----------------|---------|-----------|---------|
| `[角色名]` | `governance-spec/roles/[角色].md` 或自定义 | `[必读/可选]` | `[可写/仅起草]` | `[G0/G1/G2/G3]` |
| | | | | |
| | | | | |

**自定义角色契约**（如需偏离 ACP 预定义角色）：

```markdown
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

## 4. 工具链配置

> 从 PSP-08 工程架构继承。

| 工具 | 配置文件 | ACP 中的角色 |
|------|---------|-------------|
| moon | `moon.yml` | 任务执行入口 |
| Changesets | `.changeset/` | JS/TS 发布意图 |
| release-plz | `release-plz.toml` | Rust 发布自动化 |
| VitePress | `docs/` 配置 | Public View 渲染 |
| llms.txt | `llms.txt` | ACP 对外索引 |

**CI 门禁要求**（从 PSP-09 继承）：
- [ ] `[门禁项 1]`
- [ ] `[门禁项 2]`
- [ ] `[门禁项 3]`

## 5. 初始 STATE 内容

> 从 PSP 各文档推导，作为 `STATE.md` 的初始填充值。

### Current phase
`[从 PSP-01 版本目标推导]`

### Active milestone
`Milestone 0 — 项目初始化`

### Current priorities
1. `[从 PSP-09 验收标准推导]`
2. `[从 PSP-11 灰区推导]`

### Active plans
- `[初始计划，如无则创建 PLAN-001-bootstrap]`

### Open risks
1. `[从 PSP-11 灰区/blocker 推导]`
2. `[从 PSP-13 风险注册推导]`

### Recently verified status
- ACP 资产完整性：`待验证`

### Documentation debt
- `[PSP 中未覆盖的文档缺口]`

### Next recommended actions
1. 验证所有 ACP 必须资产已创建
2. 按入口链执行首次 agent 读取测试
3. `[从 PSP-15 推导]`

### Last updated
- `[PSP 冻结日期]`

## 6. Done = ACP 标准 Done

下游 agent 的"完成"必须满足 ACP 完成定义（详见 `governance-spec/rules/04-Done定义.md`）：

1. 代码修改完成
2. 必要校验通过
3. 任务实体状态更新完成
4. STATE.md 已反映当前真相
5. PROGRESS.md 已追加记录
6. 需要同步的文档已更新
7. 如涉及重要决策，ADR 已补充

**不可降级**：PSP 中不得定义低于 ACP 标准的完成条件。

## 7. ACP 资产完整性验证检查清单

PSP 交接前，必须验证以下检查项：

- [ ] 所有"必须"资产已创建
- [ ] `AGENTS.md` 包含正确的读取顺序
- [ ] `STATE.md` 初始内容已从 PSP 推导填入
- [ ] `PROGRESS.md` 已创建（可为空）
- [ ] `plans/README.md` 已创建
- [ ] `adr/README.md` 已创建
- [ ] `docs/public/` 目录已创建
- [ ] `llms.txt` 已创建并包含至少项目概述和关键文档链接
- [ ] 所有 PSP-14 角色已映射到 ACP 角色契约
- [ ] CI 门禁配置已与 PSP-09 验收标准对齐
- [ ] 首次入口链读取测试通过
