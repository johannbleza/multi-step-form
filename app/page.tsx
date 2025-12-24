import { MultiStepForm } from "@/components/multi-step-form";
import { homeSellerFormConfig } from "@/config/home-seller-form";
import { homeCash4MeConfig } from "@/config/homecash4me";

export default function Page() {
  return (
    <main className="min-h-screen bg-linear-to-b from-background to-muted/30 flex items-center justify-center py-8 px-4 sm:py-12">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          {/* <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            Sell Your Home
          </h1>
          <p className="text-muted-foreground">Get a free property evaluation in minutes</p> */}
        </div>
        <MultiStepForm config={homeCash4MeConfig} />
      </div>
    </main>
  );
}
