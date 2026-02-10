// Pattern types (from design system)
export type PatternType = 
  | "text-input"
  | "email-input"
  | "number-input"
  | "date-input"
  | "textarea"
  | "select"
  | "radio"
  | "checkbox"
  | "block"; // New: composite pattern block

export interface Pattern {
  id: string;
  type: PatternType;
  label: string;
  icon: string;
  category: string;
  description: string;
  usageCount: number;
  reuseRate: number;
  codeReduction?: number; // For blocks: % of code saved
  fields?: FormField[]; // For blocks: pre-configured fields
}

// Form field types
export interface FormField {
  id: string;
  patternId: string;
  label: string;
  type: PatternType;
  required: boolean;
  placeholder?: string;
  hint?: string;
  validations?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    min?: number;
    max?: number;
  };
}

// Form page/section types
export interface FormPage {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
}

// Complete form schema
export interface FormSchema {
  id: string;
  name: string;
  version: string;
  pages: FormPage[];
}
