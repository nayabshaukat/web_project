'use server';
/**
 * @fileOverview A Genkit flow for performing smart product searches using natural language queries for beauty and jewelry.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  category: z.string(),
  imageUrl: z.string().optional(),
});

const SmartProductSearchInputSchema = z.object({
  query: z.string().describe('The user query, e.g., "I need a diamond ring" or "Something for dry skin".'),
});
export type SmartProductSearchInput = z.infer<typeof SmartProductSearchInputSchema>;

const SmartProductSearchOutputSchema = z.array(ProductSchema);
export type SmartProductSearchOutput = z.infer<typeof SmartProductSearchOutputSchema>;

const mockProducts = [
  { id: 'prod1', name: 'Celestial Diamond Necklace', description: '2-carat diamond white gold necklace.', price: 2499.99, category: 'Jewelry' },
  { id: 'prod2', name: 'Velvet Matte Lipstick', description: 'Long-lasting liquid lipstick.', price: 32.00, category: 'Makeup' },
  { id: 'prod3', name: 'Pearl Drop Earrings', description: 'Elegant black pearls with gold.', price: 450.00, category: 'Jewelry' },
  { id: 'prod4', name: 'Radiance Silk Foundation', description: 'Luminous glow foundation.', price: 58.00, category: 'Makeup' },
  { id: 'prod5', name: 'Enchanted Rose Quartz Ring', description: 'Silver ring with rose quartz.', price: 299.00, category: 'Jewelry' },
  { id: 'prod8', name: 'Pure Essence Serum', description: 'Vitamin C brightening serum.', price: 45.00, category: 'Skincare' },
];

const searchProductsDatabase = ai.defineTool(
  {
    name: 'searchProductsDatabase',
    description: 'Searches the beauty and jewelry database.',
    inputSchema: z.object({
      keywords: z.array(z.string()),
      category: z.string().optional(),
    }),
    outputSchema: SmartProductSearchOutputSchema,
  },
  async (input) => {
    const { keywords, category } = input;
    let results = mockProducts;

    if (category) {
      results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (keywords && keywords.length > 0) {
      const keywordRegex = new RegExp(keywords.join('|'), 'i');
      results = results.filter(p =>
        keywordRegex.test(p.name) || keywordRegex.test(p.description)
      );
    }
    return results.slice(0, 5);
  }
);

const smartProductSearchPrompt = ai.definePrompt({
  name: 'smartProductSearchPrompt',
  input: { schema: SmartProductSearchInputSchema },
  output: { schema: SmartProductSearchOutputSchema },
  tools: [searchProductsDatabase],
  prompt: `You are an expert beauty and jewelry consultant for Lumina.
Analyze the user's query and use the searchProductsDatabase tool to find relevant luxury items.
User Query: {{{query}}}`,
});

const smartProductSearchFlow = ai.defineFlow(
  {
    name: 'smartProductSearchFlow',
    inputSchema: SmartProductSearchInputSchema,
    outputSchema: SmartProductSearchOutputSchema,
  },
  async (input) => {
    const { output } = await smartProductSearchPrompt(input);
    return output || [];
  }
);

export async function smartProductSearch(input: SmartProductSearchInput): Promise<SmartProductSearchOutput> {
  return smartProductSearchFlow(input);
}
