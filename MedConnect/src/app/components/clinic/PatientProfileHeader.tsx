import { Phone, Mail, MapPin, Calendar, User } from 'lucide-react';

interface PatientInfo {
  id: string;
  name: string;
  birthDate: string;
  email: string;
  phone: string;
  address: string;
  registrationDate: string;
  photoUrl?: string;
}

interface PatientProfileHeaderProps {
  patient: PatientInfo;
}

export function PatientProfileHeader({ patient }: PatientProfileHeaderProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6">
      <div className="flex items-start gap-6">
        {/* Patient Photo */}
        <div 
          className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: '#FEF3E7' }}
        >
          {patient.photoUrl ? (
            <img
              src={patient.photoUrl}
              alt={patient.name}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <User size={40} style={{ color: '#E79824' }} />
          )}
        </div>

        {/* Patient Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1" style={{ color: '#4E4D4D' }}>
                {patient.name}
              </h2>
              <p className="text-sm" style={{ color: '#9D9D9D' }}>
                ID do Paciente: {patient.id}
              </p>
            </div>
          </div>

          {/* Contact Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Calendar size={16} style={{ color: '#9D9D9D' }} />
              <div>
                <p className="text-xs" style={{ color: '#9D9D9D' }}>
                  Data de Nascimento
                </p>
                <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  {patient.birthDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Phone size={16} style={{ color: '#9D9D9D' }} />
              <div>
                <p className="text-xs" style={{ color: '#9D9D9D' }}>
                  Telefone
                </p>
                <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  {patient.phone}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Mail size={16} style={{ color: '#9D9D9D' }} />
              <div>
                <p className="text-xs" style={{ color: '#9D9D9D' }}>
                  E-mail
                </p>
                <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  {patient.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <MapPin size={16} style={{ color: '#9D9D9D' }} />
              <div>
                <p className="text-xs" style={{ color: '#9D9D9D' }}>
                  Endereço
                </p>
                <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  {patient.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
