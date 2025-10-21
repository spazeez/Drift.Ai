'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { processDocument } from '@/app/actions';
import { Loader2, UploadCloud, FileText, Info } from 'lucide-react';

interface ProcessResult {
  summary?: string;
  keyInformation?: string;
  error?: string;
}

export default function DocumentProcessor() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ProcessResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!file || !preview) return;
    setIsLoading(true);
    setResult(null);
    const response = await processDocument(preview);
    setResult(response);
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Upload Document</CardTitle>
          <CardDescription>
            Upload a scanned document (e.g., invoice, form) to extract a
            summary and key information using AI.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Input
              type="file"
              onChange={handleFileChange}
              accept="image/*"
              className="w-full"
            />
            <Button
              onClick={handleSubmit}
              disabled={!file || isLoading}
              className="w-full sm:w-auto shrink-0"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <UploadCloud />
                  <span>Process Document</span>
                </>
              )}
            </Button>
          </div>
          {preview && (
            <div className="mt-4 p-4 border rounded-lg">
              <p className="text-sm font-medium mb-2">Image Preview:</p>
              <Image
                src={preview}
                alt="Document preview"
                width={200}
                height={280}
                className="rounded-md border object-contain"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {result && (
        <div className="space-y-6">
          {result.error && (
            <Card className="border-destructive">
              <CardHeader>
                <CardTitle className="text-destructive">Error</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{result.error}</p>
              </CardContent>
            </Card>
          )}
          {result.summary && (
            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{result.summary}</p>
              </CardContent>
            </Card>
          )}
          {result.keyInformation && (
            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <Info className="w-5 h-5 text-primary" />
                <CardTitle>Key Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {result.keyInformation}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
