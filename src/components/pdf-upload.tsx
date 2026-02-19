'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { FileUp, Loader2, FileText } from 'lucide-react';
import * as pdfjs from 'pdfjs-dist/build/pdf.mjs';

// Set worker source for pdf.js
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.mjs`;

interface PdfUploadProps {
  onGenerate: (pdfText: string) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export default function PdfUpload({ onGenerate, setIsLoading, setError }: PdfUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError(null);
    } else {
      setFile(null);
      setError('Please select a valid PDF file.');
    }
  };

  const handleProcessPdf = async () => {
    if (!file) {
      setError('Please select a file first.');
      return;
    }

    setIsExtracting(true);
    setIsLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const typedArray = new Uint8Array(e.target?.result as ArrayBuffer);
        const pdf = await pdfjs.getDocument(typedArray).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map(item => ('str' in item ? item.str : '')).join(' ');
          fullText += pageText + '\n\n';
        }
        onGenerate(fullText);
      } catch (err) {
        console.error('PDF parsing error:', err);
        setError('Failed to extract text from the PDF. The file might be corrupted or password-protected.');
        setIsLoading(false);
      } finally {
        setIsExtracting(false);
      }
    };
    reader.onerror = () => {
      setError('Failed to read the file.');
      setIsLoading(false);
      setIsExtracting(false);
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <Card className="w-full max-w-lg mx-auto shadow-lg animate-in fade-in-50">
      <CardHeader>
        <CardTitle className="text-center font-headline text-2xl">Upload Your Document</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div
          className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <FileUp className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            {file ? (
                <span className="flex items-center justify-center gap-2 font-medium text-foreground"><FileText size={16}/> {file.name}</span>
            ) : (
                "Click or drag & drop a PDF file here"
            )}
          </p>
          <Input
            ref={fileInputRef}
            id="pdf-upload"
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
        <Button
          onClick={handleProcessPdf}
          disabled={!file || isExtracting}
          className="w-full font-bold text-lg py-6"
          size="lg"
        >
          {isExtracting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Extracting Text...
            </>
          ) : (
            'Generate Questions'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
