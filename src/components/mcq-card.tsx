'use client';

import type { Mcq } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle, Lightbulb } from 'lucide-react';

interface McqCardProps {
  mcq: Mcq;
  index: number;
}

export default function McqCard({ mcq, index }: McqCardProps) {
  return (
    <Card className="shadow-md transition-shadow hover:shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-start gap-3">
          <span className="text-primary font-headline text-2xl">{index}.</span>
          <span>{mcq.question}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup value={mcq.correctAnswer} disabled>
          {mcq.options.map((option, i) => (
            <div key={i} className="flex items-center space-x-3 p-2 rounded-md">
              <RadioGroupItem value={option} id={`q${index}-o${i}`} />
              <Label
                htmlFor={`q${index}-o${i}`}
                className={`flex-1 cursor-not-allowed ${
                  option === mcq.correctAnswer ? 'text-green-700 dark:text-green-400 font-semibold' : 'text-muted-foreground'
                }`}
              >
                {option}
                {option === mcq.correctAnswer && <CheckCircle className="inline ml-2 h-4 w-4" />}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      {mcq.explanation && (
        <CardFooter>
            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="explanation">
                    <AccordionTrigger className="text-sm font-semibold text-accent hover:no-underline">
                        <div className="flex items-center gap-2">
                            <Lightbulb className="h-4 w-4" />
                            Show Explanation
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 text-sm text-foreground/80">
                       {mcq.explanation}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </CardFooter>
      )}
    </Card>
  );
}
