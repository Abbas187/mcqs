'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { Mcq } from '@/types';
import { generateMcqsAction } from './actions';
import { Icons } from '@/components/icons';
import PdfUpload from '@/components/pdf-upload';
import McqList from '@/components/mcq-list';
import McqSkeletons from '@/components/mcq-skeletons';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

export default function Home() {
  const [mcqs, setMcqs] = useState<Mcq[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerate = async (pdfText: string) => {
    setIsLoading(true);
    setError(null);
    setMcqs(null);

    try {
      if (!pdfText.trim()) {
        setError('The extracted text is empty. The PDF might not contain any text or could not be read.');
        setIsLoading(false);
        return;
      }

      const result = await generateMcqsAction(pdfText);

      if (result.error) {
        setError(result.error);
      } else if (result.mcqs && result.mcqs.length > 0) {
        setMcqs(result.mcqs);
        toast({
          title: 'Success!',
          description: `Generated ${result.mcqs.length} questions.`,
        });
      } else {
        setError('The AI could not generate questions from the provided text.');
      }
    } catch (e) {
      console.error(e);
      setError('An unexpected error occurred while generating questions.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMcqs(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-4 mb-4">
            <Icons.logo className="h-12 w-12 text-primary" />
            <h1 className="font-headline text-4xl sm:text-5xl font-bold text-primary">
              QuizExtract
            </h1>
          </div>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Upload a PDF document and instantly generate multiple-choice questions with the power of AI.
          </p>
        </header>

        <main className="w-full">
          <div className="transition-all duration-500">
            {error && (
              <Alert variant="destructive" className="mb-8">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {isLoading ? (
              <McqSkeletons />
            ) : mcqs ? (
              <McqList mcqs={mcqs} onReset={handleReset} />
            ) : (
              <PdfUpload
                onGenerate={handleGenerate}
                setIsLoading={setIsLoading}
                setError={setError}
              />
            )}
          </div>
        </main>

        <footer className="text-center mt-12 text-sm text-foreground/60">
          <p>Powered by Firebase and Google AI</p>
        </footer>
      </div>
    </div>
  );
}
