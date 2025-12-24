import { z } from "zod";

export const addressSchema = z.object({
  streetAddress: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().length(2, "State must be 2 characters"),
  zipcode: z.string().regex(/^\d{5}(-\d{4})?$/, "Invalid zipcode format"),
});

export type AddressFormData = z.infer<typeof addressSchema>;

// Combined address value for single-field storage
export const addressValueSchema = z.object({
  streetAddress: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().length(2, "State must be 2 characters"),
  zipcode: z.string().regex(/^\d{5}(-\d{4})?$/, "Invalid zipcode format"),
  formatted: z.string().min(1, "Please select an address"),
});

export type AddressValue = z.infer<typeof addressValueSchema>;

// Default empty address value
export const emptyAddressValue: AddressValue = {
  streetAddress: "",
  city: "",
  state: "",
  zipcode: "",
  formatted: "",
};
