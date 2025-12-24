# Quick Start Guide

Get up and running with the Multi-Step Form Package in 5 minutes.

## Step 1: Copy the Package

Copy the entire `multi-step-form-package` folder into your Next.js project:

```
your-project/
├── app/
├── components/
├── multi-step-form-package/  ← Copy here
└── ...
```

## Step 2: Install Dependencies

```bash
npm install react-hook-form @hookform/resolvers zod lucide-react class-variance-authority radix-ui
```

## Step 3: Set Up Environment Variables (Optional)

If you want to use the address autocomplete feature, add to `.env.local`:

```
NEXT_PUBLIC_SMARTY_EMBEDDED_KEY=your_smarty_key_here
```

## Step 4: Create Your Form Configuration

Create a config file (e.g., `config/my-form.ts`):

```tsx
import { FormConfig } from "@/multi-step-form-package";

export const myFormConfig: FormConfig = {
  sections: [
    { id: "info", name: "Your Info", icon: "👤" },
  ],
  steps: [
    {
      id: "name",
      type: "name",
      section: "info",
      question: "What is your name?",
      required: true,
    },
    {
      id: "email",
      type: "email",
      section: "info",
      question: "What is your email?",
      required: true,
    },
  ],
  showTermsCheckbox: true,
  termsText: "I agree to the terms and conditions",
  submitButtonText: "Submit",
};
```

## Step 5: Use the Form in Your Page

```tsx
"use client";

import { MultiStepForm } from "@/multi-step-form-package";
import { myFormConfig } from "@/config/my-form";

export default function MyFormPage() {
  const handleSubmit = async (data: Record<string, unknown>) => {
    console.log("Form data:", data);

    // Send to your API
    const response = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Submission failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <MultiStepForm config={myFormConfig} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
```

## That's It!

Your multi-step form is now ready to use. Check out the [README.md](./README.md) for more advanced features and customization options.

## Common Patterns

### Auto-Advance Questions

For questions that should automatically advance to the next step, use:
- `type: "single-select-cards"`
- `type: "yes-no"`

### Manual Advance Questions

For questions that require a "Continue" button, use:
- `type: "text"`
- `type: "email"`
- `type: "phone"`
- `type: "name"`
- `type: "address"`
- `type: "textarea"`
- `type: "dropdown"`
- `type: "multi-select-cards"`

### Organizing with Sections

```tsx
sections: [
  { id: "section1", name: "Getting Started", icon: "🚀" },
  { id: "section2", name: "Details", icon: "📝" },
  { id: "section3", name: "Finish", icon: "✅" },
],
steps: [
  {
    id: "step1",
    section: "section1",  // Assign to section
    // ...
  }
]
```

### Form Data Structure

The submitted data will have the shape:

```typescript
{
  name: {
    firstName: "John",
    lastName: "Doe"
  },
  email: "john@example.com",
  phone: "5551234567",  // Raw digits only
  address: {
    streetAddress: "123 Main St",
    city: "Springfield",
    state: "IL",
    zipcode: "62701",
    formatted: "123 Main St, Springfield, IL 62701"
  },
  agreedToTerms: true  // If showTermsCheckbox is enabled
}
```

## Need Help?

See [example-config.ts](./example-config.ts) for a complete example with all input types.
