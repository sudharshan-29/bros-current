/**
 * HERO SECTION
 * ─────────────────────────────────────────────────────────────────
 * Controls the very first thing visitors see on the home page.
 * Only ONE hero document should exist.
 */
const hero = {
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  initialValue: {
    line1: 'One Vision',
    line2: 'Multiple Creations',
    tagline:
      'Production. Marketing. Clothing. Print.\nEverything your brand needs to be seen, remembered, and celebrated.',
  },

  fields: [
    // ── Headline ─────────────────────────────────────────────────
    {
      name: 'line1',
      title: 'Headline — Line 1',
      type: 'string',
      description: 'First line of the big headline. E.g. "One Vision"',
      validation: (Rule) => Rule.required().max(60),
    },
    {
      name: 'line2',
      title: 'Headline — Line 2 (gold italic)',
      type: 'string',
      description: 'Second line shown in gold italic. E.g. "Multiple Creations"',
      validation: (Rule) => Rule.required().max(60),
    },

    // ── Tagline ──────────────────────────────────────────────────
    {
      name: 'tagline',
      title: 'Description / Tagline',
      type: 'text',
      rows: 3,
      description:
        'The subtitle paragraph below the headline. Use \\n to add a line break.',
    },
  ],

  preview: {
    select: {title: 'line1', subtitle: 'line2'},
    prepare({title, subtitle}) {
      return {
        title: title || '(untitled)',
        subtitle: subtitle || '',
      }
    },
  },
}

export default hero
