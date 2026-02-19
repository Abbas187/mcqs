'use client';

import type { Mcq } from '@/types';
import McqCard from './mcq-card';
import { Button } from '@/components/ui/button';
import { Download, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface McqListProps {
  mcqs: Mcq[];
  onReset: () => void;
}

export default function McqList({ mcqs, onReset }: McqListProps) {
    const { toast } = useToast();

    const handleExportJson = () => {
        const jsonString = JSON.stringify(mcqs, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'quiz-extract-mcqs.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast({
            title: "Export Successful",
            description: "MCQs have been downloaded as a JSON file.",
        });
    };

  return (
    <div className="space-y-8 animate-in fade-in-50">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <h2 className="font-headline text-3xl font-bold text-primary">Generated Questions</h2>
            <div className="flex gap-2">
                <Button variant="outline" onClick={handleExportJson}>
                    <Download className="mr-2 h-4 w-4"/>
                    Export as JSON
                </Button>
                 <Button onClick={onReset}>
                    <RefreshCw className="mr-2 h-4 w-4"/>
                    Start Over
                </Button>
            </div>
        </div>
      <div className="space-y-4">
        {mcqs.map((mcq, index) => (
          <McqCard key={index} mcq={mcq} index={index + 1} />
        ))}
      </div>
    </div>
  );
}
