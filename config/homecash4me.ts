import { FormConfig } from "@/types/form-config";

export const homeCash4MeConfig: FormConfig = {
  steps: [
    // Type of Property
    {
      id: "propertyType",
      type: "single-select-cards",
      columns: 4,
      question: "Type of Property",
      required: true,
      options: [
        {
          value: "Single Family - Owner Occupied",
          label: "Single Family - Owner Occupied",
        },
        {
          value: "Single Family - Tenant Occupied",
          label: "Single Family - Tenant Occupied",
        },
        {
          value: "Single Family - Vacant",
          label: "Single Family - Vacant",
        },
        {
          value: "Condo/ Townhouse/ Duplex",
          label: "Condo/ Townhouse/ Duplex",
        },
        {
          value: "Mobile Home",
          label: "Mobile Home",
        },
      ],
    },
  ],
};
