import React, { useId, forwardRef } from 'react';

// 1. Barcha uchun umumiy bo'lgan xususiyatlar
type BaseProps = {
  label: string;
  error?: string;
  helperText?: string;
};

// 2. Faqat Input uchun xususiyatlar
type InputTypeProps = React.InputHTMLAttributes<HTMLInputElement> & {
  isTextarea?: false;
};

// 3. Faqat Textarea uchun xususiyatlar (rows va hokazo)
type TextareaTypeProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  isTextarea: true;
};

// Umumiy InputProps: Yoki Input, yoki Textarea bo'lishi mumkin
export type InputProps = BaseProps & (InputTypeProps | TextareaTypeProps);

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  (
    {
      label,
      error,
      isTextarea = false,
      helperText,
      className = '', // Wrapper div uchun ishlatiladi
      id,
      ...props
    },
    ref
  ) => {
    // Agar id berilmagan bo'lsa, avtomatik xavfsiz ID yaratamiz
    const generatedId = useId();
    const inputId = id || generatedId;

    // Umumiy dizayn klaslari (Minimalistik va toza)
    const baseInputStyles = `
      w-full px-4 py-2.5 rounded-lg border outline-none transition-all duration-200
      text-gray-900 bg-white
      ${
        error
          ? 'border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-100'
          : 'border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100'
      }
      disabled:bg-gray-50 disabled:cursor-not-allowed
    `;

    return (
      <div className={`flex w-full flex-col gap-1.5 ${className}`}>
        {/* Label qismi */}
        <label htmlFor={inputId} className="ml-1 text-sm font-semibold text-gray-700">
          {label}
        </label>

        {/* Input yoki Textarea qismi */}
        {isTextarea ? (
          <textarea
            id={inputId}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            className={`${baseInputStyles} min-h-[120px] resize-y`}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            id={inputId}
            ref={ref as React.Ref<HTMLInputElement>}
            className={baseInputStyles}
            {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          />
        )}

        {/* Xatolik xabari yoki yordamchi matn */}
        {error ? (
          <p className="mt-0.5 ml-1 text-xs font-medium text-red-500">{error}</p>
        ) : helperText ? (
          <p className="mt-0.5 ml-1 text-xs text-gray-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';