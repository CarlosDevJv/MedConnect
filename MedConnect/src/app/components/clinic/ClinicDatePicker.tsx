import { InputHTMLAttributes } from 'react';
import { Calendar } from 'lucide-react';

interface ClinicDatePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function ClinicDatePicker({
  label,
  error,
  helperText,
  className = '',
  ...props
}: ClinicDatePickerProps) {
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
        <Calendar 
          size={18} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
          style={{ color: '#9D9D9D' }}
        />
        <input
          type="date"
          className={`w-full pl-10 pr-4 py-2.5 border rounded-lg text-sm transition-all focus:outline-none focus:ring-2 ${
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
