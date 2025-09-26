"use client";

import dynamic from 'next/dynamic';

const BmiCalculator = dynamic(() => import('@/components/bmi-calculator'), {
  ssr: false,
  loading: () => <div className="w-full h-96 bg-muted rounded-lg animate-pulse" />,
});

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-2xl space-y-8">
        <header className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            BMI Insights
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Calculate your Body Mass Index and visualize where you stand.
          </p>
        </header>
        <BmiCalculator />
      </div>
    </main>
  );
}
