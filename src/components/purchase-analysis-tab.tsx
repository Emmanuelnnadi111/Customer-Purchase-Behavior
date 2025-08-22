'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Bot, TrendingUp, UploadCloud } from "lucide-react";
import type { AnalyzePurchaseBehaviorOutput } from "@/ai/schemas/analyze-purchase-behavior";
import { Skeleton } from "./ui/skeleton";

interface PurchaseAnalysisTabProps {
  documentation: { dataUri: string; name: string } | null;
  isAnalyzing: boolean;
  analysisResult: AnalyzePurchaseBehaviorOutput | null;
}

export default function PurchaseAnalysisTab({ documentation, isAnalyzing, analysisResult }: PurchaseAnalysisTabProps) {
  const renderContent = () => {
    if (isAnalyzing) {
      return (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center gap-3">
              <Bot className="h-6 w-6 text-primary" />
              <CardTitle>AI Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-3">
              <TrendingUp className="h-6 w-6 text-primary" />
              <CardTitle>Strategic Suggestions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/6" />
            </CardContent>
          </Card>
        </div>
      );
    }
    
    if (analysisResult) {
      return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader className="flex flex-row items-center gap-3">
                    <Bot className="h-6 w-6 text-primary" />
                    <CardTitle>AI Analysis</CardTitle>
                </CardHeader>
                <CardContent className="whitespace-pre-wrap text-sm">
                    {analysisResult.analysis}
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center gap-3">
                    <TrendingUp className="h-6 w-6 text-primary" />
                    <CardTitle>Strategic Suggestions</CardTitle>
                </CardHeader>
                <CardContent className="whitespace-pre-wrap text-sm">
                    {analysisResult.suggestions}
                </CardContent>
            </Card>
        </div>
      );
    }

    if (!documentation) {
      return (
        <div className="text-center text-muted-foreground p-8 border border-dashed rounded-lg">
          <UploadCloud className="mx-auto h-12 w-12 mb-4" />
          <h3 className="text-lg font-semibold text-foreground">Ready to uncover insights?</h3>
          <p>Upload a document above to automatically start the analysis.</p>
        </div>
      );
    }

    return (
        <div className="text-center text-muted-foreground p-8 border border-dashed rounded-lg">
          <Lightbulb className="mx-auto h-12 w-12 mb-4" />
          <h3 className="text-lg font-semibold text-foreground">Awaiting Analysis</h3>
          <p>The analysis will appear here once it's complete.</p>
        </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>2. AI Purchase Analysis</CardTitle>
        <CardDescription>
          Identifies customer purchase behaviors and provides data-driven strategies automatically after you upload a document.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
