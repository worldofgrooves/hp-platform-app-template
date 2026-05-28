import type { GlobalConfig } from 'payload'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'number', type: 'text', admin: { description: 'Menu number like 01, 02, etc.' } },
        {
          name: 'link',
          type: 'group',
          fields: [
            {
              name: 'type',
              type: 'select',
              defaultValue: 'internal',
              options: [
                { label: 'Internal', value: 'internal' },
                { label: 'External', value: 'external' },
              ],
            },
            { name: 'page', type: 'relationship', relationTo: 'pages', admin: { condition: (_, siblingData) => siblingData?.type === 'internal' } },
            { name: 'url', type: 'text', admin: { condition: (_, siblingData) => siblingData?.type === 'external' } },
            { name: 'newTab', type: 'checkbox', defaultValue: false },
          ],
        },
      ],
    },
  ],
}
