'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FileUploader from '@/components/file-uploader';
import PurchaseAnalysisTab from '@/components/purchase-analysis-tab';
import RecommendationTab from '@/components/recommendation-tab';
import ReportTab from '@/components/report-tab';
import SalesTrendsTab from '@/components/sales-trends-tab';
import type { AnalyzePurchaseBehaviorOutput } from '@/ai/schemas/analyze-purchase-behavior';
import { runAnalysis } from './actions';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const [documentation, setDocumentation] = useState<{ content: string; name: string; dataUri: string } | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalyzePurchaseBehaviorOutput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('analysis');
  const { toast } = useToast();

  useEffect(() => {
    if (documentation && !documentation.name.endsWith('.csv')) {
      const performAnalysis = async () => {
        setIsAnalyzing(true);
        setAnalysisResult(null);
        setActiveTab('analysis');
        const result = await runAnalysis(documentation.dataUri);
        setIsAnalyzing(false);

        if (result.success && result.data) {
          setAnalysisResult(result.data);
          toast({
            title: 'Analysis Complete',
            description: 'The analysis has been successfully generated.',
          });
        } else {
          toast({
            title: 'Analysis Failed',
            description: result.error,
            variant: 'destructive',
          });
        }
      };
      performAnalysis();
    }
  }, [documentation, toast]);

  const handleFileUploaded = (file: { content: string; name: string; dataUri: string }) => {
    setDocumentation(file);
    setAnalysisResult(null);
    if(file.name.endsWith('.csv')){
      setActiveTab('sales-trends');
    } else {
      setActiveTab('analysis');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="no-print sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-primary">Insightful Retail Guide</h1>
          <p className="text-muted-foreground">Your AI-powered assistant for customer behavior analysis</p>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="grid gap-8">
          <Card className="no-print">
            <CardHeader>
              <CardTitle>1. Import Documentation</CardTitle>
              <CardDescription>
                Upload your sales or technical documentation (TXT, MD, etc.) or a CSV file with sales data. The system will analyze it to provide insights.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FileUploader onFileUploaded={handleFileUploaded} uploadedFileName={documentation?.name} />
            </CardContent>
          </Card>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="no-print grid w-full grid-cols-4">
              <TabsTrigger value="analysis" disabled={!documentation || (documentation.name.endsWith('.csv'))}>Purchase Analysis</TabsTrigger>
              <TabsTrigger value="recommendations" disabled={!documentation || (documentation.name.endsWith('.csv'))}>Recommendations</TabsTrigger>
              <TabsTrigger value="sales-trends" disabled={!documentation || !documentation.name.endsWith('.csv')}>Sales Trends</TabsTrigger>
              <TabsTrigger value="report" disabled={!analysisResult}>Automated Report</TabsTrigger>
            </TabsList>
            
            <TabsContent value="analysis">
              <PurchaseAnalysisTab
                documentation={documentation}
                isAnalyzing={isAnalyzing}
                analysisResult={analysisResult}
              />
            </TabsContent>
            
            <TabsContent value="recommendations">
              <RecommendationTab documentation={documentation} />
            </TabsContent>

            <TabsContent value="sales-trends">
              <SalesTrendsTab documentation={documentation} />
            </TabsContent>
            
            <TabsContent value="report">
                <ReportTab analysisResult={analysisResult} documentation={documentation} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
