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
  ],
};
