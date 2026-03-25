import { User, Phone, Calendar, CreditCard, MapPin } from 'lucide-react';
import { ClinicButton } from './ClinicButton';

interface PatientSummaryCardProps {
  patient: {
    nome: string;
    cpf: string;
    dataNascimento: string;
    idade: number;
    telefone: string;
    convenio: string;
    numeroCarteira?: string;
    endereco?: string;
  };
  onNewEvolution?: () => void;
}

export function PatientSummaryCard({ patient, onNewEvolution }: PatientSummaryCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-100" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
      <div className="flex items-start gap-6">
        {/* Patient Photo */}
        <div className="flex-shrink-0">
          <div 
            className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center"
            style={{ border: '3px solid #E79824' }}
          >
            <User size={40} style={{ color: '#E79824' }} />
          </div>
        </div>

        {/* Patient Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1" style={{ color: '#4E4D4D' }}>
                {patient.nome}
              </h2>
              <div className="flex items-center gap-4 text-sm" style={{ color: '#9D9D9D' }}>
                <span>CPF: {patient.cpf}</span>
                <span>•</span>
                <span>{patient.idade} anos</span>
                <span>•</span>
                <span>Nascimento: {patient.dataNascimento}</span>
              </div>
            </div>
            <ClinicButton 
              variant="primary" 
              size="md"
              onClick={onNewEvolution}
            >
              Nova Evolução
            </ClinicButton>
          </div>

          {/* Patient Details Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: '#FCFCFC' }}>
              <Phone size={18} style={{ color: '#E79824' }} className="mt-0.5" />
              <div>
                <p className="text-xs font-medium mb-0.5" style={{ color: '#9D9D9D' }}>
                  Telefone
                </p>
                <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  {patient.telefone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: '#FCFCFC' }}>
              <CreditCard size={18} style={{ color: '#E79824' }} className="mt-0.5" />
              <div>
                <p className="text-xs font-medium mb-0.5" style={{ color: '#9D9D9D' }}>
                  Convênio
                </p>
                <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  {patient.convenio}
                </p>
                {patient.numeroCarteira && (
                  <p className="text-xs mt-0.5" style={{ color: '#9D9D9D' }}>
                    N° {patient.numeroCarteira}
                  </p>
                )}
              </div>
            </div>

            {patient.endereco && (
              <div className="flex items-start gap-3 p-3 rounded-lg" style={{ backgroundColor: '#FCFCFC' }}>
                <MapPin size={18} style={{ color: '#E79824' }} className="mt-0.5" />
                <div>
                  <p className="text-xs font-medium mb-0.5" style={{ color: '#9D9D9D' }}>
                    Endereço
                  </p>
                  <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    {patient.endereco}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
