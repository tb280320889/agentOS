# PSP-15 Milestone 0 Handoff Template

## 当前 PSP 版本

## Freeze 状态
- Draft / Conditionally Frozen / Frozen

## 激活顺序
1. 
2. 
3. 

## 当前已冻结内容
- 

## 当前带条件冻结内容
- 

## 已知限制
- 

## 变更入口
- 谁可以提变更：
- 需要哪些信息：
- 需要重新通知谁：

---

## ACP 初始化检查清单

> PSP-15 交接时必须验证以下检查项，否则 PSP 不得标记为"可交接"。

### ACP 必须资产

- [ ] `AGENTS.md` 已创建，包含：
  - [ ] Required reading order（Level 1 / 2 / 3）
  - [ ] Required completion checklist
  - [ ] 修改权限说明
- [ ] `STATE.md` 已创建，初始内容已从 PSP 推导填入
- [ ] `PROGRESS.md` 已创建（可为空日志）
- [ ] `ARCHITECTURE.md` 已创建
- [ ] `plans/README.md` 已创建
- [ ] `adr/README.md` 已创建
- [ ] `docs/public/` 目录已创建
- [ ] `docs/public/llms.txt` 已创建，包含：
  - [ ] 项目概述
  - [ ] 关键文档链接
  - [ ] 构建/测试/发布入口

### 角色与权限

- [ ] 所有 PSP-14 角色已映射到 ACP 角色契约
- [ ] 每个角色的 Writable-Scope 已明确
- [ ] 每个角色的 Forbidden-Actions 已明确
- [ ] 每个角色的 Escalation-Conditions 已明确

### 工具链与门禁

- [ ] moon 配置与 ACP 计划实体关联
- [ ] CI 门禁与 PSP-09 验收标准对齐
- [ ] release 策略已配置

### 首次验证

- [ ] 首次入口链读取测试通过（任一 agent 按 Level 1 → 2 → 3 顺序读取）
- [ ] `STATE.md` 内容与 PSP 一致
- [ ] 无遗漏的必须 ACP 资产

### 交接确认

- [ ] 下游团队确认可开始
- [ ] 交接日期：`[YYYY-MM-DD]`
- [ ] 交接人：`[PSP 编译者]`
- [ ] 接收人：`[下游团队负责人/agent]`
