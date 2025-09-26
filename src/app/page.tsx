import { BmiCalculator } from '@/components/bmi-calculator';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-6xl">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary tracking-tight">
            Smart BMI Analyzer
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate your Body Mass Index, visualize your category, and get personalized health insights powered by AI.
          </p>
        </header>
        <BmiCalculator />
      </div>
    </main>
  );
}
