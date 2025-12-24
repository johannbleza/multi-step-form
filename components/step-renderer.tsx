"use client";

import { CheckIcon } from "lucide-react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AddressAutocomplete } from "@/components/ui/address-autocomplete";
import { cn } from "@/lib/utils";
import type { StepConfig, SelectOption } from "@/types/form-config";
import type { AddressValue } from "@/lib/validations/address-schema";

interface StepRendererProps {
  step: StepConfig;
  value: unknown;
  onChange: (value: unknown) => void;
  error?: string;
  isLastStep?: boolean;
  showTermsCheckbox?: boolean;
  termsText?: string;
  agreedToTerms?: boolean;
  onTermsChange?: (checked: boolean) => void;
  termsError?: string;
}

export function StepRenderer({
  step,
  value,
  onChange,
  error,
  isLastStep,
  showTermsCheckbox,
  termsText,
  agreedToTerms,
  onTermsChange,
  termsError,
}: StepRendererProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Question Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold">{step.question}</h2>
        {step.description && (
          <p className="text-muted-foreground">{step.description}</p>
        )}
      </div>

      {/* Input Based on Type */}
      <div className="space-y-2">
        {step.type === "text" && (
          <TextInput
            value={value as string}
            onChange={onChange}
            placeholder={step.placeholder}
            error={!!error}
          />
        )}

        {step.type === "email" && (
          <EmailInput
            value={value as string}
            onChange={onChange}
            placeholder={step.placeholder}
            error={!!error}
          />
        )}

        {step.type === "phone" && (
          <PhoneInput
            value={value as string}
            onChange={onChange}
            placeholder={step.placeholder}
            error={!!error}
          />
        )}

        {step.type === "textarea" && (
          <TextareaInput
            value={value as string}
            onChange={onChange}
            placeholder={step.placeholder}
            error={!!error}
          />
        )}

        {step.type === "single-select-cards" && step.options && (
          <SingleSelectCards
            options={step.options}
            value={value as string}
            onChange={onChange}
            columns={step.columns}
          />
        )}

        {step.type === "multi-select-cards" && step.options && (
          <MultiSelectCards
            options={step.options}
            value={value as string[]}
            onChange={onChange}
            columns={step.columns}
          />
        )}

        {step.type === "yes-no" && (
          <YesNoButtons
            value={value as boolean | undefined}
            onChange={onChange}
          />
        )}

        {step.type === "dropdown" && step.options && (
          <DropdownSelect
            options={step.options}
            value={value as string}
            onChange={onChange}
            placeholder={step.placeholder}
          />
        )}

        {step.type === "address" && (
          <AddressAutocomplete
            value={value as AddressValue}
            onChange={onChange}
            placeholder={step.placeholder}
            error={!!error}
            errorMessage={error}
          />
        )}

        {/* Error Message (except for address which handles its own) */}
        {error && step.type !== "address" && (
          <p className="text-sm text-destructive text-center">{error}</p>
        )}
      </div>

      {/* Terms Checkbox on Last Step (if review is disabled) */}
      {isLastStep && showTermsCheckbox && (
        <div className="pt-4 border-t">
          <label className="flex items-start space-x-3 cursor-pointer">
            <Checkbox
              checked={agreedToTerms}
              onCheckedChange={(checked) => onTermsChange?.(checked === true)}
              className="mt-0.5"
            />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {termsText ||
                "I agree to the Terms of Service and Privacy Policy. I consent to being contacted."}
            </p>
          </label>
          {termsError && (
            <p className="text-sm text-destructive mt-2">{termsError}</p>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================
// INPUT COMPONENTS
// ============================================

function TextInput({
  value,
  onChange,
  placeholder,
  error,
}: {
  value: string;
  onChange: (value: unknown) => void;
  placeholder?: string;
  error?: boolean;
}) {
  return (
    <Input
      type="text"
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || "Enter your answer"}
      className="h-14 text-lg text-center"
      autoFocus
      aria-invalid={error}
    />
  );
}

function EmailInput({
  value,
  onChange,
  placeholder,
  error,
}: {
  value: string;
  onChange: (value: unknown) => void;
  placeholder?: string;
  error?: boolean;
}) {
  return (
    <Input
      type="email"
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || "Enter your email"}
      className="h-14 text-lg text-center"
      autoFocus
      aria-invalid={error}
    />
  );
}

function PhoneInput({
  value,
  onChange,
  placeholder,
  error,
}: {
  value: string;
  onChange: (value: unknown) => void;
  placeholder?: string;
  error?: boolean;
}) {
  return (
    <Input
      type="tel"
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || "Enter your phone number"}
      className="h-14 text-lg text-center"
      autoFocus
      aria-invalid={error}
    />
  );
}

function TextareaInput({
  value,
  onChange,
  placeholder,
  error,
}: {
  value: string;
  onChange: (value: unknown) => void;
  placeholder?: string;
  error?: boolean;
}) {
  return (
    <Textarea
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || "Enter your answer"}
      className="min-h-32 text-base"
      autoFocus
      aria-invalid={error}
    />
  );
}

function SingleSelectCards({
  options,
  value,
  onChange,
  columns = 1,
}: {
  options: SelectOption[];
  value: string;
  onChange: (value: unknown) => void;
  columns?: number;
}) {
  // Determine grid class based on columns
  const getGridClass = () => {
    if (columns === 1) return "flex flex-col gap-3";
    if (columns === 2) return "grid grid-cols-2 gap-3";
    if (columns === 3) return "grid grid-cols-2 sm:grid-cols-3 gap-3";
    if (columns === 4) return "grid grid-cols-2 sm:grid-cols-4 gap-3";
    if (columns === 5) return "grid grid-cols-2 sm:grid-cols-5 gap-3";
    if (columns === 6) return "grid grid-cols-2 sm:grid-cols-6 gap-3";
    // Default to 2 columns for unsupported values
    return "grid grid-cols-2 gap-3";
  };

  return (
    <div className={getGridClass()}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={cn(
            "flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200",
            "hover:border-primary/50 hover:bg-primary/5",
            value === option.value
              ? "border-primary bg-primary/10 ring-2 ring-primary/20"
              : "border-border",
            columns > 1 ? "flex-col text-center" : ""
          )}
        >
          {/* Icon rendering */}
          {option.iconSrc ? (
            <Image
              src={option.iconSrc}
              alt={option.label}
              width={32}
              height={32}
              className="object-contain"
            />
          ) : option.icon ? (
            <span className="text-2xl">{option.icon}</span>
          ) : null}

          <div className={columns > 1 ? "text-center" : "text-left"}>
            <span className="font-medium">{option.label}</span>
            {option.description && (
              <p className="text-sm text-muted-foreground">
                {option.description}
              </p>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}

function MultiSelectCards({
  options,
  value,
  onChange,
  columns = 2,
}: {
  options: SelectOption[];
  value: string[];
  onChange: (value: unknown) => void;
  columns?: number;
}) {
  const currentValue = value || [];

  const toggleOption = (optionValue: string) => {
    if (currentValue.includes(optionValue)) {
      onChange(currentValue.filter((v) => v !== optionValue));
    } else {
      onChange([...currentValue, optionValue]);
    }
  };

  // Determine grid class based on columns
  const getGridClass = () => {
    if (columns === 1) return "flex flex-col gap-3";
    if (columns === 2) return "grid grid-cols-2 gap-3";
    if (columns === 3) return "grid grid-cols-2 sm:grid-cols-3 gap-3";
    if (columns === 4) return "grid grid-cols-2 sm:grid-cols-4 gap-3";
    if (columns === 5) return "grid grid-cols-2 sm:grid-cols-5 gap-3";
    if (columns === 6) return "grid grid-cols-2 sm:grid-cols-6 gap-3";
    // Default to 2 columns for unsupported values
    return "grid grid-cols-2 gap-3";
  };

  return (
    <div className={getGridClass()}>
      {options.map((option) => {
        const isSelected = currentValue.includes(option.value);
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => toggleOption(option.value)}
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
            {/* Icon rendering */}
            {option.iconSrc ? (
              <Image
                src={option.iconSrc}
                alt={option.label}
                width={40}
                height={40}
                className="object-contain"
              />
            ) : option.icon ? (
              <span className="text-3xl">{option.icon}</span>
            ) : null}
            <span className="font-medium text-sm sm:text-base">
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function YesNoButtons({
  value,
  onChange,
}: {
  value: boolean | undefined;
  onChange: (value: unknown) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <button
        type="button"
        onClick={() => onChange(true)}
        className={cn(
          "flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 transition-all duration-200",
          "hover:border-primary/50 hover:bg-primary/5",
          value === true
            ? "border-primary bg-primary/10 ring-2 ring-primary/20"
            : "border-border"
        )}
      >
        <span className="text-xl font-semibold">Yes</span>
      </button>
      <button
        type="button"
        onClick={() => onChange(false)}
        className={cn(
          "flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 transition-all duration-200",
          "hover:border-primary/50 hover:bg-primary/5",
          value === false
            ? "border-primary bg-primary/10 ring-2 ring-primary/20"
            : "border-border"
        )}
      >
        <span className="text-xl font-semibold">No</span>
      </button>
    </div>
  );
}

function DropdownSelect({
  options,
  value,
  onChange,
  placeholder,
}: {
  options: SelectOption[];
  value: string;
  onChange: (value: unknown) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex justify-center">
      <Select value={value} onValueChange={(v) => onChange(v)}>
        <SelectTrigger className="w-full px-4!">
          <SelectValue placeholder={placeholder || "Select an option"} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

