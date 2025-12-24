import { z } from "zod";

// ============================================
// STEP INPUT TYPES
// ============================================

export enum StepInputType {
  Text = "text",
  Email = "email",
  Phone = "phone",
  Textarea = "textarea",
  Address = "address",
  SingleSelect = "single-select",
  SingleSelectCards = "single-select-cards",
  MultiSelectCards = "multi-select-cards",
  YesNo = "yes-no",
  Dropdown = "dropdown",
  Checkbox = "checkbox",
  Review = "review",
  Name = "name",
}

// For backwards compatibility, also export as type
export type StepInputTypeValue = `${StepInputType}`;

// ============================================
// OPTION TYPES FOR SELECT INPUTS
// ============================================

export interface SelectOption {
  value: string;
  label: string;
  icon?: string; // Emoji or text icon
  iconType?: "emoji" | "image"; // Type of icon (defaults to "emoji")
  iconSrc?: string; // URL/path for image icons
  description?: string;
}

// ============================================
// STEP CONFIGURATION
// ============================================

export interface StepConfig {
  id: string;
  type: StepInputType | StepInputTypeValue;
  question: string;
  description?: string;
  placeholder?: string;
  required?: boolean;
  options?: SelectOption[];
  columns?: number; // Number of columns for card layouts (1-6)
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
  steps: StepConfig[];
  submitButtonText?: string;
  successTitle?: string;
  successMessage?: string;
  termsText?: string;
  showTermsCheckbox?: boolean;
  showReviewStep?: boolean;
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
            .min(
              step.validation?.min || 1,
              step.validation?.message || "This field is required"
            );
        } else {
          shape[step.id] = z.string().optional();
        }
        break;

      case "email":
        shape[step.id] = z
          .string()
          .min(1, "Please enter your email")
          .email(
            step.validation?.message || "Please enter a valid email address"
          );
        break;

      case "single-select":
      case "single-select-cards":
      case "dropdown":
        if (step.options && step.options.length > 0) {
          const values = step.options.map((o) => o.value) as [
            string,
            ...string[]
          ];
          shape[step.id] = z.enum(values, {
            message: step.validation?.message || "Please select an option",
          });
        }
        break;

      case "multi-select-cards":
        if (step.options && step.options.length > 0) {
          const values = step.options.map((o) => o.value) as [
            string,
            ...string[]
          ];
          shape[step.id] = z
            .array(z.enum(values))
            .min(
              step.validation?.min || 1,
              step.validation?.message || "Please select at least one option"
            );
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

      case "address":
        shape[step.id] = z.object({
          streetAddress: z.string().min(1, "Street address is required"),
          city: z.string().min(1, "City is required"),
          state: z.string().length(2, "State must be 2 characters"),
          zipcode: z
            .string()
            .regex(/^\d{5}(-\d{4})?$/, "Invalid zipcode format"),
          formatted: z
            .string()
            .min(1, step.validation?.message || "Please select an address"),
        });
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

export function buildDefaultValuesFromConfig(
  config: FormConfig
): Record<string, unknown> {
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

      case "address":
        defaults[step.id] = {
          streetAddress: "",
          city: "",
          state: "",
          zipcode: "",
          formatted: "",
        };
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
      return (
        typeof value === "string" && value.length >= (step.validation?.min || 1)
      );

    case "email":
      if (typeof value !== "string" || value.length === 0) return false;
      // Basic email validation check
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    case "single-select":
    case "single-select-cards":
    case "dropdown":
      return value !== undefined && value !== "";

    case "multi-select-cards":
      return (
        Array.isArray(value) && value.length >= (step.validation?.min || 1)
      );

    case "yes-no":
      return value !== undefined;

    case "checkbox":
      if (!step.required) return true;
      return value === true;

    case "address":
      if (!value || typeof value !== "object") return false;
      const addr = value as { formatted?: string; streetAddress?: string };
      return Boolean(
        addr.formatted && addr.formatted.length > 0 && addr.streetAddress
      );

    case "review":
      return true;

    default:
      return true;
  }
}
