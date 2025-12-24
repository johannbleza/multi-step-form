"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Loader2Icon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  type FormData,
  formSchema,
  TOTAL_STEPS,
  PROPERTY_TYPES,
  CONTACT_METHODS,
  TIMELINE_OPTIONS,
} from "@/types/form";
import { cn } from "@/lib/utils";

// Default form values
const defaultValues: Partial<FormData> = {
  fullName: "",
  email: "",
  propertyType: undefined,
  propertyAddress: "",
  isPrimaryResidence: undefined,
  contactMethods: [],
  sellTimeline: undefined,
  agreedToTerms: false,
};

export function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues,
    mode: "onChange",
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = form;

  const formData = watch();

  // Validate current step before proceeding
  const validateStep = async (step: number): Promise<boolean> => {
    switch (step) {
      case 1:
        return await trigger("fullName");
      case 2:
        return await trigger("email");
      case 3:
        return await trigger("propertyType");
      case 4:
        return await trigger("propertyAddress");
      case 5:
        return await trigger("isPrimaryResidence");
      case 6:
        return await trigger("contactMethods");
      case 7:
        return await trigger("sellTimeline");
      case 8:
        return await trigger("agreedToTerms");
      default:
        return true;
    }
  };

  // Check if current step is valid (for disabling Next button)
  const isStepValid = (): boolean => {
    switch (currentStep) {
      case 1:
        return (formData.fullName?.length ?? 0) >= 2;
      case 2:
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email || "");
      case 3:
        return !!formData.propertyType;
      case 4:
        return (formData.propertyAddress?.length ?? 0) >= 5;
      case 5:
        return formData.isPrimaryResidence !== undefined;
      case 6:
        return (formData.contactMethods?.length ?? 0) > 0;
      case 7:
        return !!formData.sellTimeline;
      case 8:
        return formData.agreedToTerms === true;
      default:
        return true;
    }
  };

  const handleNext = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid && currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Form submitted:", data);

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  // Handle contact method toggle
  const toggleContactMethod = (method: "email" | "phone" | "text" | "mail") => {
    const current = formData.contactMethods || [];
    if (current.includes(method)) {
      setValue(
        "contactMethods",
        current.filter((m) => m !== method),
        { shouldValidate: true }
      );
    } else {
      setValue("contactMethods", [...current, method], { shouldValidate: true });
    }
  };

  // Success screen
  if (isSubmitted) {
    return (
      <div className="w-full max-w-lg mx-auto px-4">
        <div className="flex flex-col items-center text-center space-y-6 py-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-in zoom-in duration-300">
            <CheckIcon className="w-10 h-10 text-green-600" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Thank You!</h2>
            <p className="text-muted-foreground text-lg max-w-md">
              We&apos;ve received your information and will be in touch soon to discuss selling your property.
            </p>
          </div>
          <Button
            onClick={() => {
              setIsSubmitted(false);
              setCurrentStep(1);
              form.reset(defaultValues);
            }}
            variant="outline"
            className="mt-4"
          >
            Start Over
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto px-4">
      {/* Progress Section - Step Indicators */}
      <div className="mb-10">
        <div className="relative flex items-center justify-between">
          {/* Connecting line (background) */}
          <div className="absolute left-0 right-0 top-5 h-0.5 bg-border" />

          {/* Connecting line (progress) */}
          <div
            className="absolute left-0 top-5 h-0.5 bg-primary transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (TOTAL_STEPS - 1)) * 100}%` }}
          />

          {/* Step circles */}
          {Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map((step) => (
            <div key={step} className="relative z-10 flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-300",
                  step < currentStep
                    ? "bg-primary border-primary text-primary-foreground"
                    : step === currentStep
                    ? "bg-background border-primary text-primary"
                    : "bg-background border-border text-muted-foreground"
                )}
              >
                {step < currentStep ? (
                  <CheckIcon className="w-5 h-5" />
                ) : (
                  step
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Step label */}
        <p className="text-center text-sm text-muted-foreground mt-4">
          Step {currentStep} of {TOTAL_STEPS}
        </p>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Step 1: Full Name */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold">
                What&apos;s your full name?
              </h2>
              <p className="text-muted-foreground">
                Let&apos;s start with your name so we know who we&apos;re talking to.
              </p>
            </div>

            <div className="space-y-2">
              <Input
                id="fullName"
                placeholder="Enter your full name"
                className="h-14 text-lg text-center"
                autoFocus
                {...register("fullName")}
                aria-invalid={!!errors.fullName}
              />
              {errors.fullName && (
                <p className="text-sm text-destructive text-center">
                  {errors.fullName.message}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Step 2: Email */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold">
                What&apos;s your email address?
              </h2>
              <p className="text-muted-foreground">
                We&apos;ll use this to send you updates about your property inquiry.
              </p>
            </div>

            <div className="space-y-2">
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="h-14 text-lg text-center"
                autoFocus
                {...register("email")}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className="text-sm text-destructive text-center">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Property Type */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold">
                What type of property are you selling?
              </h2>
              <p className="text-muted-foreground">
                Select the option that best describes your property.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {PROPERTY_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() =>
                    setValue("propertyType", type.value, { shouldValidate: true })
                  }
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200",
                    "hover:border-primary/50 hover:bg-primary/5",
                    formData.propertyType === type.value
                      ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                      : "border-border"
                  )}
                >
                  <span className="text-2xl">{type.icon}</span>
                  <span className="font-medium">{type.label}</span>
                </button>
              ))}
            </div>
            {errors.propertyType && (
              <p className="text-sm text-destructive text-center">
                {errors.propertyType.message}
              </p>
            )}
          </div>
        )}

        {/* Step 4: Property Address */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold">
                What&apos;s your property address?
              </h2>
              <p className="text-muted-foreground">
                Enter the address of the property you&apos;re looking to sell.
              </p>
            </div>

            <div className="space-y-2">
              <Input
                id="propertyAddress"
                placeholder="123 Main St, City, State 12345"
                className="h-14 text-lg text-center"
                autoFocus
                {...register("propertyAddress")}
                aria-invalid={!!errors.propertyAddress}
              />
              {errors.propertyAddress && (
                <p className="text-sm text-destructive text-center">
                  {errors.propertyAddress.message}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Step 5: Primary Residence */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold">
                Is this your primary residence?
              </h2>
              <p className="text-muted-foreground">
                Let us know if you currently live in this property.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() =>
                  setValue("isPrimaryResidence", true, { shouldValidate: true })
                }
                className={cn(
                  "flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 transition-all duration-200",
                  "hover:border-primary/50 hover:bg-primary/5",
                  formData.isPrimaryResidence === true
                    ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                    : "border-border"
                )}
              >
                <span className="text-4xl">✓</span>
                <span className="text-xl font-semibold">Yes</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setValue("isPrimaryResidence", false, { shouldValidate: true })
                }
                className={cn(
                  "flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 transition-all duration-200",
                  "hover:border-primary/50 hover:bg-primary/5",
                  formData.isPrimaryResidence === false
                    ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                    : "border-border"
                )}
              >
                <span className="text-4xl">✗</span>
                <span className="text-xl font-semibold">No</span>
              </button>
            </div>
            {errors.isPrimaryResidence && (
              <p className="text-sm text-destructive text-center">
                {errors.isPrimaryResidence.message}
              </p>
            )}
          </div>
        )}

        {/* Step 6: Contact Methods */}
        {currentStep === 6 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold">
                How would you like us to contact you?
              </h2>
              <p className="text-muted-foreground">
                Select all the ways you&apos;d prefer to hear from us.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {CONTACT_METHODS.map((method) => {
                const isSelected = formData.contactMethods?.includes(method.value);
                return (
                  <button
                    key={method.value}
                    type="button"
                    onClick={() => toggleContactMethod(method.value)}
                    className={cn(
                      "flex flex-col items-center justify-center gap-2 p-4 sm:p-6 rounded-xl border-2 transition-all duration-200 relative",
                      "hover:border-primary/50 hover:bg-primary/5",
                      isSelected
                        ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                        : "border-border"
                    )}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                        <CheckIcon className="w-3 h-3 text-primary-foreground" />
                      </div>
                    )}
                    <span className="text-3xl">{method.icon}</span>
                    <span className="font-medium text-sm sm:text-base">
                      {method.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.contactMethods && (
              <p className="text-sm text-destructive text-center">
                {errors.contactMethods.message}
              </p>
            )}
          </div>
        )}

        {/* Step 7: Timeline */}
        {currentStep === 7 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold">
                When would you ideally like to sell?
              </h2>
              <p className="text-muted-foreground">
                This helps us understand your timeline better.
              </p>
            </div>

            <div className="flex justify-center">
              <Select
                value={formData.sellTimeline}
                onValueChange={(value) =>
                  setValue("sellTimeline", value as FormData["sellTimeline"], {
                    shouldValidate: true,
                  })
                }
              >
                <SelectTrigger className="h-16 text-lg w-full max-w-sm">
                  <SelectValue placeholder="Select your timeline" />
                </SelectTrigger>
                <SelectContent>
                  {TIMELINE_OPTIONS.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="text-lg py-4"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {errors.sellTimeline && (
              <p className="text-sm text-destructive text-center">
                {errors.sellTimeline.message}
              </p>
            )}
          </div>
        )}

        {/* Step 8: Review */}
        {currentStep === 8 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold">
                Review your information
              </h2>
              <p className="text-muted-foreground">
                Please confirm everything looks correct before submitting.
              </p>
            </div>

            <div className="space-y-3">
              <ReviewItem
                label="Full Name"
                value={formData.fullName}
                onEdit={() => setCurrentStep(1)}
              />
              <ReviewItem
                label="Email"
                value={formData.email}
                onEdit={() => setCurrentStep(2)}
              />
              <ReviewItem
                label="Property Type"
                value={
                  PROPERTY_TYPES.find((t) => t.value === formData.propertyType)
                    ?.label || ""
                }
                onEdit={() => setCurrentStep(3)}
              />
              <ReviewItem
                label="Property Address"
                value={formData.propertyAddress}
                onEdit={() => setCurrentStep(4)}
              />
              <ReviewItem
                label="Primary Residence"
                value={formData.isPrimaryResidence ? "Yes" : "No"}
                onEdit={() => setCurrentStep(5)}
              />
              <ReviewItem
                label="Contact Methods"
                value={
                  formData.contactMethods
                    ?.map(
                      (m) =>
                        CONTACT_METHODS.find((cm) => cm.value === m)?.label
                    )
                    .join(", ") || ""
                }
                onEdit={() => setCurrentStep(6)}
              />
              <ReviewItem
                label="Sell Timeline"
                value={
                  TIMELINE_OPTIONS.find((t) => t.value === formData.sellTimeline)
                    ?.label || ""
                }
                onEdit={() => setCurrentStep(7)}
              />
            </div>

            {/* Terms and Conditions Checkbox */}
            <div className="pt-4 border-t">
              <label className="flex items-start space-x-3 cursor-pointer">
                <Checkbox
                  id="agreedToTerms"
                  checked={formData.agreedToTerms === true}
                  onCheckedChange={(checked) => {
                    setValue("agreedToTerms", checked === true, { shouldValidate: true });
                  }}
                  className="mt-0.5"
                />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  I agree to the Terms of Service and Privacy Policy. I consent to being contacted about my property inquiry.
                </p>
              </label>
              {errors.agreedToTerms && (
                <p className="text-sm text-destructive mt-2">
                  {errors.agreedToTerms.message}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between gap-4 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="h-12 px-6"
          >
            <ChevronLeftIcon className="w-4 h-4 mr-2" />
            Back
          </Button>

          {currentStep < TOTAL_STEPS ? (
            <Button
              type="button"
              onClick={handleNext}
              disabled={!isStepValid()}
              className="h-12 px-6 flex-1 sm:flex-none sm:min-w-[140px]"
            >
              Continue
              <ChevronRightIcon className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={isSubmitting || !isStepValid()}
              className="h-12 px-8 flex-1 sm:flex-none sm:min-w-[140px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2Icon className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit"
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

// Review item component
function ReviewItem({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string | undefined;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/30">
      <div className="space-y-0.5 flex-1 min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium truncate">{value || "—"}</p>
      </div>
      <Button type="button" variant="ghost" size="sm" onClick={onEdit} className="ml-2 shrink-0">
        Edit
      </Button>
    </div>
  );
}
