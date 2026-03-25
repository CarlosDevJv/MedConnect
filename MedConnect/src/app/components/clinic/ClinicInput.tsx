import { InputHTMLAttributes, forwardRef } from 'react';

interface ClinicInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

export const ClinicInput = forwardRef<HTMLInputElement, ClinicInputProps>(
  ({ label, error, helperText, icon, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label 
            className="block text-sm font-medium mb-1.5"
            style={{ color: '#4E4D4D' }}
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`w-full px-4 py-2.5 border rounded-lg text-sm transition-all focus:outline-none focus:ring-2 ${
              icon ? 'pl-10' : ''
            } ${
              error 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-200 focus:ring-[#E79824]'
            } ${className}`}
            style={{ 
              color: '#4E4D4D',
              backgroundColor: '#FFFFFF'
            }}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1 text-xs text-red-500">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-xs" style={{ color: '#9D9D9D' }}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

ClinicInput.displayName = 'ClinicInput';
