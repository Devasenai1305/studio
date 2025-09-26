import { type ChartConfig } from "@/components/ui/chart"
import { ArrowDownCircle, CheckCircle2, AlertTriangle, XCircle, type LucideIcon } from 'lucide-react';

export type BmiCategoryName = 'Underweight' | 'Normal weight' | 'Overweight' | 'Obesity';

export type BmiCategory = {
  name: BmiCategoryName;
  range: [number, number];
  color: string;
  icon: LucideIcon;
  badgeClass: string;
};

export const BMI_CATEGORIES: BmiCategory[] = [
  { name: 'Underweight', range: [0, 18.5], color: 'hsl(var(--chart-1))', icon: ArrowDownCircle, badgeClass: 'bg-chart-1/20 text-chart-1 border-chart-1/30' },
  { name: 'Normal weight', range: [18.5, 25], color: 'hsl(var(--chart-2))', icon: CheckCircle2, badgeClass: 'bg-chart-2/20 text-chart-2 border-chart-2/30' },
  { name: 'Overweight', range: [25, 30], color: 'hsl(var(--chart-3))', icon: AlertTriangle, badgeClass: 'bg-chart-3/20 text-chart-3 border-chart-3/30' },
  { name: 'Obesity', range: [30, Infinity], color: 'hsl(var(--chart-4))', icon: XCircle, badgeClass: 'bg-chart-4/20 text-chart-4 border-chart-4/30' },
];

export const BMI_CHART_CONFIG = {
  underweight: { label: 'Underweight', color: 'hsl(var(--chart-1))' },
  normal: { label: 'Normal', color: 'hsl(var(--chart-2))' },
  overweight: { label: 'Overweight', color: 'hsl(var(--chart-3))' },
  obesity: { label: 'Obesity', color: 'hsl(var(--chart-4))' },
} satisfies ChartConfig;

export const BMI_CHART_DATA = [
  {
    name: 'BMI',
    underweight: 18.5,
    normal: 25 - 18.5,
    overweight: 30 - 25,
    obesity: 45 - 30, // Chart up to a BMI of 45 for visualization
  },
];

export function getBmiCategory(bmi: number): BmiCategory | undefined {
  return BMI_CATEGORIES.find(({ range }) => bmi >= range[0] && bmi < range[1]);
}
