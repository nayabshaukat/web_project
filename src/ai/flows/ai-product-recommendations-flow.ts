'use server';
/**
 * @fileOverview A Genkit flow for providing AI-powered product recommendations.
 *
 * - aiProductRecommendations - A function that generates product recommendations based on user context.
 * - AiProductRecommendationsInput - The input type for the aiProductRecommendations function.
 * - AiProductRecommendationsOutput - The return type for the aiProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductDetailSchema = z.object({
  id: z.string().describe('The unique identifier of the product.'),
  name: z.string().describe('The name of the product.'),
  description: z.string().describe('A brief description of the product.'),
  category: z.string().describe('The category the product belongs to.'),
  tags: z.array(z.string()).describe('Keywords or tags associated with the product.'),
});

const AiProductRecommendationsInputSchema = z.object({
  currentProductDetails: ProductDetailSchema.optional().describe(
    'Details of the product currently being viewed by the user. Used for "more like this" recommendations.'
  ),
  browsingHistoryDetails: z.array(z.object({
    id: z.string(),
    name: z.string(),
    category: z.string(),
  })).optional().describe(
    'Simplified details of products the user has recently viewed. Used for personalized recommendations.'
  ),
  availableProductsDetails: z.array(ProductDetailSchema).describe(
    'A list of all products available in the catalog that can be recommended. The AI should only recommend products from this list.'
  ),
  numberOfRecommendations: z.number().default(5).describe(
    'The desired number of product recommendations to generate.'
  ),
});
export type AiProductRecommendationsInput = z.infer<typeof AiProductRecommendationsInputSchema>;

const AiProductRecommendationsOutputSchema = z.object({
  recommendedProductIds: z.array(z.string()).describe(
    'A list of unique product IDs recommended by the AI. These IDs must come from the availableProductsDetails.'
  ),
});
export type AiProductRecommendationsOutput = z.infer<typeof AiProductRecommendationsOutputSchema>;

export async function aiProductRecommendations(input: AiProductRecommendationsInput): Promise<AiProductRecommendationsOutput> {
  return aiProductRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiProductRecommendationsPrompt',
  input: {schema: AiProductRecommendationsInputSchema},
  output: {schema: AiProductRecommendationsOutputSchema},
  prompt: `You are an intelligent product recommendation engine for an e-commerce store.
Your goal is to suggest relevant products to a user based on their current context and browsing history.
You MUST only recommend products that are present in the 'availableProductsDetails' list. Do not hallucinate product IDs.
Ensure the recommended product IDs are unique and distinct from any products in 'currentProductDetails' or 'browsingHistoryDetails' if they are provided.

Here is the context:

{{#if currentProductDetails}}
Current Product Being Viewed:
ID: {{{currentProductDetails.id}}}
Name: {{{currentProductDetails.name}}}
Description: {{{currentProductDetails.description}}}
Category: {{{currentProductDetails.category}}}
Tags: {{#each currentProductDetails.tags}}- {{{this}}}
{{/each}}
{{/if}}

{{#if browsingHistoryDetails}}
User's Recent Browsing History:
{{#each browsingHistoryDetails}}
- ID: {{{this.id}}}, Name: {{{this.name}}}, Category: {{{this.category}}}
{{/each}}
{{/if}}

Available Products to Recommend From:
{{#each availableProductsDetails}}
- ID: {{{this.id}}}, Name: {{{this.name}}}, Category: {{{this.category}}}, Description: {{{this.description}}}, Tags: {{#each this.tags}}{{{this}}} {{/each}}
{{/each}}

Based on the above information, recommend {{numberOfRecommendations}} product IDs from the 'availableProductsDetails' that the user might be interested in.
The recommendations should be relevant, similar, or complementary to the current product or browsing history.
Provide the output as a JSON object with a single key 'recommendedProductIds' which contains an array of strings (product IDs).`,
});

const aiProductRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiProductRecommendationsFlow',
    inputSchema: AiProductRecommendationsInputSchema,
    outputSchema: AiProductRecommendationsOutputSchema,
  },
  async input => {
    // Filter out products from availableProductsDetails that are already in currentProductDetails or browsingHistoryDetails
    const exclusionIds = new Set<string>();
    if (input.currentProductDetails) {
      exclusionIds.add(input.currentProductDetails.id);
    }
    if (input.browsingHistoryDetails) {
      input.browsingHistoryDetails.forEach(p => exclusionIds.add(p.id));
    }

    const filteredAvailableProducts = input.availableProductsDetails.filter(
      p => !exclusionIds.has(p.id)
    );

    // Call the prompt with the filtered available products
    const {output} = await prompt({
      ...input,
      availableProductsDetails: filteredAvailableProducts, // Use the filtered list for recommendations
    });

    if (!output) {
      throw new Error('Failed to get recommendations from AI.');
    }

    // Ensure the number of recommendations matches the request,
    // and also ensure they are unique and actually from the available list.
    const finalRecommendedIds: string[] = [];
    const recommendedSet = new Set<string>();
    const availableProductIds = new Set(filteredAvailableProducts.map(p => p.id));

    for (const id of output.recommendedProductIds) {
      if (finalRecommendedIds.length >= input.numberOfRecommendations) {
        break;
      }
      if (availableProductIds.has(id) && !recommendedSet.has(id)) {
        finalRecommendedIds.push(id);
        recommendedSet.add(id);
      }
    }

    return { recommendedProductIds: finalRecommendedIds };
  }
);
