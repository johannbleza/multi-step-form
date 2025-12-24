# Multi-Step Form Component

A fully dynamic, reusable multi-step form component for Next.js with shadcn/ui and Tailwind CSS.

## Features

- **Dynamic Configuration**: Define forms using a simple configuration object
- **Multiple Input Types**: Text, email, phone, textarea, address autocomplete, single-select cards, multi-select cards, yes/no buttons, dropdowns
- **Built-in Validation**: Zod schema generation from configuration
- **Progress Indicator**: Visual step progress with numbered circles
- **Review Step**: Automatic review page with edit functionality
- **Terms Checkbox**: Optional terms and conditions checkbox
- **Responsive Design**: Mobile-first approach
- **Animations**: Smooth transitions between steps

## Quick Start

```tsx
import { MultiStepForm } from "@/components/multi-step-form";
import { myFormConfig } from "@/config/my-form";

export default function Page() {
  return <MultiStepForm config={myFormConfig} />;
}
```

## Configuration Reference

### FormConfig Interface

```typescript
interface FormConfig {
  title: string;                    // Form title (displayed in header)
  subtitle?: string;                // Optional subtitle
  steps: StepConfig[];              // Array of step configurations
  submitButtonText?: string;        // Custom submit button text (default: "Submit")
  successTitle?: string;            // Success screen title
  successMessage?: string;          // Success screen message
  termsText?: string;               // Custom terms checkbox text
  showTermsCheckbox?: boolean;      // Show terms checkbox on review step
}
```

### StepConfig Interface

```typescript
interface StepConfig {
  id: string;                       // Unique field identifier (used as form field name)
  type: StepInputType;              // Input type (see below)
  question: string;                 // Main question/heading
  description?: string;             // Optional description text
  placeholder?: string;             // Placeholder for text inputs
  required?: boolean;               // Is field required?
  options?: SelectOption[];         // Options for select-type inputs
  validation?: {
    min?: number;                   // Minimum length/count
    max?: number;                   // Maximum length/count
    pattern?: RegExp;               // Regex pattern (for text)
    message?: string;               // Custom error message
  };
}
```

## Input Types

### 1. `text` - Text Input

Simple text input field.

```typescript
{
  id: "fullName",
  type: "text",
  question: "What's your full name?",
  description: "Enter your legal name",
  placeholder: "John Doe",
  required: true,
  validation: {
    min: 2,
    message: "Name must be at least 2 characters"
  }
}
```

### 2. `email` - Email Input

Email input with built-in email validation.

```typescript
{
  id: "email",
  type: "email",
  question: "What's your email address?",
  placeholder: "john@example.com",
  required: true,
  validation: {
    message: "Please enter a valid email"
  }
}
```

### 3. `phone` - Phone Input

Phone number input field.

```typescript
{
  id: "phone",
  type: "phone",
  question: "What's your phone number?",
  placeholder: "+1 (555) 000-0000",
  required: false
}
```

### 4. `textarea` - Textarea Input

Multi-line text input.

```typescript
{
  id: "additionalInfo",
  type: "textarea",
  question: "Any additional information?",
  placeholder: "Tell us more...",
  required: false
}
```

### 5. `address` - Address Autocomplete

US address autocomplete powered by Smarty Streets API. Returns a structured address object with street, city, state, and zipcode.

```typescript
{
  id: "propertyAddress",
  type: "address",
  question: "What's your property address?",
  description: "Start typing to search for your address.",
  placeholder: "Start typing your address...",
  required: true,
  validation: {
    message: "Please select a valid address"
  }
}
```

**Setup Required:** Add your Smarty Streets API key to `.env.local`:

```
NEXT_PUBLIC_SMARTY_API_KEY=your_api_key_here
```

The address value is stored as an object:
```typescript
{
  streetAddress: string;  // e.g., "123 Main St"
  city: string;           // e.g., "New York"
  state: string;          // e.g., "NY"
  zipcode: string;        // e.g., "10001"
  formatted: string;      // e.g., "123 Main St, New York, NY 10001"
}
```

### 6. `single-select-cards` - Single Select Cards

Large clickable cards for single selection (one per row).

```typescript
{
  id: "propertyType",
  type: "single-select-cards",
  question: "What type of property?",
  required: true,
  options: [
    { value: "house", label: "House", icon: "🏠" },
    { value: "condo", label: "Condo", icon: "🏢" },
    { value: "apartment", label: "Apartment", icon: "🏬" }
  ]
}
```

### 7. `multi-select-cards` - Multi Select Cards

Grid of toggleable cards for multiple selection.

```typescript
{
  id: "contactMethods",
  type: "multi-select-cards",
  question: "How should we contact you?",
  description: "Select all that apply",
  required: true,
  options: [
    { value: "email", label: "Email", icon: "✉️" },
    { value: "phone", label: "Phone", icon: "📞" },
    { value: "text", label: "Text", icon: "💬" }
  ],
  validation: {
    min: 1,
    message: "Select at least one option"
  }
}
```

### 8. `yes-no` - Yes/No Buttons

Two large buttons for boolean selection.

```typescript
{
  id: "isPrimaryResidence",
  type: "yes-no",
  question: "Is this your primary residence?",
  description: "Do you currently live here?",
  required: true
}
```

### 9. `dropdown` - Dropdown Select

