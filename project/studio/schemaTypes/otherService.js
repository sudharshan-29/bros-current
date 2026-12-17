/**
 * OTHER SERVICES — LOGOS
 * ─────────────────────────────────────────────────────────────────
 * Controls the logo/image shown on each service card in the
 * "Explore Our Services" section on the home page.
 *
 * There are exactly 4 service cards. Select the service name and
 * upload the logo/image for that card.
 */
const otherService = {
  name: 'otherService',
  title: 'Service Logo',
  type: 'document',

  fields: [
    {
      name: 'serviceKey',
      title: 'Which Service Card?',
      type: 'string',
      description: 'Select which of the 4 service cards this logo belongs to.',
      options: {
        list: [
          {title: 'Bros Digital Marketing', value: 'bros-digital-marketing'},
          {title: 'Bros Clothings', value: 'bros-clothings'},
          {title: 'Bros Printora', value: 'bros-printos'},
          {title: 'Bros Production', value: 'bros-production'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'logo',
      title: 'Logo / Image',
      type: 'image',
      options: {hotspot: true},
      description: 'Upload the logo or image to display on this service card.',
      validation: (Rule) => Rule.required(),
    },
  ],

  preview: {
    select: {title: 'serviceKey', media: 'logo'},
    prepare({title, media}) {
      const labels = {
        'bros-digital-marketing': 'Bros Digital Marketing',
        'bros-clothings': 'Bros Clothings',
        'bros-printos': 'Bros Printora',
        'bros-production': 'Bros Production',
      }
      return {
        title: labels[title] || title || '(unselected)',
        media,
      }
    },
  },
}

export default otherService
