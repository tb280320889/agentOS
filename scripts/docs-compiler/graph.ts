/**
 * AgentOS Docs Compiler - Graph Builder
 * 
 * 构建文档依赖图，支持：
 * 1. 正向依赖：A 依赖哪些文档
 * 2. 反向依赖：哪些文档依赖 A
 * 3. 影响分析：修改 A 会影响哪些文档
 */

import type { DocNode, DocGraph } from './types';

/**
 * 构建文档依赖图
 */
export function buildDocGraph(nodes: DocNode[]): DocGraph {
  const nodeMap = new Map<string, DocNode>();
  const edges = new Map<string, string[]>();
  const reverseEdges = new Map<string, string[]>();
  
  // 初始化节点映射
  for (const node of nodes) {
    nodeMap.set(node.docId, node);
    edges.set(node.docId, node.dependsOn || []);
    reverseEdges.set(node.docId, []);
  }
  
  // 构建反向依赖
  for (const node of nodes) {
    const deps = node.dependsOn || [];
    for (const depId of deps) {
      const reverseList = reverseEdges.get(depId) || [];
      reverseList.push(node.docId);
      reverseEdges.set(depId, reverseList);
    }
  }
  
  return {
    nodes: nodeMap,
    edges,
    reverseEdges,
  };
}

/**
 * 获取文档的所有依赖（递归）
 */
export function getAllDependencies(
  graph: DocGraph,
  docId: string,
  visited: Set<string> = new Set()
): string[] {
  if (visited.has(docId)) {
    return [];
  }
  visited.add(docId);
  
  const directDeps = graph.edges.get(docId) || [];
  const allDeps: string[] = [...directDeps];
  
  for (const depId of directDeps) {
    const transitiveDeps = getAllDependencies(graph, depId, visited);
    allDeps.push(...transitiveDeps);
  }
  
  return [...new Set(allDeps)];
}

/**
 * 获取依赖该文档的所有文档（递归）
 */
export function getAllDependents(
  graph: DocGraph,
  docId: string,
  visited: Set<string> = new Set()
): string[] {
  if (visited.has(docId)) {
    return [];
  }
  visited.add(docId);
  
  const directDependents = graph.reverseEdges.get(docId) || [];
  const allDependents: string[] = [...directDependents];
  
  for (const depId of directDependents) {
    const transitiveDependents = getAllDependents(graph, depId, visited);
    allDependents.push(...transitiveDependents);
  }
  
  return [...new Set(allDependents)];
}

/**
 * 分析变更影响
 */
export function analyzeImpact(
  graph: DocGraph,
  docId: string,
  action: 'update' | 'move' | 'delete' | 'deprecate'
): {
  directImpact: string[];
  transitiveImpact: string[];
  totalImpact: string[];
} {
  const directImpact = graph.reverseEdges.get(docId) || [];
  const transitiveImpact: string[] = [];
  
  // 递归获取所有间接影响
  for (const depId of directImpact) {
    const transitive = getAllDependents(graph, depId);
    transitiveImpact.push(...transitive);
  }
  
  const totalImpact = [...new Set([...directImpact, ...transitiveImpact])];
  
  return {
    directImpact,
    transitiveImpact,
    totalImpact,
  };
}

/**
 * 检测循环依赖
 */
export function detectCycles(graph: DocGraph): string[][] {
  const cycles: string[][] = [];
  const visited = new Set<string>();
  const recursionStack = new Set<string>();
  
  function dfs(docId: string, path: string[]): void {
    if (recursionStack.has(docId)) {
      // 找到循环
      const cycleStart = path.indexOf(docId);
      cycles.push(path.slice(cycleStart));
      return;
    }
    
    if (visited.has(docId)) {
      return;
    }
    
    visited.add(docId);
    recursionStack.add(docId);
    path.push(docId);
    
    const deps = graph.edges.get(docId) || [];
    for (const depId of deps) {
      dfs(depId, [...path]);
    }
    
    recursionStack.delete(docId);
  }
  
  for (const docId of graph.nodes.keys()) {
    if (!visited.has(docId)) {
      dfs(docId, []);
    }
  }
  
  return cycles;
}

/**
 * 按依赖顺序排序文档
 */
export function sortByDependencies(graph: DocGraph): string[] {
  const sorted: string[] = [];
  const visited = new Set<string>();
  const visiting = new Set<string>();
  
  function visit(docId: string): void {
    if (visited.has(docId)) {
      return;
    }
    
    if (visiting.has(docId)) {
      // 循环依赖，跳过
      return;
    }
    
    visiting.add(docId);
    
    const deps = graph.edges.get(docId) || [];
    for (const depId of deps) {
      if (graph.nodes.has(depId)) {
        visit(depId);
      }
    }
    
    visiting.delete(docId);
    visited.add(docId);
    sorted.push(docId);
  }
  
  for (const docId of graph.nodes.keys()) {
    visit(docId);
  }
  
  return sorted;
}

/**
 * 获取文档的层级（距离根节点的最短路径）
 */
export function getDocLevel(graph: DocGraph, docId: string): number {
  const deps = graph.edges.get(docId) || [];
  
  if (deps.length === 0) {
    return 0;
  }
  
  let maxLevel = 0;
  for (const depId of deps) {
    if (graph.nodes.has(depId)) {
      const level = getDocLevel(graph, depId);
      maxLevel = Math.max(maxLevel, level);
    }
  }
  
  return maxLevel + 1;
}

/**
 * 生成依赖关系的可视化表示
 */
export function visualizeGraph(graph: DocGraph): string {
  const lines: string[] = [];
  
  for (const [docId, node] of graph.nodes) {
    const deps = graph.edges.get(docId) || [];
    const dependents = graph.reverseEdges.get(docId) || [];
    
    lines.push(`[${docId}] ${node.title}`);
    
    if (deps.length > 0) {
      lines.push(`  depends on: ${deps.join(', ')}`);
    }
    
    if (dependents.length > 0) {
      lines.push(`  referenced by: ${dependents.join(', ')}`);
    }
    
    lines.push('');
  }
  
  return lines.join('\n');
}
