'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface FileUploaderProps {
  onFileUploaded: (file: { content: string; name: string; dataUri: string }) => void;
  uploadedFileName?: string;
}

export default function FileUploader({ onFileUploaded, uploadedFileName }: FileUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setIsUploading(true);
      
      const dataUriReader = new FileReader();
      dataUriReader.onerror = () => {
        toast({ title: 'Error', description: 'Failed to read the file for data URI.', variant: 'destructive' });
        setIsUploading(false);
      };
      dataUriReader.onload = (e) => {
        const dataUri = e.target?.result as string;
        
        const textReader = new FileReader();
        textReader.onerror = () => {
          toast({ title: 'Error', description: 'Failed to read file content.', variant: 'destructive' });
          setIsUploading(false);
        };
        textReader.onload = (e_text) => {
          const content = e_text.target?.result as string;
          onFileUploaded({ content, name: file.name, dataUri });
          setIsUploading(false);
          toast({
            title: 'Success',
            description: `File "${file.name}" uploaded successfully.`,
          });
        };
        textReader.readAsText(file);
      };
      dataUriReader.readAsDataURL(file);
    }
  }, [onFileUploaded, toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: { 
      'text/*': ['.txt', '.md', '.json', '.xml', '.html', '.csv'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/csv': ['.csv'],
    }
  });

  if (uploadedFileName) {
    return (
      <div {...getRootProps()} className="cursor-pointer">
        <input {...getInputProps()} />
        <div className="flex items-center justify-between rounded-lg border border-dashed border-primary/50 bg-primary/5 p-4 transition-colors hover:bg-primary/10">
          <div className="flex items-center gap-3">
            <FileText className="h-6 w-6 text-primary" />
            <span className="font-medium">{uploadedFileName}</span>
          </div>
          <Button variant="outline">Replace File</Button>
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`flex cursor-pointer flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed p-12 text-center transition-colors
        ${isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}
    >
      <input {...getInputProps()} />
      <div className="rounded-full border border-dashed bg-background p-4">
        <UploadCloud className="h-8 w-8 text-muted-foreground" />
      </div>
      {isUploading ? (
        <p>Processing file...</p>
      ) : isDragActive ? (
        <p className="font-semibold text-primary">Drop the file here ...</p>
      ) : (
        <div>
          <p className="font-semibold">Drag & drop a document here, or click to select</p>
          <p className="text-sm text-muted-foreground">Supported formats: TXT, MD, PDF, DOCX, CSV, etc.</p>
        </div>
      )}
    </div>
  );
}
