// Main exports
export { MultiStepForm } from "./components/MultiStepForm";
export { StepRenderer } from "./components/StepRenderer";
export type { NameValue } from "./components/StepRenderer";

// Type exports
export {
  StepInputType,
  buildSchemaFromConfig,
  buildDefaultValuesFromConfig,
  isStepValid,
} from "./types/form-config";
export type {
  StepInputTypeValue,
  SelectOption,
  SectionConfig,
  StepConfig,
  FormConfig,
} from "./types/form-config";

// Lib exports
export type { AddressValue } from "./lib/address-schema";
export { useSmartyAutocomplete } from "./lib/useSmartyAutocomplete";
export type { AddressOption } from "./lib/useSmartyAutocomplete";

// UI Component exports (optional, if users need direct access)
export { Button } from "./ui/button";
export { Input } from "./ui/input";
export { Textarea } from "./ui/textarea";
export { Checkbox } from "./ui/checkbox";
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
export { AddressAutocomplete } from "./ui/address-autocomplete";
