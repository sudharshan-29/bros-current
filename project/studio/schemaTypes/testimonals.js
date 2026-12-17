/**
 * CLIENT REVIEWS / TESTIMONIALS
 * ─────────────────────────────────────────────────────────────────
 * Each document = one client review shown in the Digital Marketing
 * section on the home page.
 */
const testimonial = {
  name: 'testimonial',
  title: 'Client Review',
  type: 'document',

  fields: [
    {
      name: 'name',
      title: "Client's Name",
      type: 'string',
      description: 'E.g. "Dhatchayani Sudha"',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'role',
      title: 'Role / Title',
      type: 'string',
      description: 'E.g. "Founder" or "Director"',
    },
    {
      name: 'company',
      title: 'Company / Brand',
      type: 'string',
      description: 'E.g. "Sudha\'s Beauty Buzz"',
    },
    {
      name: 'quote',
      title: 'Review / Quote',
      type: 'text',
      rows: 5,
      description: "The client's full review text.",
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'rating',
      title: 'Star Rating (1–5)',
      type: 'number',
      description: 'Number of stars shown. Must be between 1 and 5.',
      validation: (Rule) => Rule.required().min(1).max(5),
      initialValue: 5,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower number = shown first.',
      initialValue: 10,
    },
  ],

  preview: {
    select: {title: 'name', subtitle: 'company'},
    prepare({title, subtitle}) {
      return {
        title: title || '(unnamed client)',
        subtitle: subtitle || '',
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

export default testimonial