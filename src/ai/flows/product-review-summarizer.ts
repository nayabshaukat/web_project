'use server';
/**
 * @fileOverview An AI agent that summarizes customer product reviews.
 *
 * - summarizeProductReviews - A function that handles the product review summarization process.
 * - ProductReviewSummarizerInput - The input type for the summarizeProductReviews function.
 * - ProductReviewSummarizerOutput - The return type for the summarizeProductReviews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductReviewSummarizerInputSchema = z.object({
  reviews: z.array(z.string()).describe('An array of customer product reviews.'),
});
export type ProductReviewSummarizerInput = z.infer<typeof ProductReviewSummarizerInputSchema>;

const ProductReviewSummarizerOutputSchema = z.object({
  consensus: z.string().describe('A general summary of the reviews.'),
  pros: z.array(z.string()).describe('Key positive points extracted from the reviews. List 3-5 key pros.'),
  cons: z.array(z.string()).describe('Key negative points extracted from the reviews. List 3-5 key cons.'),
});
export type ProductReviewSummarizerOutput = z.infer<typeof ProductReviewSummarizerOutputSchema>;

export async function summarizeProductReviews(
  input: ProductReviewSummarizerInput
): Promise<ProductReviewSummarizerOutput> {
  return productReviewSummarizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productReviewSummarizerPrompt',
  input: {schema: ProductReviewSummarizerInputSchema},
  output: {schema: ProductReviewSummarizerOutputSchema},
  prompt: `You are an expert product review summarizer. Your task is to analyze a list of customer reviews for a product and extract the general consensus, key pros, and key cons.

Provide a concise summary, listing 3-5 key pros and 3-5 key cons. If there are fewer than 3 pros or cons, list what is available.

Customer Reviews:
{{#each reviews}}
- {{{this}}}
{{/each}}`,
});

const productReviewSummarizerFlow = ai.defineFlow(
  {
    name: 'productReviewSummarizerFlow',
    inputSchema: ProductReviewSummarizerInputSchema,
    outputSchema: ProductReviewSummarizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
