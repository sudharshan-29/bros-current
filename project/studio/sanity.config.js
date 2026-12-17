import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

const singletonDocuments = [
  {
    id: 'siteHomeHero',
    type: 'hero',
    title: '🎬 Hero Section',
    documentTitle: 'Hero Section — "One Vision, Multiple Creations"',
  },
  {
    id: 'siteHomeAbout',
    type: 'about',
    title: '👥 About Us Section',
    documentTitle: 'About Us — Founder Photo & Stats',
  },
  {
    id: 'siteMarketingCollaboration',
    type: 'marketingCollaboration',
    title: '🤝 Collaboration Images',
    documentTitle: 'Collaboration Section — Swap Images',
  },
  {
    id: 'siteClothing',
    type: 'clothing',
    title: '👕 CLOTHING PAGE',
    documentTitle: 'Clothing — Jerseys, Shirts, Jeans, Shoes, Watches',
  },
  {
    id: 'sitePrintora',
    type: 'printora',
    title: '🖨️ PRINTORA PAGE',
    documentTitle: 'Printora — Featured Print Images',
  },
  {
    id: 'siteProductionPosters',
    type: 'productionPosters',
    title: '🖼️ Production Posters',
    documentTitle: 'Posters — Swap Poster Images',
  },
]

const singletonTypes = new Set(singletonDocuments.map(({type}) => type))
const singletonDocumentIds = new Set(
  singletonDocuments.flatMap(({id}) => [id, `drafts.${id}`]),
)
const singletonActionNames = new Set(['publish', 'discardChanges', 'restore'])

// Initial values for each singleton so the document is auto-created when opened.
const singletonInitialValues = singletonDocuments.map(({id, type}) => ({
  id,
  type,
  value: {_id: id, _type: type},
}))

const singletonDocument = (S, {id, type, title, documentTitle}) =>
  S.listItem()
    .id(id)
    .title(title)
    .schemaType(type)
    .child(
      S.document()
        .schemaType(type)
        .documentId(id)
        .title(documentTitle)
        .initialValueTemplate(id),
    )

