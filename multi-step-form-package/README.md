# Multi-Step Form Package

A fully customizable, configuration-driven multi-step form component for Next.js applications.

## Features

- **Configuration-driven**: Define your entire form with a simple configuration object
- **Type-safe**: Built with TypeScript for full type safety
- **Validation**: Integrated Zod validation
- **Auto-advance**: Smart auto-advance for single-select and yes/no questions
- **Section grouping**: Organize steps into logical sections with progress tracking
- **Multiple input types**: Text, email, phone, textarea, address, name, single-select, multi-select, yes/no, dropdown, checkbox
- **Responsive**: Mobile-first design with responsive layouts
- **Customizable**: Easy to style and extend

## Installation

Copy the `multi-step-form-package` folder into your project.

### Dependencies

Ensure you have these dependencies installed:

```bash
npm install react-hook-form @hookform/resolvers zod lucide-react next class-variance-authority radix-ui
```

## Quick Start

```tsx
import { MultiStepForm, FormConfig } from "@/multi-step-form-package";

const formConfig: FormConfig = {
  sections: [
    { id: "about", name: "About You", icon: "👤" },
    { id: "contact", name: "Contact", icon: "📧" },
  ],
  steps: [
    {
      id: "name",
      type: "name",
      section: "about",
      question: "What is your name?",
      required: true,
    },
    {
      id: "email",
      type: "email",
      section: "contact",
      question: "What is your email?",
      required: true,
    },
  ],
  showTermsCheckbox: true,
  termsText: "I agree to the terms and conditions",
  submitButtonText: "Submit",
  successTitle: "Thank You!",
  successMessage: "We've received your information.",
};

function MyForm() {
  const handleSubmit = async (data: Record<string, unknown>) => {
    console.log("Form data:", data);
    // Handle form submission
  };

  return <MultiStepForm config={formConfig} onSubmit={handleSubmit} />;
}
```

## Input Types

### Text
```tsx
{
  id: "answer",
  type: "text",
  question: "Your answer?",
  placeholder: "Type here...",
  required: true,
}
```

### Email
```tsx
{
  id: "email",
  type: "email",
  question: "Your email?",
  required: true,
}
```

### Phone
Automatically formats as (XXX) XXX-XXXX, stores 10 digits only.
```tsx
{
  id: "phone",
  type: "phone",
  question: "Your phone number?",
  required: true,
}
```

### Name
Collects first and last name in side-by-side fields.
```tsx
{
  id: "name",
  type: "name",
  question: "What is your name?",
  required: true,
}
```

### Address
Autocomplete-powered address input with SmartyStreets integration.
```tsx
{
  id: "address",
  type: "address",
  question: "Property address?",
  placeholder: "Start typing...",
  required: true,
}
```

### Single Select Cards
Auto-advances to next step on selection.
```tsx
{
  id: "propertyType",
  type: "single-select-cards",
  question: "Type of property?",
  columns: 3,
  required: true,
  options: [
    {
      value: "house",
      label: "House",
      icon: "🏠",
    },
    {
      value: "condo",
      label: "Condo",
      iconSrc: "https://example.com/icon.svg",
    },
  ],
}
```

### Multi Select Cards
```tsx
{
  id: "features",
  type: "multi-select-cards",
  question: "Select features",
  columns: 2,
  required: true,
  options: [
    { value: "pool", label: "Pool", icon: "🏊" },
    { value: "garage", label: "Garage", icon: "🚗" },
  ],
}
```

### Yes/No
Auto-advances to next step on selection.
```tsx
{
  id: "hasAgent",
  type: "yes-no",
  question: "Working with an agent?",
  required: true,
}
```

### Dropdown
```tsx
{
  id: "budget",
  type: "dropdown",
  question: "Budget range?",
  required: true,
  options: [
    { value: "0-100k", label: "Under $100k" },
    { value: "100-200k", label: "$100k - $200k" },
  ],
}
```

## Configuration

### FormConfig

```tsx
interface FormConfig {
  steps: StepConfig[];
  sections?: SectionConfig[];
  submitButtonText?: string;
  successTitle?: string;
  successMessage?: string;
  termsText?: string;
  showTermsCheckbox?: boolean;
}
```

### SectionConfig

```tsx
interface SectionConfig {
  id: string;
  name: string;
  icon?: string; // Emoji or icon character
}
```

### StepConfig

```tsx
interface StepConfig {
  id: string;
  type: StepInputType;
  question: string;
  description?: string;
  placeholder?: string;
  required?: boolean;
  options?: SelectOption[];
  columns?: number; // 1-6 for card layouts
  section?: string; // Section ID
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    message?: string;
  };
}
```

## Auto-Advance Behavior

The following input types automatically advance to the next step after selection (200ms delay):
- `single-select-cards`
- `yes-no`

Other input types require clicking "Continue" or "Submit".

## Validation

The package uses Zod for schema validation. Validation is automatically built from your config:

- **Required fields**: Use `required: true`
- **Email**: Validates email format
- **Phone**: Exactly 10 digits
- **Name**: Both first and last name required
- **Address**: All address fields required
- **Custom validation**: Use the `validation` property

## Styling

The package uses Tailwind CSS. You can customize:
- Colors via Tailwind theme
- UI components in the `ui/` folder
- Layout in the main components

## File Structure

```
multi-step-form-package/
├── index.ts                  # Main exports
├── components/
│   ├── MultiStepForm.tsx     # Main form component
│   ├── StepRenderer.tsx      # Step rendering logic
│   └── index.ts
├── types/
│   ├── form-config.ts        # Type definitions & validation builders
│   └── index.ts
├── lib/
│   ├── utils.ts              # Utility functions (cn)
│   ├── address-schema.ts     # Address validation schemas
│   ├── useSmartyAutocomplete.ts  # Address autocomplete hook
│   └── index.ts
├── ui/
│   ├── button.tsx
│   ├── input.tsx
│   ├── textarea.tsx
│   ├── checkbox.tsx
│   ├── select.tsx
│   ├── address-autocomplete.tsx
│   └── index.ts
└── README.md
```

## Environment Variables

For address autocomplete functionality, add to your `.env.local`:

```
NEXT_PUBLIC_SMARTY_EMBEDDED_KEY=your_key_here
```

## Usage in Other Projects

1. Copy the entire `multi-step-form-package` folder to your project
2. Install dependencies
3. Import and use:

```tsx
import { MultiStepForm, type FormConfig } from "@/path/to/multi-step-form-package";
```

## TypeScript Support

Full TypeScript support with exported types:
- `FormConfig`
- `StepConfig`
- `SectionConfig`
- `SelectOption`
- `StepInputType`
- `NameValue`
- `AddressValue`

## License

MIT
