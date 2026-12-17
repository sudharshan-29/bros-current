/**
 * TEAM MEMBERS
 * ─────────────────────────────────────────────────────────────────
 * Each document = one person shown in the "Meet The Creative Minds" section.
 * Upload their photo here and update their designation if it changes.
 * Use "Display Order" to control the grid arrangement.
 */
const team = {
  name: 'team',
  title: 'Team Member',
  type: 'document',

  fields: [
    {
      name: 'name',
      title: 'Full Name',
      type: 'string',
      description: 'Shown in uppercase below the photo. E.g. "KRITHIKA"',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'role',
      title: 'Designation / Role',
      type: 'string',
      description: 'E.g. "Chief Executive Manager" or "Social Media Manager"',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: {hotspot: true},
      description: 'Upload a clear profile or portrait photo.',
    },
    {
      name: 'instagramUrl',
      title: 'Instagram Profile URL',
      type: 'url',
      description: 'Clicking the card opens this link. E.g. https://www.instagram.com/username/',
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower number = shown first in the grid.',
      initialValue: 10,
    },
  ],

  preview: {
    select: {title: 'name', subtitle: 'role', media: 'photo'},
    prepare({title, subtitle, media}) {
      return {
        title: title || '(unnamed)',
        subtitle: subtitle || '',
        media,
      }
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

export default team
