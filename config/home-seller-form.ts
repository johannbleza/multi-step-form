import type { FormConfig } from "@/types/form-config";

export const homeSellerFormConfig: FormConfig = {
  title: "Sell Your Home",
  subtitle: "Get a free property evaluation in minutes",
  submitButtonText: "Submit",
  successTitle: "Thank You!",
  successMessage:
    "We've received your information and will be in touch soon to discuss selling your property.",
  showTermsCheckbox: true,
  termsText:
    "I agree to the Terms of Service and Privacy Policy. I consent to being contacted about my property inquiry.",

  steps: [
    // Step 1: Full Name
    {
      id: "fullName",
      type: "text",
      question: "What's your full name?",
      description: "Let's start with your name so we know who we're talking to.",
      placeholder: "Enter your full name",
      required: true,
      validation: {
        min: 2,
        message: "Please enter your full name",
      },
    },

    // Step 2: Email
    {
      id: "email",
      type: "email",
      question: "What's your email address?",
      description: "We'll use this to send you updates about your property inquiry.",
      placeholder: "Enter your email",
      required: true,
      validation: {
        message: "Please enter a valid email address",
      },
    },

    // Step 3: Property Type
    {
      id: "propertyType",
      type: "single-select-cards",
      question: "What type of property are you selling?",
      description: "Select the option that best describes your property.",
      required: true,
      options: [
        { value: "house", label: "House", icon: "🏠" },
        { value: "condo", label: "Condo", icon: "🏢" },
        { value: "townhouse", label: "Townhouse", icon: "🏘️" },
        { value: "apartment", label: "Apartment", icon: "🏬" },
        { value: "land", label: "Land", icon: "🌳" },
        { value: "other", label: "Other", icon: "🏗️" },
      ],
      validation: {
        message: "Please select a property type",
      },
    },

    // Step 4: Property Address
    {
      id: "propertyAddress",
      type: "text",
      question: "What's your property address?",
      description: "Enter the address of the property you're looking to sell.",
      placeholder: "123 Main St, City, State 12345",
      required: true,
      validation: {
        min: 5,
        message: "Please enter a valid address",
      },
    },

    // Step 5: Primary Residence
    {
      id: "isPrimaryResidence",
      type: "yes-no",
      question: "Is this your primary residence?",
      description: "Let us know if you currently live in this property.",
      required: true,
      validation: {
        message: "Please select an option",
      },
    },

    // Step 6: Contact Methods
    {
      id: "contactMethods",
      type: "multi-select-cards",
      question: "How would you like us to contact you?",
      description: "Select all the ways you'd prefer to hear from us.",
      required: true,
      options: [
        { value: "email", label: "Email", icon: "✉️" },
        { value: "phone", label: "Phone Call", icon: "📞" },
        { value: "text", label: "Text Message", icon: "💬" },
        { value: "mail", label: "Mail", icon: "📬" },
      ],
      validation: {
        min: 1,
        message: "Please select at least one contact method",
      },
    },

    // Step 7: Timeline
    {
      id: "sellTimeline",
      type: "dropdown",
      question: "When would you ideally like to sell?",
      description: "This helps us understand your timeline better.",
      placeholder: "Select your timeline",
      required: true,
      options: [
        { value: "within-1-month", label: "Within 1 month" },
        { value: "1-3-months", label: "1-3 months" },
        { value: "3-6-months", label: "3-6 months" },
        { value: "6-12-months", label: "6-12 months" },
        { value: "just-exploring", label: "Just exploring" },
      ],
      validation: {
        message: "Please select a timeline",
      },
    },

    // Step 8: Review
    {
      id: "review",
      type: "review",
      question: "Review your information",
      description: "Please confirm everything looks correct before submitting.",
    },
  ],
};
