/**
 * AgentOS Docs Compiler - Sidebar Generator
 * 
 * 从 manifest 自动生成 VitePress sidebar 配置
 */

import type { DocNode, SidebarItem, DocModule } from './types';

/**
 * Sidebar 配置结构
 */
export interface SidebarConfig {
  [path: string]: SidebarItem[];
}

/**
 * 从文档节点列表生成 sidebar 配置
 */
export function generateSidebar(nodes: DocNode[]): SidebarConfig {
  const sidebar: SidebarConfig = {};
  
  // 按模块分组
  const modules = groupByModule(nodes);
  
  for (const [module, moduleNodes] of Object.entries(modules)) {
    const prefix = `/${module}/`;
    
    // 过滤掉隐藏的文档
    const visibleNodes = moduleNodes.filter(n => !n.hidden && n.status !== 'deprecated');
    
    // 按 order 排序
    visibleNodes.sort((a, b) => (a.order || 999) - (b.order || 999));
    
    // 生成 sidebar 项
    const items = generateSidebarItems(visibleNodes, module);
    
    sidebar[prefix] = items;
  }
  
  return sidebar;
}

/**
 * 按模块分组
 */
function groupByModule(nodes: DocNode[]): Record<string, DocNode[]> {
  const groups: Record<string, DocNode[]> = {};
  
  for (const node of nodes) {
    if (!groups[node.module]) {
      groups[node.module] = [];
    }
    groups[node.module].push(node);
  }
  
  return groups;
}

/**
 * 生成单个模块的 sidebar 项
 */
function generateSidebarItems(nodes: DocNode[], module: string): SidebarItem[] {
  // 按路径深度和前缀分组
  const groups = groupByPrefix(nodes);
  
  const items: SidebarItem[] = [];
  
  // 添加模块概述（如果有）
  const readmeNode = nodes.find(n => 
    n.canonicalPath === `/${module}/` || 
    n.source.endsWith('README.md')
  );
  
  if (readmeNode) {
    items.push({
      text: readmeNode.title,
      link: readmeNode.canonicalPath,
    });
  }
  
  // 按前缀分组的子项
  for (const [prefix, prefixNodes] of Object.entries(groups)) {
    if (prefix === 'root') {
      // 根级别文档，直接添加
      for (const node of prefixNodes) {
        if (node !== readmeNode) {
          items.push({
            text: node.title,
            link: node.canonicalPath,
          });
        }
      }
    } else {
      // 子目录文档，创建分组
      const groupTitle = getGroupTitle(prefix, prefixNodes);
      const groupItems = prefixNodes.map(node => ({
        text: node.title,
        link: node.canonicalPath,
      }));
      
      items.push({
        text: groupTitle,
        items: groupItems,
        collapsed: shouldCollapse(prefix),
      });
    }
  }
  
  return items;
}

/**
 * 按路径前缀分组
 */
function groupByPrefix(nodes: DocNode[]): Record<string, DocNode[]> {
  const groups: Record<string, DocNode[]> = {};
  
  for (const node of nodes) {
    const prefix = extractPrefix(node.canonicalPath);
    
    if (!groups[prefix]) {
      groups[prefix] = [];
    }
    groups[prefix].push(node);
  }
  
  return groups;
}

/**
 * 提取路径前缀
 */
function extractPrefix(path: string): string {
  // 移除开头的 /
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  
  // 分割路径
  const parts = cleanPath.split('/');
  
  // 如果只有模块名，返回 root
  if (parts.length <= 1) {
    return 'root';
  }
  
  // 返回第二级目录
  return parts[1];
}

/**
 * 获取分组标题
 */
function getGroupTitle(prefix: string, nodes: DocNode[]): string {
  // 尝试从节点的 title 中推断
  // 例如：prefix = "core" -> "核心" / "基础"
  const titleMap: Record<string, string> = {
    'core': '核心',
    'rules': '规则',
    'roles': '角色',
    'templates': '模板',
    'toolchain': '工具链',
    'protocol': '协议',
    'output-contract': '输出规范',
    'architecture': '架构',
    'governance': '治理',
    'runbooks': '运行手册',
    'research': '调研',
    'contracts': '契约',
    'knowledge': '知识库',
    'prompts': '提示词',
  };
  
  return titleMap[prefix] || prefix;
}

/**
 * 判断是否应该折叠
 */
function shouldCollapse(prefix: string): boolean {
  // 核心模块不折叠
  const noCollapse = ['core'];
  return !noCollapse.includes(prefix);
}

/**
 * 生成 TypeScript 格式的 sidebar 配置文件
 */
export function generateSidebarFile(config: SidebarConfig): string {
  const lines: string[] = [
    '/**',
    ' * 自动生成的 VitePress Sidebar 配置',
    ' * ',
    ' * ⚠️ 请勿手动编辑此文件',
    ' * 生成命令: bun docs-compiler sidebar',
    ' */',
    '',
    'import type { DefaultTheme } from \'vitepress\'',
    '',
    'export const sidebar: DefaultTheme.Sidebar = {',
  ];
  
  for (const [prefix, items] of Object.entries(config)) {
    lines.push(`  '${prefix}': ${JSON.stringify(items, null, 4).split('\n').join('\n  ')},`);
  }
  
  lines.push('};');
  lines.push('');
  
  return lines.join('\n');
}

/**
 * 生成导航栏配置
 */
export function generateNav(nodes: DocNode[]): any[] {
  const modules = groupByModule(nodes);
  
  const nav = [
    { text: '指南', link: '/guide/', activeMatch: '/guide/' },
    { text: '治理规范', link: '/governance-spec/', activeMatch: '/governance-spec/' },
    { text: '工程标准', link: '/engineering-standards/', activeMatch: '/engineering-standards/' },
    { text: '实例化协议', link: '/instantiation-protocol/', activeMatch: '/instantiation-protocol/' },
    { text: '项目设计', link: '/project-design/', activeMatch: '/project-design/' },
    {
      text: 'v1.1.0',
      items: [
        { text: 'CHANGELOG', link: '/changelog' },
        { text: '贡献指南', link: '/contributing' },
      ],
    },
  ];
  
  return nav;
}
