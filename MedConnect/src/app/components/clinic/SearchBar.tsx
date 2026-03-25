import { Search, X } from 'lucide-react';
import { useState } from 'react';

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (value: string) => void;
  className?: string;
}

export function SearchBar({ 
  placeholder = "Buscar...", 
  onSearch,
  className = '' 
}: SearchBarProps) {
  const [value, setValue] = useState('');

  const handleChange = (newValue: string) => {
    setValue(newValue);
    onSearch?.(newValue);
  };

  const handleClear = () => {
    setValue('');
    onSearch?.('');
  };

  return (
    <div className={`relative ${className}`}>
      <Search 
        size={20} 
        className="absolute left-4 top-1/2 transform -translate-y-1/2" 
        style={{ color: '#9D9D9D' }} 
      />
      <input
        type="text"
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-12 pr-12 py-3.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E79824] focus:border-transparent transition-all"
        style={{ 
          color: '#4E4D4D',
          backgroundColor: '#FFFFFF'
        }}
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X size={16} style={{ color: '#9D9D9D' }} />
        </button>
      )}
    </div>
  );
}
