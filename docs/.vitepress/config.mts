import { defineConfig } from 'vitepress'
import { sidebar } from './sidebar'

export default defineConfig({
  title: 'AgentOS',
  description: 'Agent 项目治理体系：治理规范 → 应用层 → 实例',
  lang: 'zh-CN',
  
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
  ],

  // VitePress 2 新增选项
  lastUpdated: true,
  appearance: 'force-auto',

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'AgentOS',
    
    nav: [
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
    ],

    sidebar,

    socialLinks: [
      { icon: 'github', link: 'https://github.com/tb280320889/agentOS' },
    ],

    footer: {
      message: '基于 Apache 2.0 协议发布',
      copyright: 'Copyright © 2024 AgentOS',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
            },
          },
        },
      },
    },

    outline: {
      label: '页面导航',
    },

    lastUpdated: {
      text: '最后更新于',
    },

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    darkModeSwitchLabel: '外观',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
  },

  markdown: {
    lineNumbers: true,
  },

  vite: {
    server: {
      host: '0.0.0.0',
      port: 4173,
    },
  },
})
