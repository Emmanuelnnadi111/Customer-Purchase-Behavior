'use client';

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Bot, TrendingUp, Download } from "lucide-react";
import type { AnalyzePurchaseBehaviorOutput } from "@/ai/schemas/analyze-purchase-behavior";

interface ReportTabProps {
    analysisResult: AnalyzePurchaseBehaviorOutput | null;
    documentation: { name: string } | null;
}

export default function ReportTab({ analysisResult, documentation }: ReportTabProps) {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (!analysisResult || !documentation) {
    return (
        <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
                <FileText className="mx-auto h-12 w-12 mb-4" />
                <h3 className="text-lg font-semibold text-foreground">No report to display</h3>
                <p>Please run the purchase analysis first to generate a report.</p>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card id="report-content">
      <CardHeader>
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-start">
            <div>
                <CardTitle>4. Automated Insights Report</CardTitle>
                <CardDescription>
                  A summary of the analysis for document: <span className="font-semibold text-primary">{documentation.name}</span>
                </CardDescription>
            </div>
            <Button onClick={handlePrint} variant="outline" className="no-print w-full md:w-auto">
                <Download className="mr-2 h-4 w-4" />
                Print / Save as PDF
            </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <section>
          <div className="flex items-center gap-3 mb-4">
            <Bot className="h-6 w-6 text-primary" />
            <h3 className="text-xl font-semibold">Purchase Behavior Analysis</h3>
          </div>
          <div className="p-4 border rounded-lg bg-background text-sm text-foreground whitespace-pre-wrap">
            {analysisResult.analysis}
          </div>
        </section>
        <section>
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h3 className="text-xl font-semibold">Strategic Revenue Suggestions</h3>
          </div>
          <div className="p-4 border rounded-lg bg-background text-sm text-foreground whitespace-pre-wrap">
            {analysisResult.suggestions}
          </div>
        </section>
      </CardContent>
      <CardFooter>
          <p className="text-xs text-muted-foreground">This report was automatically generated on {currentDate}. For more detailed recommendations, please use the Recommendations tab.</p>
      </CardFooter>
    </Card>
  );
}
