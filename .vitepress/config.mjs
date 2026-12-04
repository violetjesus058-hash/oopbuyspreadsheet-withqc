import { defineConfig } from 'vitepress'
const hostname = 'https://oopbuyspreadsheet-withqc.com'
const siteName = "Oopbuy Spreadsheet with QC"
const siteTitle = "Oopbuy Spreadsheet With QC 2027: QC Photo Guide & Checklist"
const siteDescription = "Oopbuy spreadsheet with a QC photo guide for 2027: what to check on clothing, sneakers, bags and watches, a printable checklist and category shortcuts to start shopping."

// Canonical policy: root is "/", every other page has NO trailing slash
// (matches cleanUrls output, sitemap entries and Cloudflare Pages serving).
function pagePath(relativePath) {
  let p = relativePath
  if (p.endsWith('index.md')) p = p.slice(0, -8)
  else if (p.endsWith('.md')) p = p.slice(0, -3)
  if (p.endsWith('/')) p = p.slice(0, -1)
  return p ? '/' + p : '/'
}

export default defineConfig({
  title: siteTitle,
  titleTemplate: false,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: true,
  srcExclude: ['README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#3fb950' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return []
    const url = hostname + pagePath(pageData.relativePath)
    const desc = pageData.frontmatter.description || description || siteDescription
    return [
      ...(pageData.relativePath === 'index.md'
        ? [['meta', { name: 'google-site-verification', content: '_W9RRceA_2SXyEk-hm5bHfjkohYFFKTHZFSt4ckO5F8' }]]
        : []),
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: desc }],
    ]
  },
  themeConfig: {
    logo: { src: '/favicon.png', alt: "Oopbuy Spreadsheet with QC logo" },
    siteTitle: siteName,
    nav: [
      { text: "Home", link: "/" },
      { text: "QC Guide", link: "/qc-guide" },
      { text: "Checklist", link: "/qc-checklist" },
      { text: "Sneakers", link: "https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&category=sneakers&utm_source=oopbuy_qc&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "Hoodies", link: "https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&category=hoodies&utm_source=oopbuy_qc&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "All Finds", link: "https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&utm_source=oopbuy_qc&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "Guide", link: "/guide" },
      { text: "Discord", link: "https://discord.gg/jtc399kUQV", target: '_blank', rel: 'nofollow noopener noreferrer' },
      { text: "Privacy", link: "/privacy-policy" }
    ],
    sidebar: false,
    outline: false,
  },
  sitemap: { hostname },
})
