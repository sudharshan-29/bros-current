/**
 * PRODUCTION WORKS
 * ─────────────────────────────────────────────────────────────────
 * Each document = one film/project card.
 *
 * ✅ THUMBNAIL — The image shown on the card
 * ✅ CATEGORY — "Short Film", "Ad Film", "YouTube", or "Poster"
 * ✅ TITLE — The film/project name
 * ✅ DESCRIPTION — Brief synopsis or campaign description
 * ✅ VIDEO LINK — YouTube or Vimeo URL (opens when user clicks Watch)
 * ✅ SHOW ON HOME PAGE — Toggle to also feature this on the home page
 */
const production = {
  name: 'production',
  title: 'Production Work',
  type: 'document',

  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The full title of the film or project.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Short Film', value: 'Short Film'},
          {title: 'Ad Film', value: 'Ad Film'},
          {title: 'YouTube', value: 'YouTube'},
          {title: 'Poster', value: 'Poster'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'A short synopsis or campaign description shown in the lightbox popup.',
    },
    {
      name: 'thumbnail',
      title: 'Thumbnail Image',
      type: 'image',
      options: {hotspot: true},
      description: 'The image displayed on the production card. Recommended ratio: 16:9.',
    },
    {
      name: 'videoUrl',
      title: 'Video Link (YouTube / Vimeo)',
      type: 'url',
      description: 'The YouTube or Vimeo URL. Shown as a "Watch on YouTube" button.',
    },
    {
      name: 'tags',
      title: 'Tags (optional)',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Optional search tags. E.g. "Drama", "Tamil", "Commercial".',
    },
    {
      name: 'publishedAt',
      title: 'Published / Release Date',
      type: 'datetime',
      description: 'Used to sort productions from newest to oldest.',
    },

    // ── Placement ─────────────────────────────────────────────────
    {
      name: 'showOnHomePage',
      title: 'Show on Home Page?',
      type: 'boolean',
      description:
        'Enable to feature this production in the "Our Cinematic Work" section on the home page. All productions always appear on the /production page regardless.',
      initialValue: false,
    },
  ],

  preview: {
    select: {title: 'title', subtitle: 'category', media: 'thumbnail'},
    prepare({title, subtitle, media}) {
      return {
        title: title || '(untitled)',
        subtitle: subtitle || '',
        media,
      }
    },
  },

  orderings: [
    {
      title: 'Newest First',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
}

export default production