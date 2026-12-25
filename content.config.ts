import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const webUrl = z
  .string()
  .url()
  .regex(/^https?:\/\//)
const bookLinks = z.array(z.object({ title: z.string().trim().min(1), url: webUrl }))
const bookPage = z.object({
  note: z.string().trim().optional(),
  links: bookLinks.optional(),
  materials: bookLinks.optional()
})
const legalActivity = z.object({ code: z.string(), label: z.string() })
const image = z.object({
  src: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive()
})
const projectScreenshot = image.extend({
  srcSmall: z.string().optional(),
  alt: z.string(),
  kind: z.enum(['app', 'website', 'photo', 'brand', 'marketplace'])
})

export default defineContentConfig({
  collections: {
    privacy: defineCollection({ type: 'page', source: 'privacy.md' }),
    articles: defineCollection({
      type: 'page',
      source: 'articles/*.md',
      schema: z.object({
        published: z.string().date(),
        category: z.string().min(1),
        cover: z.string().regex(/^[a-z0-9-]+$/),
        coverAlt: z.string().optional()
      })
    }),
    bookGenres: defineCollection({
      type: 'data',
      source: 'books/*.json',
      schema: z.object({
        name: z.string().trim().min(1),
        order: z.number().int().nonnegative(),
        books: z.array(
          z.object({
            title: z.string().trim().min(1),
            author: z.string().trim().min(1),
            cover: z.string().min(1),
            pages: z.array(bookPage).optional()
          })
        )
      })
    }),
    linkGroups: defineCollection({
      type: 'data',
      source: 'links/*.json',
      schema: z.object({
        key: z.string(),
        order: z.number().int().nonnegative(),
        name: z.string(),
        links: z.array(
          z.object({
            name: z.string().optional(),
            url: webUrl,
            description: z.string().optional(),
            aliases: z.array(z.string()).optional(),
            tags: z.array(z.string()).optional()
          })
        )
      })
    }),
    legal: defineCollection({
      type: 'data',
      source: 'legal/*.json',
      schema: z.object({
        businessName: z.string(),
        owner: z.object({
          name: z.string(),
          givenName: z.string(),
          familyName: z.string(),
          additionalName: z.string()
        }),
        inn: z.string().regex(/^\d{12}$/),
        ogrnip: z.string().regex(/^\d{15}$/),
        registrationDate: z.string().date(),
        citizenship: z.string(),
        activity: legalActivity,
        additionalActivities: z.array(legalActivity)
      })
    }),
    companies: defineCollection({
      type: 'data',
      source: 'companies/*.json',
      schema: z.object({
        key: z.string(),
        order: z.number().int().nonnegative(),
        name: z.string(),
        logo: z.string().optional(),
        logoDark: z.string().optional(),
        logoKind: z.enum(['wordmark', 'symbol']).default('wordmark'),
        logoMonochrome: z.boolean().default(false),
        logoSize: z.enum(['regular', 'large']).default('regular'),
        role: z.string().optional(),
        summary: z.string().optional(),
        status: z.enum(['active', 'closed']).default('active'),
        url: z.string().url(),
        tone: z.enum(['accent', 'paper']),
        industry: z.string(),
        period: z.string().optional(),
        developmentMode: z.enum(['manual', 'ai', 'mixed']).optional(),
        statement: z.string()
      })
    }),
    projects: defineCollection({
      type: 'data',
      source: 'projects/**/*.json',
      schema: z.object({
        key: z.string(),
        company: z.string(),
        order: z.number().int().nonnegative(),
        title: z.string(),
        label: z.string().optional(),
        summary: z.string().trim().min(1).optional(),
        description: z.string(),
        sections: z
          .array(
            z.object({
              title: z.string(),
              description: z.string()
            })
          )
          .optional(),
        contribution: z.string().optional(),
        stack: z.array(z.string()).optional(),
        url: z.string().url().optional(),
        repositoryUrl: z.string().url().optional(),
        featured: z.boolean().default(false),
        isPlaceholder: z.boolean().default(false),
        screenshots: z.array(projectScreenshot).optional(),
        preview: projectScreenshot
          .extend({
            screen: image
              .extend({
                alt: z.string(),
                tone: z.enum(['leaf', 'rose']).optional(),
                crop: z.object({
                  x: z.number().int().nonnegative(),
                  y: z.number().int().nonnegative(),
                  width: z.number().int().positive()
                })
              })
              .optional()
          })
          .optional(),
        logo: image.optional()
      })
    })
  }
})
