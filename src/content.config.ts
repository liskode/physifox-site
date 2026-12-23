import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Les 3 colonnes de la page d'accueil : un fichier Markdown par colonne
const accueil = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/accueil' }),
  schema: z.object({
    titre: z.string(),  // titre de la colonne
    ordre: z.number(),  // 1 = à gauche, 2 = au milieu, 3 = à droite
  }),
});

// La page « Informations légales »
const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({ titre: z.string(), miseAJour: z.string().optional() }),
});

export const collections = { accueil, legal };
