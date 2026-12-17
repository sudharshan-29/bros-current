/**
 * MARKETING COLLABORATION IMAGES — Singleton
 * ─────────────────────────────────────────────────────────────────
 * Document ID: siteMarketingCollaboration
 *
 * Holds the images shown in the "Brand Collaborations" section on
 * the Digital Marketing page. Upload / swap images here and they
 * will be reflected on the website instantly.
 */
const marketingCollaboration = {
  name: 'marketingCollaboration',
  title: 'Marketing — Collaboration Images',
  type: 'document',

  fields: [
    {
      name: 'images',
      title: 'Collaboration Images',
      type: 'array',
      description:
        'Images shown in the "Brand Collaborations" grid on the Digital Marketing page. Add, remove or reorder freely.',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              description: 'Short description of the image (for accessibility).',
            },
          ],
        },
      ],
    },
  ],

  preview: {
    prepare() {
      return { title: 'Collaboration Images (Digital Marketing)' }
    },
  },
}

export default marketingCollaboration
