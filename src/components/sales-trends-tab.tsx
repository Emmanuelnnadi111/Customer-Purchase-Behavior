'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, TrendingUp, Lightbulb } from "lucide-react";
import { runSalesTrendsAnalysis } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { SalesTrendsOutput } from '@/ai/schemas/analyze-sales-trends';
import { Skeleton } from './ui/skeleton';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, CartesianGrid, XAxis, YAxis, BarChart as RechartsBarChart } from 'recharts';

interface SalesTrendsTabProps {
  documentation: { content: string; name:string } | null;
}

const chartConfig = {
    sales: {
      label: "Sales",
      color: "hsl(var(--primary))",
    },
};

export default function SalesTrendsTab({ documentation }: SalesTrendsTabProps) {
  const [trends, setTrends] = useState<SalesTrendsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!documentation) return;
    setIsLoading(true);
    setTrends(null);
    const result = await runSalesTrendsAnalysis(documentation.content);
    setIsLoading(false);

    if (result.success && result.data) {
      setTrends(result.data);
      toast({
        title: "Sales Trend Analysis Complete",
        description: "The sales trends have been analyzed.",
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
    if (isLoading) {
      return (
        <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-64 w-full" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/3" />
                </CardHeader>
                <CardContent className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </CardContent>
            </Card>
        </div>
      );
    }
    
    if (trends) {
      return (
        <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Sales Over Time</CardTitle>
                    <CardDescription>A chart showing total sales per day.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                        <RechartsBarChart data={trends.trends}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} />
                            <YAxis />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
                        </RechartsBarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center gap-3">
                    <TrendingUp className="h-6 w-6 text-primary" />
                    <CardTitle>Trend Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{trends.analysis}</p>
                </CardContent>
            </Card>
        </div>
      );
    }

    return (
        <div className="text-center text-muted-foreground p-8 border border-dashed rounded-lg">
          <Lightbulb className="mx-auto h-12 w-12 mb-4" />
          <h3 className="text-lg font-semibold text-foreground">Analyze Sales Trends</h3>
          <p>Upload a CSV with sales data and click the button to visualize trends.</p>
        </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-start">
            <div>
                <CardTitle className="flex items-center gap-2">
                    <BarChart className="h-6 w-6" />
                    Sales Trend Analysis
                </CardTitle>
                <CardDescription>
                  Analyze sales data from a CSV file to identify historical patterns and trends. 
                  Please ensure your CSV has 'date' and 'amount' columns.
                </CardDescription>
            </div>
            <Button onClick={handleAnalyze} disabled={!documentation || !documentation.name.endsWith('.csv') || isLoading} className="w-full md:w-auto">
              {isLoading ? "Analyzing..." : "Analyze Sales Trends"}
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
