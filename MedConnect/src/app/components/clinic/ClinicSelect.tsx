import { SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';

interface ClinicSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: { value: string; label: string }[];
}

export function ClinicSelect({
  label,
  error,
  helperText,
  options,
  className = '',
  ...props
}: ClinicSelectProps) {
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
        <select
          className={`w-full px-4 py-2.5 border rounded-lg text-sm transition-all focus:outline-none focus:ring-2 appearance-none pr-10 ${
            error 
              ? 'border-red-500 focus:ring-red-500' 
              : 'border-gray-200 focus:ring-[#E79824]'
          } ${className}`}
          style={{ 
            color: '#4E4D4D',
            backgroundColor: '#FFFFFF'
          }}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown 
          size={18} 
          className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
          style={{ color: '#9D9D9D' }}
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
