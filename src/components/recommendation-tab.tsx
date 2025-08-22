'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ShoppingBag, User, Sparkles } from "lucide-react";
import { runRecommendations } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from './ui/skeleton';

interface RecommendationTabProps {
  documentation: { content: string; name: string } | null;
}

export default function RecommendationTab({ documentation }: RecommendationTabProps) {
  const [preferences, setPreferences] = useState('');
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!documentation || !preferences.trim()) {
        toast({
            title: "Missing Information",
            description: "Please provide customer preferences to generate recommendations.",
            variant: "destructive"
        });
        return;
    }
    setIsLoading(true);
    setRecommendations(null);
    const result = await runRecommendations(documentation.content, preferences);
    setIsLoading(false);

    if (result.success && result.data) {
      setRecommendations(result.data.recommendations);
    } else {
      toast({
        title: "Generation Failed",
        description: result.error,
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>3. Recommendation Interface</CardTitle>
        <CardDescription>
          Generate tailored product suggestions based on purchase history and customer preferences.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid gap-3">
          <label htmlFor="preferences" className="flex items-center gap-2 font-medium text-sm">
            <User className="h-5 w-5 text-primary" />
            <span>Customer Preferences</span>
          </label>
          <Textarea
            id="preferences"
            placeholder="e.g., 'Loves outdoor gear, prefers sustainable materials, budget-conscious...'"
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            rows={4}
            disabled={!documentation}
          />
        </div>
        <Button onClick={handleGenerate} disabled={!documentation || isLoading} className="w-full md:w-auto justify-self-start">
          {isLoading ? "Generating..." : "Get Recommendations"}
        </Button>
        
        {isLoading && (
            <Card>
                <CardHeader className="flex flex-row items-center gap-3">
                    <Sparkles className="h-6 w-6 text-accent animate-pulse" />
                    <CardTitle>Personalized Recommendations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </CardContent>
            </Card>
        )}
        
        {recommendations && (
          <Card className="bg-accent/10 border-accent">
            <CardHeader className="flex flex-row items-center gap-3">
              <ShoppingBag className="h-6 w-6 text-accent" />
              <CardTitle>Product Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-foreground whitespace-pre-wrap">
              {recommendations}
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
