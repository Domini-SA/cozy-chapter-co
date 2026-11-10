import { useId, type InputHTMLAttributes, type Ref } from 'react';

import { cn } from '../cn';
import { AlertIcon } from './Icons';

/*
 * Campo (06, checkout e /access): rótulo visível em caixa alta, caixa em azul-noite com traço branco fino; foco com
 * traço céu de 2 px; erro com traço rosa e texto ligado por aria-describedby (nunca só a cor).
 */
export function Field({
  label,
  hint,
  error,
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="block label text-text-on-bg">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2.5 block min-h-14 w-full rounded-none border border-line bg-field px-4 text-ui text-text-on-bg transition-colors duration-(--motion-duration-switch) placeholder:text-text-soft read-only:border-transparent read-only:bg-field-disabled focus-visible:border-2 focus-visible:border-vol-1 focus-visible:outline-none',
          error && 'border-2 border-error',
        )}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-2 flex items-start gap-1.5 text-small text-error">
          <AlertIcon className="mt-0.5 size-4" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-small text-text-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
