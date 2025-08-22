'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Bot, TrendingUp } from "lucide-react";
import { runAnalysis } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { AnalyzePurchaseBehaviorOutput } from "@/ai/schemas/analyze-purchase-behavior";
import { Skeleton } from "./ui/skeleton";

interface PurchaseAnalysisTabProps {
  documentation: { dataUri: string; name: string } | null;
  onAnalysisComplete: (result: AnalyzePurchaseBehaviorOutput) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  analysisResult: AnalyzePurchaseBehaviorOutput | null;
}

export default function PurchaseAnalysisTab({ documentation, onAnalysisComplete, isAnalyzing, setIsAnalyzing, analysisResult }: PurchaseAnalysisTabProps) {
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!documentation) return;
    setIsAnalyzing(true);
    const result = await runAnalysis(documentation.dataUri);
    setIsAnalyzing(false);

    if (result.success && result.data) {
      onAnalysisComplete(result.data);
      toast({
        title: "Analysis Complete",
        description: "The analysis has been successfully generated.",
      });
    } else {
      toast({
        title: "Analysis Failed",
        description: result.error,
        variant: "destructive",
      });
    }
  };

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

    return (
        <div className="text-center text-muted-foreground p-8 border border-dashed rounded-lg">
          <Lightbulb className="mx-auto h-12 w-12 mb-4" />
          <h3 className="text-lg font-semibold text-foreground">Ready to uncover insights?</h3>
          <p>Click the button above to start the analysis of your document.</p>
        </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-start">
            <div>
                <CardTitle>2. AI Purchase Analysis</CardTitle>
                <CardDescription>
                  Identifies customer purchase behaviors and provides data-driven strategies.
                </CardDescription>
            </div>
            <Button onClick={handleAnalyze} disabled={!documentation || isAnalyzing} className="w-full md:w-auto">
              {isAnalyzing ? "Analyzing..." : "Run Analysis"}
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
