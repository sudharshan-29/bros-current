/**
 * ABOUT SECTION
 * ─────────────────────────────────────────────────────────────────
 * Controls the "About Us" section on the home page.
 * Only ONE about document should exist.
 *
 * ✅ FOUNDER IMAGE — Upload the founder's photo here
 * ✅ STATS — The 4 achievement numbers shown at the bottom
 */
const about = {
  name: 'about',
  title: 'About Us Section',
  type: 'document',

  fields: [
    // ── Founder Photo ─────────────────────────────────────────────
    {
      name: 'founderImage',
      title: "Founder's Photo",
      type: 'image',
      options: {hotspot: true},
      description: 'Upload a portrait photo of the founder. Recommended ratio: 3:4 (portrait).',
    },

    // ── Stats ─────────────────────────────────────────────────────
    {
      name: 'stats',
      title: 'Achievement Stats',
      type: 'array',
      description:
        'The 4 achievement numbers shown at the bottom (e.g. "50+ Projects Delivered"). Add exactly 4 for best layout.',
      of: [
        {
          type: 'object',
          title: 'Stat',
          fields: [
            {
              name: 'value',
              title: 'Number / Value',
              type: 'string',
              description: 'E.g. "50+" or "35+" or "5+"',
            },
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'E.g. "Projects Delivered" or "Happy Clients"',
            },
          ],
          preview: {
            select: {title: 'value', subtitle: 'label'},
          },
        },
      ],
    },

    // ── Additional text fields (optional overrides) ───────────────
    {
      name: 'subtitle',
      title: 'Subtitle (optional)',
      type: 'string',
      description: 'Shown in italic below the section title. Leave blank to use default.',
    },
    {
      name: 'founderBio',
      title: "Founder's Bio / Mission (optional)",
      type: 'text',
      rows: 3,
      description: 'The "Our Mission" text. Leave blank to use default.',
    },
  ],

  preview: {
    select: {media: 'founderImage'},
    prepare({media}) {
      return {title: 'About Us Section', media}
    },
  },
}

export default about
