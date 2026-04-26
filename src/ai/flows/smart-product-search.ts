'use server';
/**
 * @fileOverview A Genkit flow for performing smart product searches using natural language queries.
 *
 * - smartProductSearch - A function that handles smart product search requests.
 * - SmartProductSearchInput - The input type for the smartProductSearch function.
 * - SmartProductSearchOutput - The return type for the smartProductSearch function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// --- Schemas ---

const ProductSchema = z.object({
  id: z.string().describe('Unique identifier for the product.'),
  name: z.string().describe('The name of the product.'),
  description: z.string().describe('A brief description of the product.'),
  price: z.number().describe('The price of the product.'),
  category: z.string().describe('The category the product belongs to.'),
  imageUrl: z.string().optional().describe('URL to the product image.'),
});

const SmartProductSearchInputSchema = z.object({
  query: z.string().describe('The natural language query from the user, e.g., "show me some comfortable running shoes" or "I need a new laptop for work".'),
});
export type SmartProductSearchInput = z.infer<typeof SmartProductSearchInputSchema>;

const SmartProductSearchOutputSchema = z.array(ProductSchema).describe('A list of highly relevant product results.');
export type SmartProductSearchOutput = z.infer<typeof SmartProductSearchOutputSchema>;

// --- Mock Database / Service ---
// In a real application, this would interact with Supabase PostgreSQL.
const mockProducts = [
  { id: 'prod1', name: 'Comfortable Running Shoes', description: 'Lightweight and breathable running shoes for daily use.', price: 89.99, category: 'Footwear', imageUrl: '/images/shoes1.jpg' },
  { id: 'prod2', name: 'Ergonomic Office Chair', description: 'Adjustable office chair for long working hours.', price: 299.00, category: 'Furniture', imageUrl: '/images/chair1.jpg' },
  { id: 'prod3', name: 'High Performance Gaming Laptop', description: 'Powerful laptop with dedicated GPU for gaming and demanding tasks.', price: 1500.00, category: 'Electronics', imageUrl: '/images/laptop1.jpg' },
  { id: 'prod4', name: 'Wireless Bluetooth Earbuds', description: 'Compact and clear sound earbuds with long battery life.', price: 59.99, category: 'Electronics', imageUrl: '/images/earbuds1.jpg' },
  { id: 'prod5', name: 'Yoga Mat Non-Slip', description: 'Thick and durable yoga mat for various exercises.', price: 25.50, category: 'Fitness', imageUrl: '/images/yogamat1.jpg' },
  { id: 'prod6', name: 'Men\'s Casual Sneakers', description: 'Stylish and comfortable sneakers for everyday wear.', price: 65.00, category: 'Footwear', imageUrl: '/images/shoes2.jpg' },
  { id: 'prod7', name: 'Smart Home Hub', description: 'Central device to control all your smart home gadgets.', price: 120.00, category: 'Electronics', imageUrl: '/images/smarthome1.jpg' },
  { id: 'prod8', name: 'Coffee Maker Drip', description: 'Programmable drip coffee maker for your morning brew.', price: 45.00, category: 'Appliances', imageUrl: '/images/coffeemaker1.jpg' },
  { id: 'prod9', name: 'Ultra HD Monitor 27-inch', description: 'Crisp 4K display for work and entertainment.', price: 350.00, category: 'Electronics', imageUrl: '/images/monitor1.jpg' },
  { id: 'prod10', name: 'Kids\' Art Supplies Kit', description: 'Complete kit with paints, brushes, and paper for young artists.', price: 30.00, category: 'Toys', imageUrl: '/images/artkit1.jpg' },
];

/**
 * Mock function to simulate searching a product database.
 * In a real application, this would query Supabase PostgreSQL.
 */
const searchProductsDatabase = ai.defineTool(
  {
    name: 'searchProductsDatabase',
    description: 'Searches the product database for products matching the given keywords and optional category.',
    inputSchema: z.object({
      keywords: z.array(z.string()).describe('A list of keywords to search for in product names and descriptions. Focus on core product types and key attributes.'),
      category: z.string().optional().describe('An optional product category to filter by (e.g., "Electronics", "Footwear", "Furniture").'),
    }),
    outputSchema: SmartProductSearchOutputSchema, // The tool directly returns the products
  },
  async (input) => {
    const { keywords, category } = input;
    let results = mockProducts;

    if (category) {
      results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (keywords && keywords.length > 0) {
      const keywordRegex = new RegExp(keywords.join('|'), 'i'); // Case-insensitive search for any keyword
      results = results.filter(p =>
        keywordRegex.test(p.name) || keywordRegex.test(p.description)
      );
    }
    // Simple relevance: exact matches first, then partial.
    // For a real search, this would involve full-text search, ranking, etc.
    return results.slice(0, 5); // Return top 5 most relevant mock products
  }
);

// --- Prompt Definition ---

const smartProductSearchPrompt = ai.definePrompt({
  name: 'smartProductSearchPrompt',
  input: { schema: SmartProductSearchInputSchema },
  output: { schema: SmartProductSearchOutputSchema }, // The prompt output is an array of products because it uses the tool.
  tools: [searchProductsDatabase],
  prompt: `You are an intelligent product search assistant for an e-commerce website called AuraCart.\nYour goal is to understand a user's natural language query and provide a list of highly relevant products.\nUse the 'searchProductsDatabase' tool to find products.\n\nUser Query: {{{query}}}\n\nAnalyze the user's query and extract relevant keywords and an optional category to use with the 'searchProductsDatabase' tool.\nIf the query asks for a specific product type (e.g., "running shoes", "laptop"), prioritize extracting those as keywords.\nIf a category is clearly indicated (e.g., "electronics", "furniture"), provide it.\n\nExample:\nUser Query: "I need comfortable shoes for my morning runs."\nTool call: searchProductsDatabase(keywords=["running shoes", "comfortable"], category="Footwear")\n\nUser Query: "Best laptops for coding"\nTool call: searchProductsDatabase(keywords=["laptop", "coding"], category="Electronics")\n\nUser Query: "items for home decor"\nTool call: searchProductsDatabase(keywords=["home decor"])\n\nYour response should be the output of the tool call, presenting the most relevant products to the user.`,
});

// --- Flow Definition ---

const smartProductSearchFlow = ai.defineFlow(
  {
    name: 'smartProductSearchFlow',
    inputSchema: SmartProductSearchInputSchema,
    outputSchema: SmartProductSearchOutputSchema,
  },
  async (input) => {
    const { output } = await smartProductSearchPrompt(input);
    if (!output) {
      // Handle cases where the tool might not return anything or the LLM fails to call it.
      // In a real scenario, you might return an empty array or a specific error message.
      return [];
    }
    return output;
  }
);

// --- Wrapper Function ---

export async function smartProductSearch(input: SmartProductSearchInput): Promise<SmartProductSearchOutput> {
  return smartProductSearchFlow(input);
}
