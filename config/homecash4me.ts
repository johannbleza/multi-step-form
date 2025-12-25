import { StepInputType, FormConfig } from "@/types/form-config";

export const homeCash4MeConfig: FormConfig = {
  showTermsCheckbox: true,
  termsText:
    "By clicking “Submit”, I am agreeing to receive text messages. I am providing my signature expressly consenting to recurring contact from Speedy Home Selling and its Premier Partners at the number I provided regarding marketing for products or services I may be interested in, including real estate services, via live, automated, or prerecorded telephone calls, ringless voicemails, text messages, or emails. I understand that my telephone company may impose charges for these contacts, and I am not required to enter into this agreement as a condition of purchasing property, goods, or services. I understand that I can revoke this consent at any time. Terms & Conditions/Privacy Policy apply. For SMS campaigns: Text STOP to cancel and HELP for help. Msg & data rates may apply.",
  sections: [
    { id: "yourSituation", name: "Your Situation" },
    { id: "yourHome", name: "Your Home" },
    { id: "aboutYou", name: "About You" },
  ],
  steps: [
    // Type of Property
    {
      id: "propertyType",
      type: StepInputType.SingleSelectCards,
      required: true,
      columns: 5,
      section: "yourSituation",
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
      type: StepInputType.SingleSelectCards,
      required: true,
      section: "yourSituation",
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
      type: StepInputType.SingleSelectCards,
      section: "yourSituation",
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
      type: StepInputType.Address,
      section: "yourHome",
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
      type: StepInputType.YesNo,
      required: true,
      section: "yourHome",
      question: "Is the property currently listed with a realtor?",
    },

    {
      id: "budgetRange",
      type: StepInputType.Dropdown,
      required: true,
      section: "yourHome",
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
    // What is your name?
    {
      id: "name",
      type: StepInputType.Name,
      section: "aboutYou",
      question: "What is your name?",
    },

    // What is your email address?
    {
      id: "emailAddress",
      type: StepInputType.Email,
      section: "aboutYou",
      question: "What is your email address?",
    },

    // What is your phone number?
    {
      id: "phoneNumber",
      type: StepInputType.Phone,
      section: "aboutYou",
      question: "What is your phone number?",
    },
  ],
};
