/**
 * AgentOS Documentation Compiler - Type Definitions
 * 
 * 定义文档系统的元数据结构，实现：
 * 1. 身份稳定性：docId 作为主键，路径只是展示层映射
 * 2. 引用完整性：dependsOn 建立依赖图
 * 3. 派生一致性：sidebar/索引从 manifest 生成
 * 4. 变更可审计：影响分析基于依赖图
 */

/**
 * 文档状态
 */
export type DocStatus = 'active' | 'deprecated' | 'draft';

/**
 * 文档模块
 */
export type DocModule = 
  | 'guide'
  | 'governance-spec'
  | 'engineering-standards'
  | 'instantiation-protocol'
  | 'project-design'
  | 'instance';

/**
 * 单篇文档的 frontmatter 元数据
 */
export interface DocFrontmatter {
  /** 唯一稳定 ID，文档的主键 */
  docId: string;
  
  /** 文档标题 */
  title: string;
  
  /** 所属模块 */
  module: DocModule;
  
  /** 文档描述（可选，用于 llms.txt 和 SEO） */
  description?: string;
  
  /** 负责角色 */
  owners?: string[];
  
  /** 依赖的其他 docId 列表 */
  dependsOn?: string[];
  
  /** 当前规范路径（无扩展名） */
  canonicalPath: string;
  
  /** 旧路径别名（用于重定向） */
  aliases?: string[];
  
  /** 文档状态 */
  status: DocStatus;
  
  /** 版本号 */
  version?: string;
  
  /** 最后更新时间 */
  lastUpdated?: string;
  
  /** Sidebar 排序权重（数字越小越靠前） */
  order?: number;
  
  /** 是否在 sidebar 中隐藏 */
  hidden?: boolean;
  
  /** 标签 */
  tags?: string[];
}

/**
 * 文档节点（manifest 中的完整记录）
 */
export interface DocNode extends DocFrontmatter {
  /** 源文件相对路径（相对于 docs/ 目录） */
  source: string;
  
  /** 该文档被哪些文档引用（反向依赖，自动生成） */
  referencedBy?: string[];
}

/**
 * 文档依赖图
 */
export interface DocGraph {
  /** 所有文档节点 */
  nodes: Map<string, DocNode>;
  
  /** 依赖边：docId -> 依赖的 docId 列表 */
  edges: Map<string, string[]>;
  
  /** 反向依赖边：docId -> 引用该文档的 docId 列表 */
  reverseEdges: Map<string, string[]>;
}

/**
 * Sidebar 配置项
 */
export interface SidebarItem {
  text: string;
  link?: string;
  items?: SidebarItem[];
  collapsed?: boolean;
}

/**
 * 变更影响报告
 */
export interface ImpactReport {
  /** 变更类型 */
  action: 'create' | 'update' | 'move' | 'delete' | 'deprecate';
  
  /** 受影响的 docId */
  docId: string;
  
  /** 变更详情 */
  details: {
    oldPath?: string;
    newPath?: string;
    oldDocId?: string;
    newDocId?: string;
  };
  
  /** 必须同步更新的文档 */
  affectedDocs: string[];
  
  /** 必须重新生成的派生文件 */
  regenerateFiles: string[];
}

/**
 * 编译器配置
 */
export interface CompilerConfig {
  /** 文档根目录 */
  docsDir: string;
  
  /** manifest 文件路径 */
  manifestPath: string;
  
  /** 输出目录 */
  outputDir: string;
  
  /** 是否生成 sidebar */
  generateSidebar: boolean;
  
  /** 是否生成 llms.txt */
  generateLlms: boolean;
  
  /** 是否生成索引页 */
  generateIndexes: boolean;
}

/**
 * 编译结果
 */
export interface CompilerResult {
  /** 是否成功 */
  success: boolean;
  
  /** 错误列表 */
  errors: CompilerError[];
  
  /** 警告列表 */
  warnings: CompilerWarning[];
  
  /** 生成的文件列表 */
  generatedFiles: string[];
  
  /** 影响报告 */
  impactReport?: ImpactReport;
}

/**
 * 编译错误
 */
export interface CompilerError {
  type: 'duplicate-docId' | 'missing-dependency' | 'invalid-frontmatter' | 'broken-link' | 'orphaned-file';
  docId?: string;
  file?: string;
  message: string;
}

/**
 * 编译警告
 */
export interface CompilerWarning {
  type: 'deprecated-reference' | 'missing-description' | 'missing-owner' | 'empty-dependency';
  docId?: string;
  file?: string;
  message: string;
}
