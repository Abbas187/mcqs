'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating multiple-choice questions (MCQs)
 * from provided PDF content using an AI model.
 *
 * - generateMcqsFromPdfContent - A function that generates MCQs from PDF content.
 * - GenerateMcqsFromPdfContentInput - The input type for the generateMcqsFromPdfContent function.
 * - GenerateMcqsFromPdfContentOutput - The return type for the generateMcqsFromPdfContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const McqSchema = z.object({
  question: z.string().describe('The multiple-choice question.'),
  options: z.array(z.string()).describe('An array of possible answer options.'),
  correctAnswer: z.string().describe('The correct answer among the options.'),
  explanation: z.string().optional().describe('An optional explanation for the correct answer.'),
});

const GenerateMcqsFromPdfContentInputSchema = z.object({
  pdfContent: z.string().describe('The extracted text content from a PDF document.'),
});
export type GenerateMcqsFromPdfContentInput = z.infer<typeof GenerateMcqsFromPdfContentInputSchema>;

const GenerateMcqsFromPdfContentOutputSchema = z.object({
  mcqs: z.array(McqSchema).describe('An array of generated multiple-choice questions.'),
});
export type GenerateMcqsFromPdfContentOutput = z.infer<typeof GenerateMcqsFromPdfContentOutputSchema>;

export async function generateMcqsFromPdfContent(input: GenerateMcqsFromPdfContentInput): Promise<GenerateMcqsFromPdfContentOutput> {
  return generateMcqsFromPdfContentFlow(input);
}

const generateMcqsPrompt = ai.definePrompt({
  name: 'generateMcqsPrompt',
  input: { schema: GenerateMcqsFromPdfContentInputSchema },
  output: { schema: GenerateMcqsFromPdfContentOutputSchema },
  prompt: `You are an expert quiz creator. Your task is to generate multiple-choice questions (MCQs) from the provided text content.

Generate at least 5 MCQs. Each MCQ should have 4 distinct options, with one clearly correct answer.
Also provide a brief explanation for the correct answer.

Ensure that the questions cover key concepts and information presented in the text.

Provided Text Content:
"""
{{{pdfContent}}}
"""

Generate the MCQs in the following JSON format:
{{
  "mcqs": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": "string",
      "explanation": "string" (optional)
    }
  ]
}}
`,
});

const generateMcqsFromPdfContentFlow = ai.defineFlow(
  {
    name: 'generateMcqsFromPdfContentFlow',
    inputSchema: GenerateMcqsFromPdfContentInputSchema,
    outputSchema: GenerateMcqsFromPdfContentOutputSchema,
  },
  async (input) => {
    const { output } = await generateMcqsPrompt(input);
    return output!;
  }
);
