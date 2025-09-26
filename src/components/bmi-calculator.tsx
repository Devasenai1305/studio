'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Scale, Weight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BmiResult } from '@/components/bmi-result';
import { generateHealthImplication } from '@/ai/flows/generate-health-implication';
import { getBmiCategory, type BmiCategory, type BmiCategoryName } from '@/lib/constants';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  height_cm: z.coerce.number().optional(),
  weight_kg: z.coerce.number().optional(),
  height_ft: z.coerce.number().optional(),
  height_in: z.coerce.number().optional(),
  weight_lb: z.coerce.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function BmiCalculator() {
  const [unit, setUnit] = React.useState<'metric' | 'imperial'>('metric');
  const [bmi, setBmi] = React.useState<number | null>(null);
  const [category, setCategory] = React.useState<BmiCategory | null>(null);
  const [healthImplication, setHealthImplication] = React.useState<string | null>(null);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      height_cm: undefined,
      weight_kg: undefined,
      height_ft: undefined,
      height_in: undefined,
      weight_lb: undefined,
    },
  });

  const calculateBmi = React.useCallback((values: FormValues) => {
    let newBmi: number | null = null;
    if (unit === 'metric') {
      const { height_cm, weight_kg } = values;
      if (height_cm && weight_kg && height_cm > 0 && weight_kg > 0) {
        const height_m = height_cm / 100;
        newBmi = weight_kg / (height_m * height_m);
      }
    } else {
      const { height_ft, height_in, weight_lb } = values;
      if (height_ft && weight_lb && height_ft > 0 && weight_lb > 0) {
        const total_height_in = (height_ft * 12) + (height_in || 0);
        newBmi = (weight_lb / (total_height_in * total_height_in)) * 703;
      }
    }

    setBmi(newBmi);
    const newCategory = newBmi ? getBmiCategory(newBmi) : null;
    
    if (newCategory && newCategory.name !== category?.name) {
      setCategory(newCategory);
    } else if (!newBmi) {
      setCategory(null);
    }
  }, [unit, category?.name]);

  const handleUnitChange = (newUnit: 'metric' | 'imperial') => {
    setUnit(newUnit);
    form.reset({
      height_cm: undefined,
      weight_kg: undefined,
      height_ft: undefined,
      height_in: undefined,
      weight_lb: undefined,
    });
    setBmi(null);
    setCategory(null);
    setHealthImplication(null);
  };
  
  React.useEffect(() => {
    const subscription = form.watch((values) => {
      calculateBmi(values);
    });
    return () => subscription.unsubscribe();
  }, [form, calculateBmi]);

  React.useEffect(() => {
    if (category) {
      setIsGenerating(true);
      setHealthImplication(null);
      generateHealthImplication({ bmiCategory: category.name as BmiCategoryName })
        .then((result) => {
          setHealthImplication(result.healthImplication);
        })
        .catch(() => {
          toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to generate health implication. Please try again.",
          });
        })
        .finally(() => {
          setIsGenerating(false);
        });
    } else {
      setHealthImplication(null);
    }
  }, [category, toast]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Enter Your Details</CardTitle>
          <Form {...form}>
            <RadioGroup
              value={unit}
              onValueChange={handleUnitChange}
              className="flex items-center space-x-4 pt-4"
            >
              <FormItem className="flex items-center space-x-2 space-y-0">
                <RadioGroupItem value="metric" id="metric" />
                <FormLabel htmlFor="metric" className="font-normal cursor-pointer">Metric</FormLabel>
              </FormItem>
              <FormItem className="flex items-center space-x-2 space-y-0">
                <RadioGroupItem value="imperial" id="imperial" />
                <FormLabel htmlFor="imperial" className="font-normal cursor-pointer">Imperial</FormLabel>
              </FormItem>
            </RadioGroup>
          </Form>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form className="space-y-6">
              {unit === 'metric' ? (
                <>
                  <FormField
                    control={form.control}
                    name="height_cm"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Height</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Scale className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="e.g. 175" {...field} type="number" className="pl-10" value={field.value ?? ''} />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">cm</span>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="weight_kg"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Weight</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Weight className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="e.g. 70" {...field} type="number" className="pl-10" value={field.value ?? ''} />
                             <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">kg</span>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              ) : (
                <>
                  <FormItem>
                    <FormLabel>Height</FormLabel>
                    <div className="flex gap-4">
                      <FormField
                        control={form.control}
                        name="height_ft"
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <div className="relative">
                               <Scale className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input placeholder="e.g. 5" {...field} type="number" className="pl-10" value={field.value ?? ''} />
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">ft</span>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="height_in"
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <div className="relative">
                                <Input placeholder="e.g. 9" {...field} type="number" value={field.value ?? ''} />
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">in</span>
                              </div>
                            </FormControl>
                             <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </FormItem>
                  <FormField
                    control={form.control}
                    name="weight_lb"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Weight</FormLabel>
                        <FormControl>
                          <div className="relative">
                             <Weight className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="e.g. 155" {...field} type="number" className="pl-10" value={field.value ?? ''} />
                             <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">lb</span>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <BmiResult 
        bmi={bmi}
        category={category}
        healthImplication={healthImplication}
        isGenerating={isGenerating}
      />
    </div>
  );
}
