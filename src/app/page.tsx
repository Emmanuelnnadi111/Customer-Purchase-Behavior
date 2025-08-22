'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FileUploader from '@/components/file-uploader';
import PurchaseAnalysisTab from '@/components/purchase-analysis-tab';
import RecommendationTab from '@/components/recommendation-tab';
import ReportTab from '@/components/report-tab';
import SalesTrendsTab from '@/components/sales-trends-tab';
import type { AnalyzePurchaseBehaviorOutput } from '@/ai/schemas/analyze-purchase-behavior';

export default function DashboardPage() {
  const [documentation, setDocumentation] = useState<{ content: string; name: string; dataUri: string } | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalyzePurchaseBehaviorOutput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('analysis');

  const handleFileUploaded = (file: { content: string; name: string; dataUri: string }) => {
    setDocumentation(file);
    setAnalysisResult(null); // Reset previous results
    setActiveTab('analysis'); // Switch to analysis tab on new upload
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
                Upload your sales or technical documentation. The system will analyze it to provide insights and recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FileUploader onFileUploaded={handleFileUploaded} uploadedFileName={documentation?.name} />
            </CardContent>
          </Card>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="no-print grid w-full grid-cols-4">
              <TabsTrigger value="analysis" disabled={!documentation}>Purchase Analysis</TabsTrigger>
              <TabsTrigger value="recommendations" disabled={!documentation}>Recommendations</TabsTrigger>
              <TabsTrigger value="sales-trends" disabled={!documentation || !documentation.name.endsWith('.csv')}>Sales Trends</TabsTrigger>
              <TabsTrigger value="report" disabled={!analysisResult}>Automated Report</TabsTrigger>
            </TabsList>
            
            <TabsContent value="analysis" className={activeTab !== 'analysis' ? 'no-print' : ''}>
              <PurchaseAnalysisTab
                documentation={documentation}
                onAnalysisComplete={(result) => {
                  setAnalysisResult(result);
                  setActiveTab('report');
                }}
                isAnalyzing={isAnalyzing}
                setIsAnalyzing={setIsAnalyzing}
                analysisResult={analysisResult}
              />
            </TabsContent>
            
            <TabsContent value="recommendations" className={activeTab !== 'recommendations' ? 'no-print' : ''}>
              <RecommendationTab documentation={documentation} />
            </TabsContent>

            <TabsContent value="sales-trends" className={activeTab !== 'sales-trends' ? 'no-print' : ''}>
              <SalesTrendsTab documentation={documentation} />
            </TabsContent>
            
            <TabsContent value="report" className={activeTab !== 'report' ? 'no-print' : ''}>
                <ReportTab analysisResult={analysisResult} documentation={documentation} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
