// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const repoUrl = 'https://github.com/rumblet-system/rumblet-system.github.io';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Rumblet',
  tagline: 'Modern rumble for retro game controllers',
  favicon: 'img/favicon.ico',
  future: {v4: true},

  url: 'https://rumblet-system.github.io',
  baseUrl: '/',
  organizationName: 'rumblet-system',
  projectName: 'rumblet-system.github.io',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  markdown: {mermaid: true},
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: `${repoUrl}/edit/main/`,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: 'Rumblet',
        items: [
          {type: 'docSidebar', sidebarId: 'docsSidebar', position: 'left', label: 'Docs'},
          {href: repoUrl, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: `Copyright © ${new Date().getFullYear()} Rumblet. Built with Docusaurus.`,
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;