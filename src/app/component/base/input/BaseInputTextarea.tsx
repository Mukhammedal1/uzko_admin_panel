import { Label } from "@/component/ui/label";
import { Textarea } from "@/component/ui/textarea";

type BaseInputTextareaProps = {
  id: string;
  label: string;
  value: string;
  required?: boolean;
  maxLength?: number;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
};

export function BaseInputTextarea({
  id,
  label,
  value,
  required,
  maxLength,
  placeholder,
  error,
  disabled,
  onChange,
}: BaseInputTextareaProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <Label htmlFor={id}>
        {label}
        {required ? <span className="text-destructive">*</span> : null}
      </Label>
      <Textarea
        id={id}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
