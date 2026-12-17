/**
 * CLOTHING PAGE — Singleton
 * ─────────────────────────────────────────────────────────────────
 * Document ID: siteClothing
 *
 * Controls all product images shown on the Bros Clothings page.
 * Each category (Jerseys, Shirts, Jeans, Shoes, Watches) has its
 * own image array — swap images without touching any code.
 */
const clothing = {
  name: 'clothing',
  title: 'Clothing Page — Product Images',
  type: 'document',

  fields: [
    // ── Jerseys ───────────────────────────────────────────────────
    {
      name: 'jerseys',
      title: 'Jersey Images',
      type: 'array',
      description: 'Images shown in the "Jerseys" product grid.',
      of: [{ type: 'image', options: { hotspot: true } }],
    },

    // ── Shirts ────────────────────────────────────────────────────
    {
      name: 'shirts',
      title: 'Shirt Images',
      type: 'array',
      description: 'Images shown in the "Shirts" product grid.',
      of: [{ type: 'image', options: { hotspot: true } }],
    },

    // ── Jeans ─────────────────────────────────────────────────────
    {
      name: 'jeans',
      title: 'Jeans Images',
      type: 'array',
      description: 'Images shown in the "Jeans" product grid.',
      of: [{ type: 'image', options: { hotspot: true } }],
    },

    // ── Shoes ─────────────────────────────────────────────────────
    {
      name: 'shoes',
      title: 'Shoe / Sneaker Images',
      type: 'array',
      description: 'Images shown in the "Shoes" product grid.',
      of: [{ type: 'image', options: { hotspot: true } }],
    },

    // ── Watches ───────────────────────────────────────────────────
    {
      name: 'watches',
      title: 'Watch / Accessory Images',
      type: 'array',
      description: 'Images shown in the "Watches" product grid.',
      of: [{ type: 'image', options: { hotspot: true } }],
    },
  ],

  preview: {
    prepare() {
      return { title: 'Clothing Page — Product Images' }
    },
  },
}

export default clothing
