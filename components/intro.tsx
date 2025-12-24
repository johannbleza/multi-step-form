"use client";

import { Button } from "@/components/ui/button";

interface IntroProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  onGetStarted: () => void;
}

export function Intro({
  title = "Welcome",
  subtitle = "Get started with your journey",
  buttonText = "Get Started",
  onGetStarted,
}: IntroProps) {
  return (
    <div className="w-full px-4">
      <div className="flex flex-col items-center text-center space-y-8 py-12">
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            {title}
          </h1>
        </div>
        <Button
          onClick={onGetStarted}
          size="lg"
          className="h-14 px-8 text-base font-semibold"
        >
          {buttonText}
        </Button>
        <p className="text-muted-foreground text-lg sm:text-xl">{subtitle}</p>
      </div>
    </div>
  );
}
