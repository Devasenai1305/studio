"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BmiChart } from "@/components/bmi-chart";
import { type BmiCategory } from "@/lib/constants";
import { Bot } from "lucide-react";

interface BmiResultProps {
  bmi: number | null;
  category: BmiCategory | null;
  healthImplication: string | null;
  isGenerating: boolean;
}

export function BmiResult({ bmi, category, healthImplication, isGenerating }: BmiResultProps) {
  const CategoryIcon = category?.icon;

  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <CardTitle>Your Result</CardTitle>
        <CardDescription>
          Here's a breakdown of your Body Mass Index.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center space-y-6 pt-2 h-full">
        {bmi !== null && category ? (
          <div className="w-full text-center space-y-6">
            <BmiChart bmi={bmi} />
            <div className="flex flex-col items-center justify-center gap-2">
              <p className="text-6xl font-bold text-primary">{bmi.toFixed(1)}</p>
              <Badge className={category.badgeClass}>
                {CategoryIcon && <CategoryIcon className="h-4 w-4 mr-2" />}
                {category.name}
              </Badge>
            </div>
            <div className="text-left w-full p-4 bg-muted/50 rounded-lg">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <Bot className="h-5 w-5 text-accent" />
                AI Health Insight
              </h3>
              {isGenerating && (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              )}
              {healthImplication && (
                <p className="text-sm text-muted-foreground animate-in fade-in duration-500">
                  {healthImplication}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground py-16">
            <p>Your BMI results will appear here.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
