export interface ValidationIssue {
  field: string;
  messages: string[];
}

export type ValidationDetails = ValidationIssue[];