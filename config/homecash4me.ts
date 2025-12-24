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
          value: "Single Family - Owner Occupied",
          label: "Single Family - Owner Occupied",
        },
        {
          iconSrc:
            "https://speedyhomeselling.com/assets/images/singlefamily.svg",
          value: "Single Family - Tenant Occupied",
          label: "Single Family - Tenant Occupied",
        },
        {
          iconSrc:
            "https://speedyhomeselling.com/assets/images/singlefamily.svg",
          value: "Single Family - Vacant",
          label: "Single Family - Vacant",
        },
        {
          iconSrc: "https://speedyhomeselling.com/assets/images/townhouse.svg",
          value: "Condo/ Townhouse/ Duplex",
          label: "Condo/ Townhouse/ Duplex",
        },
        {
          iconSrc: "https://speedyhomeselling.com/assets/images/mobile.svg",
          value: "Mobile Home",
          label: "Mobile Home",
        },
      ],
    },

    // How soon would you like to sell?
    {
      id: "timeToSell",
      type: "single-select-cards",
      required: true,
      question: "How soon would you like to sell?",
      options: [
        {
          value: "As Soon As Possible",
          label: "As Soon As Possible",
        },
        {
          value: "Within 3 Months",
          label: "Within 3 Months",
        },
        {
          value: "Within 6 Months",
          label: "Within 6 Months",
        },
        {
          value: "Not Sure",
          label: "Not Sure",
        },
      ],
    },

    // Reason for wanting to sell?
    {
      id: "reason",
      type: "single-select-cards",
      question: "Reason for wanting to sell?",
      required: true,
      options: [
        {
          value: "Relocating/Downsizing",
          label: "Relocating/Downsizing",
        },
        {
          value: "Financial Hardship",
          label: "Financial Hardship",
        },
        {
          value: "Inherited",
          label: "Inherited",
        },
        {
          value: "Divorce",
          label: "Divorce",
        },
        {
          value: "Repairs/Damage",
          label: "Repairs/Damage",
        },
        {
          value: "Looking for a Realtor",
          label: "Looking for a Realtor",
        },
        {
          value: "Research Home Metrics",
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
  ],
};
