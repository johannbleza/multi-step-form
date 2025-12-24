"use client";

import { useState } from "react";
import { MultiStepForm } from "@/components/multi-step-form";
import { Intro } from "@/components/intro";
import { homeSellerFormConfig } from "@/config/home-seller-form";
import { homeCash4MeConfig } from "@/config/homecash4me";

export default function Page() {
  const [showForm, setShowForm] = useState(false);

  return (
    <main className="min-h-screen bg-linear-to-b from-background to-muted/30 flex items-center justify-center py-8 px-4 sm:py-12">
      <div className="w-full max-w-4xl">
        {!showForm ? (
          <Intro
            title="We are looking to buy near your area"
            subtitle="1,435,818 Assisted Homeowners and Counting"
            buttonText="Get Started"
            onGetStarted={() => setShowForm(true)}
          />
        ) : (
          <MultiStepForm config={homeCash4MeConfig} />
        )}
      </div>
    </main>
  );
}
