import { z } from "zod";

// Step 1: Full Name
export const step1Schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
});

// Step 2: Email
export const step2Schema = z.object({
  email: z.email("Please enter a valid email address"),
});

// Step 3: Property Type
export const step3Schema = z.object({
  propertyType: z.enum(["house", "condo", "townhouse", "apartment", "land", "other"], {
    message: "Please select a property type",
  }),
});

// Step 4: Property Address
export const step4Schema = z.object({
  propertyAddress: z.string().min(5, "Please enter a valid address"),
});

// Step 5: Primary Residence
export const step5Schema = z.object({
  isPrimaryResidence: z.boolean({
    message: "Please select an option",
  }),
});

// Step 6: Contact Methods
export const step6Schema = z.object({
  contactMethods: z
    .array(z.enum(["email", "phone", "text", "mail"]))
    .min(1, "Please select at least one contact method"),
});

// Step 7: Timeline
export const step7Schema = z.object({
  sellTimeline: z.enum(["within-1-month", "1-3-months", "3-6-months", "6-12-months", "just-exploring"], {
    message: "Please select a timeline",
  }),
});

// Step 8: Terms Agreement
export const step8Schema = z.object({
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});

// Combined form schema
export const formSchema = z.object({
  ...step1Schema.shape,
  ...step2Schema.shape,
  ...step3Schema.shape,
  ...step4Schema.shape,
  ...step5Schema.shape,
  ...step6Schema.shape,
  ...step7Schema.shape,
  ...step8Schema.shape,
});

// Type definitions
export type FormData = z.infer<typeof formSchema>;

// Step configuration
export const TOTAL_STEPS = 8;

export const STEP_TITLES = [
  "Your Name",
  "Email Address",
  "Property Type",
  "Property Address",
  "Primary Residence",
  "Contact Preferences",
  "Timeline",
  "Review",
];

// Property type options
export const PROPERTY_TYPES = [
  { value: "house", label: "House", icon: "🏠" },
  { value: "condo", label: "Condo", icon: "🏢" },
  { value: "townhouse", label: "Townhouse", icon: "🏘️" },
  { value: "apartment", label: "Apartment", icon: "🏬" },
  { value: "land", label: "Land", icon: "🌳" },
  { value: "other", label: "Other", icon: "🏗️" },
] as const;

// Contact method options
export const CONTACT_METHODS = [
  { value: "email", label: "Email", icon: "✉️" },
  { value: "phone", label: "Phone Call", icon: "📞" },
  { value: "text", label: "Text Message", icon: "💬" },
  { value: "mail", label: "Mail", icon: "📬" },
] as const;

// Timeline options
export const TIMELINE_OPTIONS = [
  { value: "within-1-month", label: "Within 1 month" },
  { value: "1-3-months", label: "1-3 months" },
  { value: "3-6-months", label: "3-6 months" },
  { value: "6-12-months", label: "6-12 months" },
  { value: "just-exploring", label: "Just exploring" },
] as const;
