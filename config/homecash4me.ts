import { FormConfig } from "@/types/form-config";

export const homeCash4MeConfig: FormConfig = {
  showTermsCheckbox: true,
  steps: [
    // Type of Property
    {
      id: "propertyType",
      type: "single-select-cards",
      required: true,
      columns: 5,
      question: "Type of Property",
      options: [
        {
          iconSrc:
            "https://speedyhomeselling.com/assets/images/singlefamily.svg",
          value: "sf_owner_occupied",
          label: "Single Family - Owner Occupied",
        },
        {
          iconSrc:
            "https://speedyhomeselling.com/assets/images/singlefamily.svg",
          value: "sf_tenant_occupied",
          label: "Single Family - Tenant Occupied",
        },
        {
          iconSrc:
            "https://speedyhomeselling.com/assets/images/singlefamily.svg",
          value: "sf_vacant",
          label: "Single Family - Vacant",
        },
        {
          iconSrc: "https://speedyhomeselling.com/assets/images/townhouse.svg",
          value: "condo_or_townhouse",
          label: "Condo/ Townhouse/ Duplex",
        },
        {
          iconSrc: "https://speedyhomeselling.com/assets/images/mobile.svg",
          value: "mobile_home",
          label: "Mobile Home",
        },
      ],
    },

    // How soon would you like to sell?
    {
      id: "propertyAvailability",
      type: "single-select-cards",
      required: true,
      question: "How soon would you like to sell?",
      options: [
        {
          value: "asap",
          label: "As Soon As Possible",
        },
        {
          value: "within_3_months",
          label: "Within 3 Months",
        },
        {
          value: "within_6_months",
          label: "Within 6 Months",
        },
        {
          value: "not_sure",
          label: "Not Sure",
        },
      ],
    },

    // Reason for wanting to sell?
    {
      id: "sellingReason",
      type: "single-select-cards",
      question: "Reason for wanting to sell?",
      required: true,
      options: [
        {
          value: "relocating_or_downsizing",
          label: "Relocating/Downsizing",
        },
        {
          value: "financial_hardship",
          label: "Financial Hardship",
        },
        {
          value: "inherited",
          label: "Inherited",
        },
        {
          value: "divorce",
          label: "Divorce",
        },
        {
          value: "repairs_or_damages",
          label: "Repairs/Damage",
        },
        {
          value: "looking_for_a_realtor",
          label: "Looking for a Realtor",
        },
        {
          value: "research_home_metrics",
          label: "Research Home Metrics",
        },
      ],
    },

    // What is the property address?
    {
      id: "address",
      type: "address",
      question: "What is the property address?",
      placeholder: "Start typing your address...",
      required: true,
      validation: {
        message: "Please select a valid address",
      },
    },

    // Is the property currently listed with a realtor?
    {
      id: "propertyListedWithRealtor",
      type: "yes-no",
      required: true,
      question: "Is the property currently listed with a realtor?",
    },

    {
      id: "budget_range",
      type: "dropdown",
      required: true,
      question: "Estimated Home Value",
      options: [
        { value: "under_50k", label: "Under $50,000" },
        { value: "100_to_150k", label: "$100,000 - $150,000" },
        { value: "150_to_200k", label: "$150,000 - $200,000" },
        { value: "200_to_250k", label: "$200,000 - $250,000" },
        { value: "250_to_300k", label: "$250,000 - $300,000" },
        { value: "300_to_350k", label: "$300,000 - $350,000" },
        { value: "350_to_400k", label: "$350,000 - $400,000" },
        { value: "400_to_450k", label: "$400,000 - $450,000" },
        { value: "450_to_500k", label: "$450,000 - $500,000" },
        { value: "500_to_600k", label: "$500,000 - $600,000" },
        { value: "600_to_700k", label: "$600,000 - $700,000" },
        { value: "700_to_800k", label: "$700,000 - $800,000" },
        { value: "800_to_900k", label: "$800,000 - $900,000" },
        { value: "900_to_1000k", label: "$900,000 - $1,000,000" },
        { value: "1000_to_1500k", label: "$1,000,000 - $1,500,000" },
        { value: "1500_to_2000k", label: "$1,500,000 - $2,000,000" },
        { value: "2000_to_3000k", label: "$2,000,000 - $3,000,000" },
        { value: "over_3000k", label: "$3,000,000+" },
      ],
    },
  ],
};
