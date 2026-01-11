import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "软考笔记",
  description: "软件设计自学笔记",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '封面', link: '/' },
      // { text: '第1章', link: '/start' }
    ],

    sidebar: [
      {
        text: '目录',
        items: [
          { text: '第1章', link: '/start' },
          { text: '第2章', link: '/api-examples' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/keman5/fantastic-software-exam' }
    ]
  }
});
