import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    motCle: z.string(),
    idPlan: z.string(),
    niveau: z.enum(['fille', 'soeur']),
    parent: z.string().optional(),
    date: z.coerce.date(),
    maj: z.coerce.date().optional(),
    widget: z.enum(['diagnostic-humidite', 'selecteur-cuisine', 'selecteur-meuble', 'calculateur-prix', 'brief-devis', 'estimateur-ravalement', 'selecteur-peinture-exterieure', 'selecteur-bois-exterieur']).optional(),
    faq: z.array(z.object({ q: z.string(), r: z.string() })).optional(),
    draft: z.boolean().default(false)
  })
});

const meres = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/meres' }),
  schema: z.object({
    h1: z.string(),
    seoTitle: z.string(),
    description: z.string().max(170),
    motCle: z.string(),
    idPlan: z.string(),
    date: z.coerce.date(),
    maj: z.coerce.date().optional()
  })
});

export const collections = { articles, meres };
