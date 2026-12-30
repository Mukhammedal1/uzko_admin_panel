import { Input } from "@/component/ui/input";
import { Label } from "@/component/ui/label";

type BaseInputPhoneProps = {
  id: string;
  label: string;
  prefix: string;
  value: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
  disabled?: boolean;
  format: (value: string) => string;
  parse: (value: string) => string;
  onChange: (value: string) => void;
  onBlur?: () => void;
};

export function BaseInputPhone({
  id,
  label,
  prefix,
  value,
  required,
  placeholder,
  autoComplete = "off",
  error,
  disabled,
  format,
  parse,
  onChange,
  onBlur,
}: BaseInputPhoneProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <Label htmlFor={id}>
        {label}
        {required ? <span className="text-destructive">*</span> : null}
      </Label>
      <div className="relative">
        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground tabular-nums">
          {prefix}
        </span>
        <Input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete={autoComplete}
          value={format(value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-10 pl-14 tabular-nums"
          onChange={(event) => onChange(parse(event.target.value))}
          onBlur={onBlur}
        />
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
