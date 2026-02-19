'use server';

import { generateMcqsFromPdfContent } from '@/ai/flows/generate-mcqs-from-pdf-content';
import type { Mcq } from '@/types';

export async function generateMcqsAction(
  pdfContent: string
): Promise<{ mcqs: Mcq[] | null; error: string | null }> {
  if (!pdfContent) {
    return { mcqs: null, error: 'PDF content is empty.' };
  }

  try {
    const response = await generateMcqsFromPdfContent({ pdfContent });
    if (response && response.mcqs) {
      return { mcqs: response.mcqs, error: null };
    }
    return { mcqs: null, error: 'Failed to generate MCQs. The AI model did not return the expected format.' };
  } catch (error) {
    console.error('Error generating MCQs:', error);
    return { mcqs: null, error: 'An error occurred on the server while generating MCQs.' };
  }
}
