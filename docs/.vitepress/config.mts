import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '软考笔记',
  titleTemplate: ':title - 软件设计师中级软考笔记',
  description: '软件设计师中级软考笔记。',
  lang: 'zh-CN',

  // 忽略死链接检查
  ignoreDeadLinks: true,

  // 站点地图
  sitemap: {
    hostname: 'https://fantastic-software-exam.top',
  },

  head: [
    // 基础
    ['link', { rel: 'icon', href: '/favicon.png', type: 'image/png' }],
    ['meta', { name: 'theme-color', content: '#10b981' }],
    ['meta', { name: 'author', content: 'keman5' }],
    ['meta', { name: 'keywords', content: '软件设计师中级,软考笔记' }],
  ],

  markdown: {
    config(md) {
      const originalFence = md.renderer.rules.fence
      md.renderer.rules.fence = (...args) => {
        const html = originalFence ? originalFence(...args) : ''
        return html
          .replace(/<div class="language-/g, '<div v-pre class="language-')
          .replace(/<code(?![^>]*v-pre)/g, '<code v-pre')
      }

      const originalInline = md.renderer.rules.code_inline
      md.renderer.rules.code_inline = (...args) => {
        const html = originalInline ? originalInline(...args) : ''
        return html.replace(/<code(?![^>]*v-pre)/g, '<code v-pre')
      }
    },
  },

  themeConfig: {
    logo: {
      light: '/logo-light.svg',
      dark: '/logo-dark.svg',
    },

    nav: [
      { text: '软考课程', link: '/software-designer/' },
    ],

    sidebar: [
      {
        text: '📚 软考中级软件设计师',
        collapsed: false,
        items: [
          { text: '课程总览', link: '/software-designer/' },
          { text: '第1章 计算机组成与体系结构', link: '/software-designer/01-computer-architecture/' },
          { text: '第2章 操作系统', link: '/software-designer/02-operating-system/' },
          { text: '第3章 数据库系统', link: '/software-designer/03-database-system/' },
          { text: '第4章 数据库设计', link: '/software-designer/04-database-design/' },
          { text: '第5章 计算机网络', link: '/software-designer/05-computer-network/' },
          { text: '第6章 信息安全', link: '/software-designer/06-information-security/' },
          { text: '第7章 系统开发基础', link: '/software-designer/07-system-development/' },
          { text: '第8章 项目管理', link: '/software-designer/08-project-management/' },
          { text: '第9章 数据流图', link: '/software-designer/09-data-flow-diagram/' },
          { text: '第10章 面向对象技术', link: '/software-designer/10-object-oriented/' },
          { text: '第11章 UML建模', link: '/software-designer/11-uml-modeling/' },
          { text: '第12章 面向对象程序设计', link: '/software-designer/12-oop-programming/' },
          { text: '第13章 数据结构', link: '/software-designer/13-data-structure/' },
          { text: '第14章 算法基础', link: '/software-designer/14-algorithm-basics/' },
          { text: '第15章 数据结构与算法应用', link: '/software-designer/15-algorithm-application/' },
          { text: '第16章 知识产权与标准化', link: '/software-designer/16-intellectual-property/' },
          { text: '第17章 程序设计语言基础', link: '/software-designer/17-programming-language/' },
        ]
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/keman5/fantastic-software-exam' },
    ],

    footer: {
      message: `<span title="未经授权，禁止将本站内容用于付费课程、付费专栏、出版物或其他商业用途。">本教程采用 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a> 许可协议 | © ${new Date().getFullYear()} LearnOpenCode</span>`,
    },

    // 本地搜索
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: { selectText: '选择', navigateText: '切换' },
              },
            },
          },
        },
      },
    },

    // 文档页脚导航
    docFooter: {
      prev: '上一课',
      next: '下一课',
    },

    outline: {
      label: '本页目录',
      level: [2, 3],
    },

    lastUpdated: {
      text: '最后更新',
    },

    /* editLink: {
      pattern: 'https://github.com/keman5/fantastic-software-exam/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    }, */
  },

  // 多语言预留
  /* locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
    },
  }, */
})
