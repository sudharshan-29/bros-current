/**
 * FAQ SECTION
 * ─────────────────────────────────────────────────────────────────
 * Each document = one FAQ item shown in the accordion on the home page.
 * Add as many as you like. Use "Display Order" to control the sequence.
 */
const faq = {
  name: 'faq',
  title: 'FAQ',
  type: 'document',

  fields: [
    {
      name: 'question',
      title: 'Question',
      type: 'string',
      description: 'The question that will appear as the accordion header.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      description: 'The answer shown when the question is clicked.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower number = shown first. E.g. 1, 2, 3…',
      initialValue: 10,
    },
  ],

  preview: {
    select: {title: 'question', subtitle: 'answer'},
    prepare({title, subtitle}) {
      return {
        title: title || '(untitled question)',
        subtitle: subtitle ? subtitle.slice(0, 80) + '…' : '',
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

export default faq
