import type * as React from "react";

export type SelectOption<TValue extends string> = {
  value: TValue;
  label: string;
};

type FieldBaseProps = {
  label: string;
  error?: string;
};

export type TextFieldProps = FieldBaseProps &
  React.InputHTMLAttributes<HTMLInputElement>;

export function TextField({ label, error, id, ...props }: TextFieldProps) {
  const inputId = id ?? props.name;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        className="h-11 w-full rounded-md border bg-background px-3 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/25"
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}

export type SelectFieldProps<TValue extends string> = FieldBaseProps &
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    options: SelectOption<TValue>[];
  };

export function SelectField<TValue extends string>({
  label,
  error,
  id,
  options,
  ...props
}: SelectFieldProps<TValue>) {
  const selectId = id ?? props.name;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground" htmlFor={selectId}>
        {label}
      </label>
      <select
        id={selectId}
        className="h-11 w-full rounded-md border bg-background px-3 text-sm text-foreground shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/25"
        aria-invalid={Boolean(error)}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}

export type TextareaFieldProps = FieldBaseProps &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export function TextareaField({
  label,
  error,
  id,
  ...props
}: TextareaFieldProps) {
  const textareaId = id ?? props.name;

  return (
    <div className="space-y-2 md:col-span-2">
      <label
        className="text-sm font-medium text-foreground"
        htmlFor={textareaId}
      >
        {label}
      </label>
      <textarea
        id={textareaId}
        className="min-h-32 w-full rounded-md border bg-background px-3 py-3 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/25"
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