Standard dropdown/select component.

```typescript
{
  id: "timeline",
  type: "dropdown",
  question: "When do you want to sell?",
  placeholder: "Select timeline",
  required: true,
  options: [
    { value: "asap", label: "As soon as possible" },
    { value: "1-3-months", label: "1-3 months" },
    { value: "3-6-months", label: "3-6 months" }
  ]
}
```

### 10. `review` - Review Step

Displays all entered data with edit buttons. Should be the last step.

```typescript
{
  id: "review",
  type: "review",
  question: "Review your information",
  description: "Please confirm everything is correct"
}
```

## Adding a New Step

### Step 1: Add to Configuration

Open your form config file (e.g., `config/home-seller-form.ts`) and add a new step object to the `steps` array:

```typescript
// Add before the review step
{
  id: "budget",                          // Unique ID
  type: "dropdown",                      // Choose input type
  question: "What's your budget?",       // Main question
  description: "Select a price range",   // Optional
  placeholder: "Select budget",          // For text/dropdown
  required: true,
  options: [                             // For select types
    { value: "under-100k", label: "Under $100,000" },
    { value: "100k-250k", label: "$100,000 - $250,000" },
    { value: "250k-500k", label: "$250,000 - $500,000" },
    { value: "over-500k", label: "Over $500,000" }
  ],
  validation: {
    message: "Please select a budget range"
  }
}
```

### Step 2: That's it!

The form automatically:
- Generates the Zod validation schema
- Creates default values
- Renders the appropriate input component
- Adds it to the review step
- Updates the step indicator

## Adding a New Input Type

### Step 1: Update Types

In `types/form-config.ts`, add your new type to `StepInputType`:

```typescript
export type StepInputType =
  | "text"
  | "email"
  // ... existing types
  | "my-new-type";  // Add here
```

### Step 2: Update Schema Builder

In `types/form-config.ts`, add schema generation in `buildSchemaFromConfig`:

```typescript
case "my-new-type":
  shape[step.id] = z.string().min(1, "Required");
  break;
```

### Step 3: Update Default Values

In `types/form-config.ts`, add default value in `buildDefaultValuesFromConfig`:

```typescript
case "my-new-type":
  defaults[step.id] = "";
  break;
```

### Step 4: Update Validation Check

In `types/form-config.ts`, add validation in `isStepValid`:

```typescript
case "my-new-type":
  return typeof value === "string" && value.length > 0;
```

### Step 5: Create Component

In `components/step-renderer.tsx`, add the component and render logic:

```typescript
// Add the component
function MyNewTypeInput({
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
    // Your custom component JSX
  );
}

// Add to StepRenderer
{step.type === "my-new-type" && (
  <MyNewTypeInput
    value={value as string}
    onChange={onChange}
    placeholder={step.placeholder}
    error={!!error}
  />
)}
```

## Custom Submit Handler

Pass a custom `onSubmit` function to handle form submission:

```tsx
<MultiStepForm
  config={myFormConfig}
  onSubmit={async (data) => {
    // Send to your API
    await fetch("/api/submit", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }}
/>
```

## Example Configurations

### Simple Contact Form

```typescript
export const contactFormConfig: FormConfig = {
  title: "Contact Us",
  steps: [
    {
      id: "name",
      type: "text",
      question: "What's your name?",
      required: true,
    },
    {
      id: "email",
      type: "email",
      question: "What's your email?",
      required: true,
    },
    {
      id: "message",
      type: "textarea",
      question: "How can we help?",
      required: true,
    },
    {
      id: "review",
      type: "review",
      question: "Review & Submit",
    },
  ],
};
```

### Survey Form

```typescript
export const surveyFormConfig: FormConfig = {
  title: "Customer Survey",
  showTermsCheckbox: false,
  steps: [
    {
      id: "satisfaction",
      type: "single-select-cards",
      question: "How satisfied are you?",
      options: [
        { value: "very-satisfied", label: "Very Satisfied", icon: "😄" },
        { value: "satisfied", label: "Satisfied", icon: "🙂" },
        { value: "neutral", label: "Neutral", icon: "😐" },
        { value: "dissatisfied", label: "Dissatisfied", icon: "😕" },
      ],
    },
    {
      id: "recommend",
      type: "yes-no",
      question: "Would you recommend us?",
    },
    {
      id: "review",
      type: "review",
      question: "Submit Survey",
    },
  ],
};
```

## File Structure

```
├── components/
│   ├── multi-step-form.tsx        # Main form component
│   ├── step-renderer.tsx          # Step input components
│   └── ui/
│       └── address-autocomplete.tsx  # Address autocomplete component
├── config/
│   └── home-seller-form.ts        # Form configuration
├── hooks/
│   └── useSmartyAutocomplete.ts   # Address autocomplete hook
├── lib/
│   └── validations/
│       └── address-schema.ts      # Address Zod schema
├── types/
│   └── form-config.ts             # TypeScript types & helpers
└── app/
    └── page.tsx                   # Page using the form
```

## Dependencies

- Next.js 14+ (App Router)
- React Hook Form
- Zod
- shadcn/ui components (Button, Input, Checkbox, Select, Textarea)
- Tailwind CSS
- Lucide React (icons)
- axios (for API calls)
- use-debounce (for debounced input)

## License

MIT
