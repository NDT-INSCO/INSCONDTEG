import { useId, useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { Language } from '../../types';

export interface PasswordFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  language: Language;
}

/**
 * A password input with a reveal toggle.
 *
 * Typing a password blind is where most "wrong password" reports start: a phone
 * keyboard adds a trailing space, an Arabic layout turns `!` into a letter, and the
 * reader cannot see either. The toggle shows exactly what will be sent — it does not
 * touch the value, so nothing is trimmed, normalised or remembered.
 *
 * The input stays uncontrolled (it is read from the form at submit time, which is what
 * keeps browser autofill working), so this is an input with a button beside it, not a
 * controlled wrapper. `dir="ltr"` on the wrapper keeps the eye on the right in Arabic,
 * matching the left-to-right text inside the field.
 */
export function PasswordField({ language, className = '', id, ...input }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const autoId = useId();
  const inputId = id ?? autoId;
  const isAr = language === 'ar';
  const label = visible
    ? isAr ? 'إخفاء كلمة المرور' : 'Hide password'
    : isAr ? 'إظهار كلمة المرور' : 'Show password';

  return (
    <div className="relative" dir="ltr" data-password-field="">
      <input
        {...input}
        id={inputId}
        type={visible ? 'text' : 'password'}
        className={`${className} pe-9`}
      />
      <button
        type="button"
        onClick={() => setVisible(current => !current)}
        aria-label={label}
        aria-pressed={visible}
        aria-controls={inputId}
        title={label}
        className="absolute inset-y-0 end-0 flex w-9 items-center justify-center rounded-e-lg text-slate-400 transition hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-400 cursor-pointer"
      >
        {visible ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}
