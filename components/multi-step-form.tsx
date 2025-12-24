"use client";

import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Loader2Icon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { StepRenderer } from "@/components/step-renderer";
import {
  type FormConfig,
  buildSchemaFromConfig,
  buildDefaultValuesFromConfig,
  isStepValid,
} from "@/types/form-config";

// ============================================
// COMPONENT PROPS
// ============================================

interface MultiStepFormProps {
  config: FormConfig;
  onSubmit?: (data: Record<string, unknown>) => void | Promise<void>;
}

// ============================================
// MAIN COMPONENT
// ============================================

export function MultiStepForm({
  config,
  onSubmit: onSubmitProp,
}: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Build schema and defaults from config
  const schema = useMemo(() => buildSchemaFromConfig(config), [config]);
  const defaultValues = useMemo(
    () => buildDefaultValuesFromConfig(config),
    [config]
  );

  // Filter out review steps (no longer supported)
  const activeSteps = useMemo(() => {
    return config.steps.filter((step) => step.type !== "review");
  }, [config]);

  const totalSteps = activeSteps.length;
  const currentStepConfig = activeSteps[currentStep];
  const isLastStep = currentStep === totalSteps - 1;
  const showTermsOnCurrentStep = isLastStep && config.showTermsCheckbox;

  // Get sections for progress display
  const sections = useMemo(() => config.sections || [], [config.sections]);
  const hasSections = sections.length > 0;

  // Find current section index based on current step's section
  const currentSectionIndex = useMemo(() => {
    if (!hasSections || !currentStepConfig?.section) return 0;
    return sections.findIndex((s) => s.id === currentStepConfig.section);
  }, [hasSections, currentStepConfig?.section, sections]);

  // Get current section config for mobile display
  const currentSection = currentStepConfig?.section;
  const currentSectionConfig = hasSections
    ? sections.find((s) => s.id === currentSection)
    : undefined;

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues,
    mode: "onChange",
  });

  const {
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = form;

  const formData = watch() as Record<string, unknown>;

  // Get the field name for current step
  const getCurrentFieldName = (): string => {
    return currentStepConfig?.id || "";
  };

  // Validate current step
  const validateStep = async (): Promise<boolean> => {
    const fieldName = getCurrentFieldName();
    if (!fieldName) return true;

    // If this is the last step and has terms checkbox, validate both
    if (showTermsOnCurrentStep) {
      const fieldValid = await trigger(fieldName as keyof typeof formData);
      const termsValid = await trigger("agreedToTerms");
      return fieldValid && termsValid;
    }

    return await trigger(fieldName as keyof typeof formData);
  };

  // Check if current step is valid (for button state)
  const checkStepValid = (): boolean => {
    const stepValid = isStepValid(currentStepConfig, formData);

    // If this is the last step and has terms checkbox, check both
    if (showTermsOnCurrentStep) {
      return stepValid && formData["agreedToTerms"] === true;
    }

    return stepValid;
  };

  // Navigation handlers
  const handleNext = async (e?: React.MouseEvent) => {
    e?.preventDefault();
    const isValid = await validateStep();
    if (isValid && currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Form submission
  const onSubmit = async (data: Record<string, unknown>) => {
    setIsSubmitting(true);

    try {
      if (onSubmitProp) {
        await onSubmitProp(data);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log("Form submitted:", data);
      }
      setIsSubmitted(true);
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle field value change
  const handleFieldChange = async (value: unknown) => {
    const fieldName = getCurrentFieldName();
    if (fieldName) {
      setValue(fieldName as keyof typeof formData, value, {
        shouldValidate: true,
      });

      // Auto-advance for single-select-cards and yes-no
      if (
        currentStepConfig?.type === "single-select-cards" ||
        currentStepConfig?.type === "yes-no"
      ) {
        // Wait a brief moment for the selection animation
        setTimeout(async () => {
          const isValid = await validateStep();
          if (isValid && currentStep < totalSteps - 1) {
            setCurrentStep(currentStep + 1);
          }
        }, 200);
      }
    }
  };

  // Success screen
  if (isSubmitted) {
    return (
      <div className="w-full px-4">
        <div className="flex flex-col items-center text-center space-y-6 py-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-in zoom-in duration-300">
            <CheckIcon className="w-10 h-10 text-green-600" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">
              {config.successTitle || "Thank You!"}
            </h2>
            <p className="text-muted-foreground text-lg max-w-md">
              {config.successMessage ||
                "We've received your information and will be in touch soon."}
            </p>
          </div>
          <Button
            onClick={() => {
              setIsSubmitted(false);
              setCurrentStep(0);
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
    <div className="w-full px-4">
      {/* Progress Section - Section or Step Indicators */}
      <div className="mb-10">
        {hasSections ? (
          <>
            {/* Section-based progress */}
            <div className="relative flex items-center justify-between">
              {/* Connecting line (background) */}
              <div className="absolute left-0 right-0 top-5 h-0.5 bg-border" />

              {/* Connecting line (progress) */}
              <div
                className="absolute left-0 top-5 h-0.5 bg-primary transition-all duration-500"
                style={{
                  width:
                    sections.length > 1
                      ? `${
                          (currentSectionIndex / (sections.length - 1)) * 100
                        }%`
                      : "100%",
                }}
              />

              {/* Section circles */}
              {sections.map((section, index) => (
                <div
                  key={section.id}
                  className="relative z-10 flex flex-col items-center"
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-300",
                      index < currentSectionIndex
                        ? "bg-primary border-primary text-primary-foreground"
                        : index === currentSectionIndex
                        ? "bg-background border-primary text-primary"
                        : "bg-background border-border text-muted-foreground"
                    )}
                  >
                    {index < currentSectionIndex ? (
                      <CheckIcon className="w-5 h-5" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-xs mt-2 font-medium text-center  hidden sm:block",
                      index <= currentSectionIndex
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  >
                    {section.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Current section label (mobile) */}
            <p className="text-center text-sm text-muted-foreground mt-4 sm:hidden">
              {currentSectionConfig?.name ||
                `Section ${currentSectionIndex + 1}`}
            </p>
          </>
        ) : (
          <>
            {/* Step-based progress (fallback when no sections) */}
            <div className="relative flex items-center justify-between">
              {/* Connecting line (background) */}
              <div className="absolute left-0 right-0 top-5 h-0.5 bg-border" />

              {/* Connecting line (progress) */}
              <div
                className="absolute left-0 top-5 h-0.5 bg-primary transition-all duration-500"
                style={{
                  width: `${(currentStep / (totalSteps - 1)) * 100}%`,
                }}
              />

              {/* Step circles */}
              {activeSteps.map((step, index) => (
                <div
                  key={step.id}
                  className="relative z-10 flex flex-col items-center"
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-300",
                      index < currentStep
                        ? "bg-primary border-primary text-primary-foreground"
                        : index === currentStep
                        ? "bg-background border-primary text-primary"
                        : "bg-background border-border text-muted-foreground"
                    )}
                  >
                    {index < currentStep ? (
                      <CheckIcon className="w-5 h-5" />
                    ) : (
                      index + 1
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Step label */}
            <p className="text-center text-sm text-muted-foreground mt-4">
              Step {currentStep + 1} of {totalSteps}
            </p>
          </>
        )}
      </div>

      {/* Form Content */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={(e) => {
          // Prevent Enter key from submitting form unless on last step
          if (e.key === "Enter" && currentStep < totalSteps - 1) {
            e.preventDefault();
          }
        }}
        className="space-y-8"
      >
        {/* Render current step */}
        <StepRenderer
          step={currentStepConfig}
          value={formData[getCurrentFieldName()]}
          onChange={handleFieldChange}
          error={errors[getCurrentFieldName()]?.message as string}
          isLastStep={isLastStep}
          showTermsCheckbox={showTermsOnCurrentStep}
          termsText={config.termsText}
          agreedToTerms={formData["agreedToTerms"] as boolean}
          onTermsChange={(checked) =>
            setValue("agreedToTerms", checked, { shouldValidate: true })
          }
          termsError={errors["agreedToTerms"]?.message as string}
        />

        {/* Navigation Buttons */}
        {currentStepConfig?.type === "single-select-cards" ||
        currentStepConfig?.type === "yes-no" ? (
          // Only show Back button for single-select-cards and yes-no (if not first step)
          currentStep > 0 && (
            <div className="flex justify-start gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                className="h-12 px-6"
              >
                <ChevronLeftIcon className="w-4 h-4 mr-2" />
                Back
              </Button>
            </div>
          )
        ) : (
          // Show both Back and Continue/Submit for other step types
          <div className="flex justify-between gap-4 pt-4">
            {currentStep > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                className="h-12 px-6"
              >
                <ChevronLeftIcon className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}

            {currentStep < totalSteps - 1 ? (
              <Button
                type="button"
                onClick={handleNext}
                disabled={!checkStepValid()}
                className="h-12 px-6 flex-1 sm:flex-none sm:min-w-35"
              >
                Continue
                <ChevronRightIcon className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={isSubmitting || !checkStepValid()}
                className="h-12 px-8 flex-1 sm:flex-none sm:min-w-35"
              >
                {isSubmitting ? (
                  <>
                    <Loader2Icon className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  config.submitButtonText || "Submit"
                )}
              </Button>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
