import { defineConfig } from 'vitepress'

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]

export default defineConfig({
  title: 'Creative Portfolio',
  description: 'Illustration and interface design by Lyudmilla',
  base: repository ? `/${repository}/` : '/',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about' },
      { text: 'Underwater', link: '/underwater' },
      { text: 'Process', link: '/process' },
      { text: 'Connect Flow', link: '/connect-flow' }
    ]
  }
})
