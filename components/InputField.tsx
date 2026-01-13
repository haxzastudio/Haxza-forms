
import React from 'react';

interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  isTextArea?: boolean;
  className?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  onKeyDown,
  required = false,
  isTextArea = false,
  className = ""
}) => {
  const inputClasses = `
    w-full bg-black border border-neutral-800 text-neutral-200 
    rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 
    focus:border-emerald-500 transition-all duration-300 placeholder:text-neutral-700
    font-medium text-lg shadow-inner
  `;

  return (
    <div className={`flex flex-col gap-2.5 ${className} group`}>
      <label className="text-xs font-black text-neutral-500 uppercase tracking-[0.2em] ml-1 group-focus-within:text-emerald-400 transition-colors">
        {label} {required && <span className="text-emerald-500">*</span>}
      </label>
      {isTextArea ? (
        <textarea
          name={name}
          rows={3}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
          required={required}
          className={inputClasses}
        />
      ) : (
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
          required={required}
          className={inputClasses}
        />
      )}
    </div>
  );
};
