/**
 * PRINTORA PAGE — Singleton
 * ─────────────────────────────────────────────────────────────────
 * Document ID: sitePrintora
 *
 * Controls the "Featured Prints" portfolio images shown in the
 * Bros Printora page. Upload and reorder images here to update
 * the website without touching any code.
 */
const printora = {
  name: 'printora',
  title: 'Printora Page — Featured Images',
  type: 'document',

  fields: [
    {
      name: 'featuredImages',
      title: 'Featured Print Images',
      type: 'array',
      description:
        'Images shown in the "Featured Prints" portfolio section on the Printora page. Upload, remove or reorder freely.',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              description: 'Short description for accessibility (e.g. "Business card design").',
            },
          ],
        },
      ],
    },
  ],

  preview: {
    prepare() {
      return { title: 'Printora Page — Featured Images' }
    },
  },
}

export default printora
