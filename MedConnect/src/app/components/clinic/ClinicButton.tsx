import { ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';

interface ClinicButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export function ClinicButton({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}: ClinicButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  
  const variantStyles = {
    primary: 'text-white hover:opacity-90 focus:ring-[#E79824]',
    secondary: 'bg-white border border-gray-300 hover:bg-gray-50 focus:ring-gray-300',
    outline: 'bg-transparent border-2 hover:bg-gray-50 focus:ring-[#E79824]',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
  };

  const getBackgroundColor = () => {
    if (variant === 'primary') return '#E79824';
    if (variant === 'outline') return 'transparent';
    return undefined;
  };

  const getBorderColor = () => {
    if (variant === 'outline') return '#E79824';
    return undefined;
  };

  const getTextColor = () => {
    if (variant === 'secondary') return '#4E4D4D';
    if (variant === 'outline') return '#E79824';
    return undefined;
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      style={{
        backgroundColor: getBackgroundColor(),
        borderColor: getBorderColor(),
        color: getTextColor(),
      }}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="animate-spin" size={16} />
          <span>Carregando...</span>
        </>
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  );
}
