import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const localizedText = z.object({ ru: z.string(), en: z.string() })
const legalActivity = z.object({ code: z.string(), label: localizedText })
const image = z.object({
  src: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive()
})
const projectScreenshot = image.extend({
  srcSmall: z.string().optional(),
  alt: localizedText,
  kind: z.enum(['app', 'website', 'photo', 'brand', 'marketplace'])
})

export default defineContentConfig({
  collections: {
    privacy: defineCollection({ type: 'page', source: 'privacy/*.md' }),
    linkGroups: defineCollection({
      type: 'data',
      source: 'links/*.json',
      schema: z.object({
        key: z.string(),
        order: z.number().int().nonnegative(),
        name: localizedText,
        links: z.array(
          z.object({
            name: z.string().optional(),
            url: z
              .string()
              .url()
              .regex(/^https?:\/\//),
            description: localizedText.optional(),
            tags: z.array(localizedText).optional()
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
        citizenship: localizedText,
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
        role: localizedText.optional(),
        summary: localizedText.optional(),
        status: z.enum(['active', 'closed']).default('active'),
        url: z.string().url(),
        tone: z.enum(['accent', 'paper']),
        industry: localizedText,
        period: localizedText.optional(),
        developmentMode: z.enum(['manual', 'ai', 'mixed']).optional(),
        statement: localizedText
      })
    }),
    projects: defineCollection({
      type: 'data',
      source: 'projects/**/*.json',
      schema: z.object({
        key: z.string(),
        company: z.string(),
        order: z.number().int().nonnegative(),
        title: localizedText,
        label: localizedText.optional(),
        description: localizedText,
        sections: z
          .array(
            z.object({
              title: localizedText,
              description: localizedText
            })
          )
          .optional(),
        contribution: localizedText.optional(),
        stack: z.array(z.string()).optional(),
        url: z.string().url().optional(),
        repositoryUrl: z.string().url().optional(),
        isPlaceholder: z.boolean().default(false),
        screenshots: z.array(projectScreenshot).optional(),
        preview: projectScreenshot
          .extend({
            screen: image
              .extend({
                alt: localizedText,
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
