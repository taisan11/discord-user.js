import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "discord-user.js",
  description: "Discord ユーザーアカウント用 API クライアント",
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'API Examples', link: '/api-examples' },
    ],

    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Client API', link: '/guide/client' },
          { text: 'Authentication', link: '/guide/authentication' },
          { text: 'Gateway Events', link: '/guide/gateway' },
          { text: 'Resources', link: '/guide/resources' },
          { text: 'Cache Management', link: '/guide/cache' },
        ],
      },
      {
        text: 'More',
        items: [
          { text: 'API Examples', link: '/api-examples' },
          { text: 'Collection API', link: '/markdown-examples' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/anomalyco/discord-user.js' },
    ],
  },
})
