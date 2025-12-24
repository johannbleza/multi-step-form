import { z } from "zod";

// ============================================
// STEP INPUT TYPES
// ============================================

export type StepInputType =
  | "text"
  | "email"
  | "phone"
  | "textarea"
  | "single-select"
  | "single-select-cards"
  | "multi-select-cards"
  | "yes-no"
  | "dropdown"
  | "checkbox"
  | "review";

// ============================================
// OPTION TYPES FOR SELECT INPUTS
// ============================================

export interface SelectOption {
  value: string;
  label: string;
  icon?: string;
  description?: string;
}

// ============================================
// STEP CONFIGURATION
// ============================================

export interface StepConfig {
  id: string;
  type: StepInputType;
  question: string;
  description?: string;
  placeholder?: string;
  required?: boolean;
  options?: SelectOption[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    message?: string;
  };
}

// ============================================
// FORM CONFIGURATION
// ============================================

export interface FormConfig {
  title: string;
  subtitle?: string;
  steps: StepConfig[];
  submitButtonText?: string;
  successTitle?: string;
  successMessage?: string;
  termsText?: string;
  showTermsCheckbox?: boolean;
}

// ============================================
// HELPER: BUILD ZOD SCHEMA FROM CONFIG
// ============================================

export function buildSchemaFromConfig(config: FormConfig) {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const step of config.steps) {
    if (step.type === "review") continue;

    switch (step.type) {
      case "text":
      case "phone":
      case "textarea":
        if (step.required) {
          shape[step.id] = z
            .string()
            .min(step.validation?.min || 1, step.validation?.message || "This field is required");
        } else {
          shape[step.id] = z.string().optional();
        }
        break;

      case "email":
        shape[step.id] = z.email(step.validation?.message || "Please enter a valid email");
        break;

      case "single-select":
      case "single-select-cards":
      case "dropdown":
        if (step.options && step.options.length > 0) {
          const values = step.options.map((o) => o.value) as [string, ...string[]];
          shape[step.id] = z.enum(values, {
            message: step.validation?.message || "Please select an option",
          });
        }
        break;

      case "multi-select-cards":
        if (step.options && step.options.length > 0) {
          const values = step.options.map((o) => o.value) as [string, ...string[]];
          shape[step.id] = z
            .array(z.enum(values))
            .min(step.validation?.min || 1, step.validation?.message || "Please select at least one option");
        }
        break;

      case "yes-no":
        shape[step.id] = z.boolean({
          message: step.validation?.message || "Please select an option",
        });
        break;

      case "checkbox":
        if (step.required) {
          shape[step.id] = z.boolean().refine((val) => val === true, {
            message: step.validation?.message || "This field is required",
          });
        } else {
          shape[step.id] = z.boolean();
        }
        break;
    }
  }

  // Add terms checkbox if enabled
  if (config.showTermsCheckbox) {
    shape["agreedToTerms"] = z.boolean().refine((val) => val === true, {
      message: "You must agree to the terms and conditions",
    });
  }

  return z.object(shape);
}

// ============================================
// HELPER: BUILD DEFAULT VALUES FROM CONFIG
// ============================================

export function buildDefaultValuesFromConfig(config: FormConfig): Record<string, unknown> {
  const defaults: Record<string, unknown> = {};

  for (const step of config.steps) {
    if (step.type === "review") continue;

    switch (step.type) {
      case "text":
      case "email":
      case "phone":
      case "textarea":
        defaults[step.id] = "";
        break;

      case "single-select":
      case "single-select-cards":
      case "dropdown":
        defaults[step.id] = undefined;
        break;

      case "multi-select-cards":
        defaults[step.id] = [];
        break;

      case "yes-no":
        defaults[step.id] = undefined;
        break;

      case "checkbox":
        defaults[step.id] = false;
        break;
    }
  }

  if (config.showTermsCheckbox) {
    defaults["agreedToTerms"] = false;
  }

  return defaults;
}

// ============================================
// HELPER: CHECK IF STEP IS VALID
// ============================================

export function isStepValid(
  step: StepConfig,
  formData: Record<string, unknown>
): boolean {
  const value = formData[step.id];

  switch (step.type) {
    case "text":
    case "phone":
    case "textarea":
      if (!step.required) return true;
      return typeof value === "string" && value.length >= (step.validation?.min || 1);

    case "email":
      return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    case "single-select":
    case "single-select-cards":
    case "dropdown":
      return value !== undefined && value !== "";

    case "multi-select-cards":
      return Array.isArray(value) && value.length >= (step.validation?.min || 1);

    case "yes-no":
      return value !== undefined;

    case "checkbox":
      if (!step.required) return true;
      return value === true;

    case "review":
      return true;

    default:
      return true;
  }
}
