import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ClinicButton } from '../components/clinic/ClinicButton';
import { ClinicInput } from '../components/clinic/ClinicInput';
import { ClinicSelect } from '../components/clinic/ClinicSelect';
import { useAuth } from '../auth/AuthContext';
import { UserType, medconnectApi } from '../services/medconnectApi';
import { getPatientProfile, isPatientProfileComplete } from '../profile/patientProfile';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState<UserType>('PACIENTE');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    setIsLoading(true);
    try {
      if (mode === 'signup') {
        if (userType === 'PACIENTE') {
          await medconnectApi.patients.create({ fullName, email });
        } else if (userType === 'MEDICO') {
          await medconnectApi.doctors.create({ fullName, email });
        } else if (userType === 'SECRETARIA') {
          await medconnectApi.secretaries.create({ fullName, email });
        } else {
          await medconnectApi.managers.create({ fullName, email });
        }
      }

      await login(email, userType);
      if (userType === 'PACIENTE') {
        const profile = getPatientProfile(email);
        navigate(isPatientProfileComplete(profile) ? '/paciente/inicio' : '/cadastro-complementar', {
          replace: true,
        });
      } else if (userType === 'MEDICO') {
        navigate('/calendario/agendas', { replace: true });
      } else if (userType === 'SECRETARIA') {
        navigate('/calendario/agendas', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (e: any) {
      setError(
        e?.message
          ? String(e.message)
          : mode === 'signup'
            ? 'Falha ao criar conta.'
            : 'Falha ao fazer login.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#FCFCFC' }}>
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold" style={{ color: '#E79824' }}>
            MediConnect
          </h1>
          <p className="text-sm mt-1" style={{ color: '#9D9D9D' }}>
            {mode === 'login'
              ? 'Entre para acessar seu prontuário e laudos'
              : 'Crie sua conta (cadastro simples) para entrar'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            className="py-2 rounded-lg text-sm border transition-colors"
            style={
              mode === 'login'
                ? { backgroundColor: '#E79824', borderColor: '#E79824', color: '#FFFFFF' }
                : { backgroundColor: '#FFFFFF', borderColor: '#E5E7EB', color: '#4E4D4D' }
            }
            onClick={() => {
              setError(null);
              setMode('login');
            }}
            type="button"
          >
            Entrar
          </button>
          <button
            className="py-2 rounded-lg text-sm border transition-colors"
            style={
              mode === 'signup'
                ? { backgroundColor: '#E79824', borderColor: '#E79824', color: '#FFFFFF' }
                : { backgroundColor: '#FFFFFF', borderColor: '#E5E7EB', color: '#4E4D4D' }
            }
            onClick={() => {
              setError(null);
              setMode('signup');
            }}
            type="button"
          >
            Criar conta
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg border border-red-200 bg-red-50 text-sm" style={{ color: '#B91C1C' }}>
            {error}
          </div>
        )}

        <div className="space-y-4">
          <ClinicSelect
            label="Tipo de usuário"
            value={userType}
            onChange={(e) => setUserType(e.target.value as UserType)}
            options={[
              { value: 'PACIENTE', label: 'Paciente' },
              { value: 'MEDICO', label: 'Médico' },
              { value: 'SECRETARIA', label: 'Secretária' },
              { value: 'GESTOR', label: 'Gestor / Administrador' },
            ]}
          />

          {mode === 'signup' && (
            <ClinicInput
              label="Nome"
              placeholder="Seu nome completo"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          )}

          <ClinicInput
            label="E-mail"
            type="email"
            placeholder="voce@exemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <ClinicButton variant="primary" onClick={handleSubmit} isLoading={isLoading}>
            {mode === 'login' ? 'Entrar' : 'Criar conta e entrar'}
          </ClinicButton>

          <p className="text-xs" style={{ color: '#9D9D9D', lineHeight: '1.5' }}>
            {mode === 'login'
              ? 'Se ainda não tiver conta, use “Criar conta” (nome + email).'
              : 'O cadastro cria o usuário no H2 e em seguida faz login automaticamente.'}
          </p>
        </div>
      </div>
    </div>
  );
}

