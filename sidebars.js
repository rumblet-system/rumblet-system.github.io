// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    'getting-started',
    {
      type: 'category',
      label: 'Design',
      link: {type: 'doc', id: 'design/index'},
      items: [
        'design/overview',
        'design/dock',
        'design/puck',
        'design/studio',
      ],
    },
    'faq',
  ],
};

export default sidebars;
