/**
 * MARKETING SHOWCASE
 * ─────────────────────────────────────────────────────────────────
 * Each document = one work item in the Digital Marketing section.
 *
 * WORK IMAGES: The image shown in the portfolio grid. When a visitor
 *   hovers over it, the title and hover description appear.
 *
 * RESULT STATS: Add numeric results (e.g. "3×", "85%") that appear
 *   in the "Results That Speak" row below the grid.
 */
const marketingShowcase = {
  name: 'marketingShowcase',
  title: 'Marketing Work / Showcase',
  type: 'document',

  fields: [
    // ── Identity ─────────────────────────────────────────────────
    {
      name: 'title',
      title: 'Client / Campaign Title',
      type: 'string',
      description: 'Shown on hover over the image. E.g. "Client: Sudha\'s Beauty Buzz"',
      validation: (Rule) => Rule.required(),
    },

    // ── Portfolio Image ───────────────────────────────────────────
    {
      name: 'image',
      title: 'Work Image',
      type: 'image',
      options: {hotspot: true},
      description: 'The image shown in the portfolio grid on the home page.',
    },

    // ── Instagram / Client Link ───────────────────────────────────
    {
      name: 'instagramUrl',
      title: 'Client Instagram URL',
      type: 'url',
      description:
        'The Instagram profile URL for this client. Clicking the card on the website opens this link. Leave blank to redirect to the Contact section instead.',
    },

    // ── Hover Description ─────────────────────────────────────────
    {
      name: 'description',
      title: 'Hover Description',
      type: 'text',
      rows: 4,
      description:
        'This text appears when a visitor hovers over the image. Keep it concise (2–3 sentences max works best).',
    },

    // ── Result Stats ──────────────────────────────────────────────
    {
      name: 'results',
      title: 'Result Stats (optional)',
      type: 'array',
      description:
        'Add measurable results for this campaign. These are shown in the "Results That Speak" section. Leave empty if not applicable.',
      of: [
        {
          type: 'object',
          title: 'Stat',
          fields: [
            {
              name: 'metric',
              title: 'Metric',
              type: 'string',
              description: 'The big number/value. E.g. "3×" or "85%" or "50+"',
            },
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'What the metric means. E.g. "Average Engagement Increase"',
            },
          ],
          preview: {
            select: {title: 'metric', subtitle: 'label'},
          },
        },
      ],
    },

    // ── Order ─────────────────────────────────────────────────────
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower number = shown first in the grid.',
      initialValue: 10,
    },

    // ── Placement ─────────────────────────────────────────────────
    {
      name: 'showOnHomePage',
      title: 'Show on Home Page?',
      type: 'boolean',
      description:
        'Enable to feature this work in the Digital Marketing section on the home page. All items always appear on the /digital-marketing page regardless.',
      initialValue: false,
    },
  ],

  preview: {
    select: {title: 'title', media: 'image'},
    prepare({title, media}) {
      return {title: title || '(untitled)', media}
    },
  },

  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
}

export default marketingShowcase