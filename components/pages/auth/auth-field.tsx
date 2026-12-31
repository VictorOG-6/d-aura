"use client";

import { cn } from "@/lib/utils";

type AuthFieldProps = React.ComponentProps<"input"> & {
  label: string;
  error?: string;
};

export function AuthField({
  label,
  error,
  className,
  id,
  name,
  ...inputProps
}: AuthFieldProps) {
  const fieldId = id ?? name;

  return (
    <div className="w-full text-center lg:text-left">
      <label htmlFor={fieldId} className="text-sm text-daura-muted">
        {label}
      </label>
      <input
        id={fieldId}
        name={name}
        aria-invalid={Boolean(error)}
        className={cn(
          "mt-2 w-full border-0 border-b border-daura-border bg-transparent py-2.5 text-center text-daura-charcoal outline-none transition-colors placeholder:text-daura-muted/70 focus:border-daura-burgundy lg:text-left",
          error && "border-red-400 focus:border-red-500",
          className,
        )}
        {...inputProps}
      />
      {error ? (
        <p className="mt-1.5 text-xs text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}