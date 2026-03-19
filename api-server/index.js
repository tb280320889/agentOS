/**
 * AgentOS Web API Server
 * 
 * 提供 HTTP API 端点，供 Web Agent 访问文档
 */

import express from 'express';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 配置
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(PROJECT_ROOT, 'docs');
const PORT = process.env.PORT || 4174;

// 导入 manifest
let manifest = [];
try {
  const manifestPath = path.join(PROJECT_ROOT, 'scripts/docs-compiler/manifest.ts');
  const manifestModule = await import(manifestPath);
  manifest = manifestModule.manifest || [];
} catch (error) {
  console.error('Failed to load manifest:', error.message);
}

const app = express();

// 中间件
app.use(express.json());
app.use(express.static(DOCS_DIR));

// CORS 支持
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 获取 llms.txt
app.get('/api/llms.txt', (req, res) => {
  try {
    const llmsPath = path.join(PROJECT_ROOT, 'llms.txt');
    const content = fs.readFileSync(llmsPath, 'utf-8');
    res.type('text/plain').send(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取 llms-full.txt
app.get('/api/llms-full.txt', (req, res) => {
  try {
    const llmsPath = path.join(PROJECT_ROOT, 'llms-full.txt');
    const content = fs.readFileSync(llmsPath, 'utf-8');
    res.type('text/plain').send(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取文档列表
app.get('/api/docs', (req, res) => {
  const { module, status } = req.query;
  
  let docs = manifest;
  if (module) {
    docs = docs.filter(doc => doc.module === module);
  }
  if (status) {
    docs = docs.filter(doc => doc.status === status);
  }
  
  const result = docs.map(doc => ({
    docId: doc.docId,
    title: doc.title,
    module: doc.module,
    canonicalPath: doc.canonicalPath,
    status: doc.status,
    description: doc.description,
  }));
  
  res.json(result);
});

// 获取模块列表
app.get('/api/modules', (req, res) => {
  const modules = [...new Set(manifest.map(doc => doc.module))];
  res.json(modules);
});

// 获取单个文档
app.get('/api/doc/:docId', (req, res) => {
  const { docId } = req.params;
  const { format } = req.query;
  
  const doc = manifest.find(d => d.docId === docId);
  if (!doc) {
    return res.status(404).json({ error: `Document not found: ${docId}` });
  }
  
  const filePath = path.join(DOCS_DIR, doc.source);
  
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    
    if (format === 'raw') {
      // 返回原始内容（包含 frontmatter）
      res.type('text/plain').send(content);
    } else {
      // 返回无 frontmatter 的内容
      const frontmatterEnd = content.indexOf('---', 4);
      const withoutFrontmatter = frontmatterEnd > 0 ? content.slice(frontmatterEnd + 3).trim() : content;
      
      res.json({
        docId: doc.docId,
        title: doc.title,
        module: doc.module,
        canonicalPath: doc.canonicalPath,
        status: doc.status,
        content: withoutFrontmatter,
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 根据路径获取文档
app.get('/api/path/*', (req, res) => {
  const docPath = '/' + req.params[0];
  const { format } = req.query;
  
  const doc = manifest.find(d => 
    d.canonicalPath === docPath || 
    d.aliases?.includes(docPath)
  );
  
  if (!doc) {
    return res.status(404).json({ error: `Document not found at path: ${docPath}` });
  }
  
  // 重定向到 docId 端点
  const url = `/api/doc/${doc.docId}${format ? `?format=${format}` : ''}`;
  res.redirect(url);
});

// 获取文档依赖关系
app.get('/api/dependencies/:docId', (req, res) => {
  const { docId } = req.params;
  
  const doc = manifest.find(d => d.docId === docId);
  if (!doc) {
    return res.status(404).json({ error: `Document not found: ${docId}` });
  }
  
  const dependencies = doc.dependsOn || [];
  const dependents = manifest
    .filter(d => d.dependsOn?.includes(docId))
    .map(d => d.docId);
  
  res.json({
    docId: doc.docId,
    title: doc.title,
    dependsOn: dependencies,
    referencedBy: dependents,
  });
});

// 搜索文档
app.get('/api/search', (req, res) => {
  const { q } = req.query;
  
  if (!q) {
    return res.status(400).json({ error: 'Query parameter "q" is required' });
  }
  
  const results = manifest.filter(doc => {
    const searchText = `${doc.docId} ${doc.title} ${doc.description || ''}`.toLowerCase();
    return searchText.includes(q.toLowerCase());
  });
  
  const result = results.map(doc => ({
    docId: doc.docId,
    title: doc.title,
    module: doc.module,
    canonicalPath: doc.canonicalPath,
    description: doc.description,
  }));
  
  res.json(result);
});

// 获取依赖图
app.get('/api/graph', (req, res) => {
  const graph = {
    nodes: manifest.map(doc => ({
      docId: doc.docId,
      title: doc.title,
      module: doc.module,
    })),
    edges: [],
  };
  
  // 构建边
  manifest.forEach(doc => {
    (doc.dependsOn || []).forEach(depId => {
      if (manifest.find(d => d.docId === depId)) {
        graph.edges.push({
          from: doc.docId,
          to: depId,
        });
      }
    });
  });
  
  res.json(graph);
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`AgentOS Web API Server running on http://localhost:${PORT}`);
  console.log('');
  console.log('Available endpoints:');
  console.log(`  GET /api/health          - Health check`);
  console.log(`  GET /api/llms.txt        - Get llms.txt`);
  console.log(`  GET /api/llms-full.txt   - Get llms-full.txt`);
  console.log(`  GET /api/docs            - Get document list`);
  console.log(`  GET /api/modules         - Get module list`);
  console.log(`  GET /api/doc/:docId      - Get document by docId`);
  console.log(`  GET /api/path/*          - Get document by path`);
  console.log(`  GET /api/dependencies/:docId - Get dependencies`);
  console.log(`  GET /api/search?q=query  - Search documents`);
  console.log(`  GET /api/graph           - Get dependency graph`);
});