// ─────────────────────────────────────────────────────────────────
// Custom Studio Structure — clear groups so the client knows
// exactly what they are editing and which section it affects.
// ─────────────────────────────────────────────────────────────────
const structure = (S) =>
  S.list()
    .title('Bros Studio')
    .items([
      // ╔══════════════════════════════════════════════╗
      // ║          HOME PAGE — Singleton Sections      ║
      // ╚══════════════════════════════════════════════╝
      S.listItem()
        .title('🏠 HOME PAGE')
        .child(
          S.list()
            .title('Home Page Sections')
            .items([
              // ── Hero (singleton) ─────────────────────────
              singletonDocument(S, singletonDocuments[0]),

              // ── About (singleton) ─────────────────────────
              singletonDocument(S, singletonDocuments[1]),

              S.divider(),

              // ── FAQ (list) ────────────────────────────────
              S.listItem()
                .title('❓ FAQ Items')
                .schemaType('faq')
                .child(
                  S.documentTypeList('faq')
                    .title('FAQ — Add / Edit / Remove Questions')
                    .defaultOrdering([{field: 'order', direction: 'asc'}]),
                ),

              // ── Other Services Logos (list) ───────────────
              S.listItem()
                .title('🏢 Service Card Logos')
                .schemaType('otherService')
                .child(
                  S.documentTypeList('otherService')
                    .title('Service Logos — Swap the 4 Service Card Images'),
                ),
            ]),
        ),

      S.divider(),

      // ╔══════════════════════════════════════════════╗
      // ║         DIGITAL MARKETING PAGE              ║
      // ╚══════════════════════════════════════════════╝
      S.listItem()
        .title('📣 DIGITAL MARKETING PAGE')
        .child(
          S.list()
            .title('Digital Marketing Page')
            .items([
              // ── Featured Work (list) ──────────────────────
              S.listItem()
                .title('📸 Featured Work Cards (/digital-marketing page)')
                .schemaType('marketingShowcase')
                .child(
                  S.documentTypeList('marketingShowcase')
                    .title('Featured Work — All items on /digital-marketing • Toggle "Show on Home Page" to also show on home')
                    .defaultOrdering([{field: 'order', direction: 'asc'}]),
                ),

              // ── Collaboration Images (singleton) ──────────
              singletonDocument(S, singletonDocuments[2]),
            ]),
        ),

      S.divider(),

      // ╔══════════════════════════════════════════════╗
      // ║             CLOTHING PAGE                   ║
      // ╚══════════════════════════════════════════════╝
      S.listItem()
        .title('👕 CLOTHING PAGE')
        .child(singletonDocument(S, singletonDocuments[3]).getChild()),

      S.divider(),

      // ╔══════════════════════════════════════════════╗
      // ║             PRINTORA PAGE                   ║
      // ╚══════════════════════════════════════════════╝
      S.listItem()
        .title('🖨️ PRINTORA PAGE')
        .child(singletonDocument(S, singletonDocuments[4]).getChild()),

      S.divider(),

      // ╔══════════════════════════════════════════════╗
      // ║            PRODUCTION PAGE                  ║
      // ╚══════════════════════════════════════════════╝
      S.listItem()
        .title('🎭 PRODUCTION PAGE')
        .child(
          S.list()
            .title('Production Page')
            .items([
              // ── Production Works (list) ───────────────────
              S.listItem()
                .title('🎬 Featured Productions (/production page)')
                .schemaType('production')
                .child(
                  S.documentTypeList('production')
                    .title('Productions — All items on /production • Toggle "Show on Home Page" to also show on home')
                    .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
                ),

              // ── Posters (singleton) ───────────────────────
              singletonDocument(S, singletonDocuments[5]),
            ]),
        ),

      S.divider(),

      // ╔══════════════════════════════════════════════╗
      // ║           CONTENT — All Lists               ║
      // ╚══════════════════════════════════════════════╝
      S.listItem()
        .title('📁 OTHER CONTENT')
        .child(
          S.list()
            .title('Content')
            .items([
              // ── Team Members ──────────────────────────────
              S.listItem()
                .title('👤 Team Members')
                .schemaType('team')
                .child(
                  S.documentTypeList('team')
                    .title('Team — Add / Edit / Remove Team Members')
                    .defaultOrdering([{field: 'order', direction: 'asc'}]),
                ),

              // ── Client Reviews ────────────────────────────
              S.listItem()
                .title('⭐ Client Reviews')
                .schemaType('testimonial')
                .child(
                  S.documentTypeList('testimonial')
                    .title('Client Reviews / Testimonials')
                    .defaultOrdering([{field: 'order', direction: 'asc'}]),
                ),
            ]),
        ),
    ])

export default defineConfig({
  name: 'default',
  title: 'Bros Studio',

  projectId: 'wmwldhze',
  dataset: 'production',

  plugins: [
    structureTool({structure}),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    templates: (prev) => [
      ...prev.filter((t) => !singletonTypes.has(t.schemaType)),
      ...singletonInitialValues.map(({id, type, value}) => ({
        id,
        schemaType: type,
        value,
      })),
    ],
  },

  document: {
    // Keep fixed page sections from being created as duplicate random-ID documents.
    newDocumentOptions: (prev) =>
      prev.filter((templateItem) => {
        const templateType = templateItem.schemaType || templateItem.template?.schemaType
        const templateId = templateItem.templateId || templateItem.template?.id || templateItem.id
        return !singletonTypes.has(templateType) && !singletonTypes.has(templateId)
      }),

    // Page-level sections are fixed singleton documents. Never allow destructive
    // actions that leave the Studio pane on a deleted/read-only revision.
    actions: (input, context) => {
      const isSingletonDocument =
        singletonDocumentIds.has(context.documentId) || singletonTypes.has(context.schemaType)

      return isSingletonDocument
        ? input.filter(({action}) => action && singletonActionNames.has(action))
        : input
    },
  },
})
