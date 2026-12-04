export type FormValues = Record<string, string>;
type Messages = Partial<Record<"required" | "email" | "minLength" | "maxLength" | "pattern", string>>;
export type FormField = {
  name: string;
  label: string;
  type?: "text" | "email" | "password" | "textarea";
  description?: string;
  autocomplete?: string;
  inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
  required?: boolean;
  disabled?: boolean;
  defaultValue?: string;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  messages?: Messages;
  validate?: (value: string, values: Readonly<FormValues>) => string | null;
};
export type ValidationResult = { valid: boolean; values: FormValues; errors: Record<string, string> };
export type FormOptions = {
  label: string;
  fields: readonly FormField[];
  submitLabel: string;
  resetLabel?: string;
  onSubmit: (values: FormValues) => void | Promise<void>;
};
export type FormHandle = {
  values(): FormValues;
  focus(name: string): boolean;
  validate(): ValidationResult;
  submit(): ValidationResult;
  reset(): void;
  destroy(): void;
};

export declare function validateValues(fields: readonly FormField[], input: FormValues): ValidationResult;
export declare function createForm(container: HTMLElement, options: FormOptions): FormHandle;
