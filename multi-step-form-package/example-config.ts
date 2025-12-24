import { FormConfig } from "./types/form-config";

/**
 * Example form configuration
 * This demonstrates all available features and input types
 */
export const exampleFormConfig: FormConfig = {
  showTermsCheckbox: true,
  termsText:
    "I agree to the terms and conditions and consent to being contacted.",
  submitButtonText: "Submit Form",
  successTitle: "Thank You!",
  successMessage: "We've received your information and will be in touch soon.",

  // Optional: Organize steps into sections for better UX
  sections: [
    { id: "situation", name: "Your Situation", icon: "📋" },
    { id: "details", name: "Details", icon: "📝" },
    { id: "contact", name: "Contact Info", icon: "📧" },
  ],

  steps: [
    // ===================================
    // SECTION 1: Your Situation
    // ===================================

    // Single Select Cards (auto-advance)
    {
      id: "propertyType",
      type: "single-select-cards",
      section: "situation",
      question: "What type of property?",
      required: true,
      columns: 3,
      options: [
        {
          value: "house",
          label: "Single Family House",
          icon: "🏠",
        },
        {
          value: "condo",
          label: "Condo / Townhouse",
          icon: "🏢",
        },
        {
          value: "land",
          label: "Land",
          icon: "🌳",
        },
      ],
    },

    // Yes/No (auto-advance)
    {
      id: "hasAgent",
      type: "yes-no",
      section: "situation",
      question: "Are you working with a real estate agent?",
      required: true,
    },

    // Multi-Select Cards
    {
      id: "reasons",
      type: "multi-select-cards",
      section: "situation",
      question: "Why are you selling? (Select all that apply)",
      required: true,
      columns: 2,
      options: [
        { value: "relocating", label: "Relocating", icon: "🚚" },
        { value: "downsizing", label: "Downsizing", icon: "📉" },
        { value: "upgrading", label: "Upgrading", icon: "📈" },
        { value: "financial", label: "Financial Reasons", icon: "💰" },
      ],
      validation: {
        min: 1,
        message: "Please select at least one reason",
      },
    },

    // ===================================
    // SECTION 2: Details
    // ===================================

    // Address (with autocomplete)
    {
      id: "propertyAddress",
      type: "address",
      section: "details",
      question: "What is the property address?",
      placeholder: "Start typing your address...",
      required: true,
      validation: {
        message: "Please select a valid address from the dropdown",
      },
    },

    // Dropdown
    {
      id: "priceRange",
      type: "dropdown",
      section: "details",
      question: "Estimated property value?",
      required: true,
      options: [
        { value: "0-100k", label: "Under $100,000" },
        { value: "100-200k", label: "$100,000 - $200,000" },
        { value: "200-300k", label: "$200,000 - $300,000" },
        { value: "300-400k", label: "$300,000 - $400,000" },
        { value: "400-500k", label: "$400,000 - $500,000" },
        { value: "500k+", label: "$500,000+" },
      ],
    },

    // Textarea
    {
      id: "additionalInfo",
      type: "textarea",
      section: "details",
      question: "Any additional information about the property?",
      placeholder: "Tell us more about your property...",
      required: false,
    },

    // ===================================
    // SECTION 3: Contact Info
    // ===================================

    // Name (first + last)
    {
      id: "fullName",
      type: "name",
      section: "contact",
      question: "What is your name?",
      required: true,
    },

    // Email
    {
      id: "email",
      type: "email",
      section: "contact",
      question: "What is your email address?",
      placeholder: "you@example.com",
      required: true,
    },

    // Phone (formatted as (XXX) XXX-XXXX)
    {
      id: "phone",
      type: "phone",
      section: "contact",
      question: "What is your phone number?",
      placeholder: "(555) 123-4567",
      required: true,
    },
  ],
};
