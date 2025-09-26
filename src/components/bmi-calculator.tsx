"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Ruler, Weight } from 'lucide-react';

import type { BmiResult } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import BmiChart from './bmi-chart';

const formSchema = z.object({
  weight: z.coerce
    .number({ invalid_type_error: 'Please enter a number.' })
    .positive({ message: 'Weight must be a positive number.' })
    .min(1, { message: 'Weight is required.' }),
  height: z.coerce
    .number({ invalid_type_error: 'Please enter a number.' })
    .positive({ message: 'Height must be a positive number.' })
    .min(0.5, { message: 'Height must be at least 0.5m.' })
    .max(3, { message: 'Height cannot exceed 3m.' }),
});

const getBmiCategory = (bmi: number): BmiResult['category'] => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

const categoryInfo: Record<
  BmiResult['category'],
  { color: string; description: string }
> = {
  Underweight: {
    color: 'hsl(var(--chart-1))',
    description: 'You may be underweight.',
  },
  Normal: {
    color: 'hsl(var(--chart-2))',
    description: 'You are in a healthy weight range. Keep it up!',
  },
  Overweight: {
    color: 'hsl(var(--chart-3))',
    description: 'You may be overweight.',
  },
  Obese: {
    color: 'hsl(var(--chart-4))',
    description: 'It is recommended to consult a doctor for your health.',
  },
};

export default function BmiCalculator() {
  const [bmiResult, setBmiResult] = useState<BmiResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      weight: undefined,
      height: undefined,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const { weight, height } = values;
    const bmi = weight / (height * height);
    const category = getBmiCategory(bmi);
    setBmiResult({ bmi, category });
  }

  return (
    <>
      <Card className="w-full overflow-hidden shadow-lg">
        <CardHeader>
          <CardTitle>Enter Your Details</CardTitle>
          <CardDescription>
            Provide your weight and height to get your BMI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Weight className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="number"
                            placeholder="e.g., 70"
                            {...field}
                            className="pl-10"
                            step="0.1"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Height (m)</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Ruler className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="number"
                            placeholder="e.g., 1.75"
                            {...field}
                            className="pl-10"
                            step="0.01"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={form.formState.isSubmitting}
              >
                Calculate BMI
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {bmiResult && (
        <div className="pt-8">
          <Card className="w-full animate-in fade-in-0 duration-500">
            <CardHeader className="items-center text-center">
              <CardTitle className="text-2xl">Your Result</CardTitle>
              <CardDescription>
                {categoryInfo[bmiResult.category].description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="flex flex-col items-center justify-center gap-2">
                <div
                  className="text-7xl font-bold tracking-tighter"
                  style={{ color: categoryInfo[bmiResult.category].color }}
                >
                  {bmiResult.bmi.toFixed(2)}
                </div>
                <div
                  className="text-2xl font-semibold"
                  style={{ color: categoryInfo[bmiResult.category].color }}
                >
                  {bmiResult.category}
                </div>
              </div>
              <BmiChart
                userBmi={bmiResult.bmi}
                userCategory={bmiResult.category}
              />
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
