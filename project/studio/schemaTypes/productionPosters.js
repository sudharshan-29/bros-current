/**
 * PRODUCTION POSTERS — Singleton
 * ─────────────────────────────────────────────────────────────────
 * Document ID: siteProductionPosters
 *
 * Controls all the production poster images shown in the "Production
 * Posters" grid on the Bros Production page. Upload, remove or
 * reorder posters here — no code changes needed.
 */
const productionPosters = {
  name: 'productionPosters',
  title: 'Production Page — Posters',
  type: 'document',

  fields: [
    {
      name: 'posters',
      title: 'Production Posters',
      type: 'array',
      description:
        'Poster images displayed in the "Production Posters" section. Upload and reorder freely.',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              description: 'Short description of the poster (e.g. "Anbil Mudikiren poster").',
            },
          ],
        },
      ],
    },
  ],

  preview: {
    prepare() {
      return { title: 'Production Posters' }
    },
  },
}

export default productionPosters
