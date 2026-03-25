import { useState } from 'react';
import { FileText, TestTube, ClipboardList, Pill, Download, Eye } from 'lucide-react';

interface TabItem {
  id: string;
  label: string;
  count: number;
  icon: React.ElementType;
}

interface RecordItem {
  id: string;
  titulo: string;
  data: string;
  medico: string;
  tipo?: string;
}

interface RecordTabsProps {
  evolutions: RecordItem[];
  exams: RecordItem[];
  reports: RecordItem[];
  prescriptions: RecordItem[];
  onViewRecord?: (record: RecordItem, type: string) => void;
}

export function RecordTabs({ evolutions, exams, reports, prescriptions, onViewRecord }: RecordTabsProps) {
  const [activeTab, setActiveTab] = useState('evolucoes');

  const tabs: TabItem[] = [
    { id: 'evolucoes', label: 'Evoluções', count: evolutions.length, icon: FileText },
    { id: 'exames', label: 'Exames', count: exams.length, icon: TestTube },
    { id: 'laudos', label: 'Laudos', count: reports.length, icon: ClipboardList },
    { id: 'receitas', label: 'Receitas', count: prescriptions.length, icon: Pill },
  ];

  const getActiveRecords = () => {
    switch (activeTab) {
      case 'evolucoes':
        return evolutions;
      case 'exames':
        return exams;
      case 'laudos':
        return reports;
      case 'receitas':
        return prescriptions;
      default:
        return [];
    }
  };

  const activeRecords = getActiveRecords();

  return (
    <div className="bg-white rounded-lg border border-gray-100">
      {/* Tabs Header */}
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative ${
                activeTab === tab.id
                  ? ''
                  : 'hover:bg-gray-50'
              }`}
              style={{
                color: activeTab === tab.id ? '#E79824' : '#4E4D4D',
              }}
            >
              <Icon size={18} />
              {tab.label}
              <span
                className="px-2 py-0.5 rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: activeTab === tab.id ? '#FEF3E7' : '#F5F5F5',
                  color: activeTab === tab.id ? '#E79824' : '#9D9D9D',
                }}
              >
                {tab.count}
              </span>
              {activeTab === tab.id && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ backgroundColor: '#E79824' }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeRecords.length > 0 ? (
          <div className="space-y-3">
            {activeRecords.map((record) => (
              <div
                key={record.id}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:border-[#E79824] transition-all group"
              >
                <div className="flex-1">
                  <h4 className="text-sm font-semibold mb-1" style={{ color: '#4E4D4D' }}>
                    {record.titulo}
                  </h4>
                  <div className="flex items-center gap-3 text-xs" style={{ color: '#9D9D9D' }}>
                    <span>{record.data}</span>
                    <span>•</span>
                    <span>{record.medico}</span>
                    {record.tipo && (
                      <>
                        <span>•</span>
                        <span>{record.tipo}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onViewRecord?.(record, activeTab)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Eye size={18} style={{ color: '#4E4D4D' }} />
                  </button>
                  <button
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Download size={18} style={{ color: '#4E4D4D' }} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FCFCFC' }}>
              {activeTab === 'evolucoes' && <FileText size={32} style={{ color: '#E5E5E5' }} />}
              {activeTab === 'exames' && <TestTube size={32} style={{ color: '#E5E5E5' }} />}
              {activeTab === 'laudos' && <ClipboardList size={32} style={{ color: '#E5E5E5' }} />}
              {activeTab === 'receitas' && <Pill size={32} style={{ color: '#E5E5E5' }} />}
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
              Nenhum registro encontrado
            </p>
            <p className="text-xs" style={{ color: '#9D9D9D' }}>
              Não há {tabs.find(t => t.id === activeTab)?.label.toLowerCase()} cadastradas para este paciente
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
