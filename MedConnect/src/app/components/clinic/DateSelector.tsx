import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

interface DateSelectorProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export function DateSelector({ selectedDate, onDateChange }: DateSelectorProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const previousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    onDateChange(newDate);
  };

  const nextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    onDateChange(newDate);
  };

  const goToToday = () => {
    onDateChange(new Date());
  };

  const isToday = () => {
    const today = new Date();
    return (
      selectedDate.getDate() === today.getDate() &&
      selectedDate.getMonth() === today.getMonth() &&
      selectedDate.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <button
          onClick={previousDay}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft size={20} style={{ color: '#4E4D4D' }} />
        </button>
        
        <div className="flex items-center gap-3 px-4 py-2 bg-white border border-gray-200 rounded-lg min-w-[320px]">
          <CalendarIcon size={18} style={{ color: '#E79824' }} />
          <span className="text-sm font-medium capitalize" style={{ color: '#4E4D4D' }}>
            {formatDate(selectedDate)}
          </span>
        </div>

        <button
          onClick={nextDay}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRight size={20} style={{ color: '#4E4D4D' }} />
        </button>
      </div>

      {!isToday() && (
        <button
          onClick={goToToday}
          className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          style={{ color: '#4E4D4D' }}
        >
          Hoje
        </button>
      )}
    </div>
  );
}
