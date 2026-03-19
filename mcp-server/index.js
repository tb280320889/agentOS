/**
 * AgentOS MCP Server
 * 
 * 提供文档集访问接口，供 MCP Agent 直接访问
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 配置
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(PROJECT_ROOT, 'docs');
const MANIFEST_PATH = path.join(PROJECT_ROOT, 'scripts/docs-compiler/manifest.ts');

// 导入 manifest（简化版本）
let manifest = [];
try {
  // 动态导入 manifest
  const manifestModule = await import(MANIFEST_PATH);
  manifest = manifestModule.manifest || [];
} catch (error) {
  console.error('Failed to load manifest:', error.message);
}

// 创建 MCP 服务器
const server = new Server(
  {
    name: 'agentos-docs',
    version: '1.0.0',
  },
  {
    capabilities: {
      resources: {},
      tools: {},
    },
  }
);

// 工具 1: 获取文档列表
server.setRequestHandler('tools/list', async () => {
  return {
    tools: [
      {
        name: 'get_doc_list',
        description: '获取所有文档列表',
        inputSchema: {
          type: 'object',
          properties: {
            module: {
              type: 'string',
              description: '按模块过滤（guide, governance-spec, engineering-standards, instantiation-protocol, project-design）',
              enum: ['guide', 'governance-spec', 'engineering-standards', 'instantiation-protocol', 'project-design'],
            },
          },
        },
      },
      {
        name: 'get_doc',
        description: '获取指定文档内容',
        inputSchema: {
          type: 'object',
          properties: {
            docId: {
              type: 'string',
              description: '文档 ID',
            },
          },
          required: ['docId'],
        },
      },
      {
        name: 'get_doc_by_path',
        description: '根据路径获取文档',
        inputSchema: {
          type: 'object',
          properties: {
            path: {
              type: 'string',
              description: '文档路径（如 /guide/getting-started）',
            },
          },
          required: ['path'],
        },
      },
      {
        name: 'get_dependencies',
        description: '获取文档依赖关系',
        inputSchema: {
          type: 'object',
          properties: {
            docId: {
              type: 'string',
              description: '文档 ID',
            },
          },
          required: ['docId'],
        },
      },
      {
        name: 'search_docs',
        description: '搜索文档',
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: '搜索关键词',
            },
          },
          required: ['query'],
        },
      },
    ],
  };
});

// 工具调用处理
server.setRequestHandler('tools/call', async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case 'get_doc_list':
      return handleGetDocList(args);
    case 'get_doc':
      return handleGetDoc(args);
    case 'get_doc_by_path':
      return handleGetDocByPath(args);
    case 'get_dependencies':
      return handleGetDependencies(args);
    case 'search_docs':
      return handleSearchDocs(args);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});

// 处理获取文档列表
async function handleGetDocList(args) {
  const { module } = args || {};
  
  let docs = manifest;
  if (module) {
    docs = docs.filter(doc => doc.module === module);
  }
  
  const result = docs.map(doc => ({
    docId: doc.docId,
    title: doc.title,
    module: doc.module,
    canonicalPath: doc.canonicalPath,
    status: doc.status,
    description: doc.description,
  }));
  
  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
}

// 处理获取文档内容
async function handleGetDoc(args) {
  const { docId } = args;
  
  const doc = manifest.find(d => d.docId === docId);
  if (!doc) {
    return {
      content: [
        {
          type: 'text',
          text: `Document not found: ${docId}`,
        },
      ],
      isError: true,
    };
  }
  
  const filePath = path.join(DOCS_DIR, doc.source);
  
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // 移除 frontmatter
    const frontmatterEnd = content.indexOf('---', 4);
    const withoutFrontmatter = frontmatterEnd > 0 ? content.slice(frontmatterEnd + 3).trim() : content;
    
    return {
      content: [
        {
          type: 'text',
          text: `# ${doc.title}\n\n${withoutFrontmatter}`,
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `Error reading document: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
}

// 处理根据路径获取文档
async function handleGetDocByPath(args) {
  const { path: docPath } = args;
  
  const doc = manifest.find(d => 
    d.canonicalPath === docPath || 
    d.aliases?.includes(docPath)
  );
  
  if (!doc) {
    return {
      content: [
        {
          type: 'text',
          text: `Document not found at path: ${docPath}`,
        },
      ],
      isError: true,
    };
  }
  
  return handleGetDoc({ docId: doc.docId });
}

// 处理获取依赖关系
async function handleGetDependencies(args) {
  const { docId } = args;
  
  const doc = manifest.find(d => d.docId === docId);
  if (!doc) {
    return {
      content: [
        {
          type: 'text',
          text: `Document not found: ${docId}`,
        },
      ],
      isError: true,
    };
  }
  
  const dependencies = doc.dependsOn || [];
  const dependents = manifest
    .filter(d => d.dependsOn?.includes(docId))
    .map(d => d.docId);
  
  const result = {
    docId: doc.docId,
    title: doc.title,
    dependsOn: dependencies,
    referencedBy: dependents,
  };
  
  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
}

// 处理搜索文档
async function handleSearchDocs(args) {
  const { query } = args;
  
  const results = manifest.filter(doc => {
    const searchText = `${doc.docId} ${doc.title} ${doc.description || ''}`.toLowerCase();
    return searchText.includes(query.toLowerCase());
  });
  
  const result = results.map(doc => ({
    docId: doc.docId,
    title: doc.title,
    module: doc.module,
    canonicalPath: doc.canonicalPath,
    description: doc.description,
  }));
  
  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
}

// 启动服务器
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('AgentOS MCP Server running on stdio');
}

main().catch(console.error);
