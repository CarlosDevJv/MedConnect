import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { ClinicButton } from '../components/clinic/ClinicButton';
import { ClinicDatePicker } from '../components/clinic/ClinicDatePicker';
import { ClinicInput } from '../components/clinic/ClinicInput';
import { ClinicSelect } from '../components/clinic/ClinicSelect';
import { useAuth } from '../auth/AuthContext';
import {
  getPatientProfile,
  isPatientProfileComplete,
  setPatientProfile,
  PatientComplementaryProfile,
} from '../profile/patientProfile';
import { medconnectApi } from '../services/medconnectApi';

export function PatientComplementarySignup() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const initial = useMemo<PatientComplementaryProfile>(() => {
    const email = user?.email ?? '';
    const existing = email ? getPatientProfile(email) : null;
    return (
      existing ?? {
        cpf: '',
        sexo: '',
        telefone: '',
        dataNascimento: '',
        cep: '',
        endereco: '',
        convenio: '',
      }
    );
  }, [user?.email]);

  const [cpf, setCpf] = useState(initial.cpf);
  const [sexo, setSexo] = useState<PatientComplementaryProfile['sexo']>(initial.sexo);
  const [telefone, setTelefone] = useState(initial.telefone);
  const [dataNascimento, setDataNascimento] = useState(initial.dataNascimento);
  const [cep, setCep] = useState(initial.cep);
  const [endereco, setEndereco] = useState(initial.endereco);
  const [convenio, setConvenio] = useState(initial.convenio);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!user) return null;

  const handleSave = async () => {
    setError(null);
    setIsLoading(true);
    try {
      const profile: PatientComplementaryProfile = {
        cpf,
        sexo,
        telefone,
        dataNascimento,
        cep,
        endereco,
        convenio,
      };

      if (!isPatientProfileComplete(profile)) {
        throw new Error('Preencha todos os campos para continuar.');
      }

      setPatientProfile(user.email, profile);

      // Persistimos o que existe no backend (phone/birthDate) sem expor token.
      await medconnectApi.patients.updateByEmail(user.email, {
        phone: telefone,
        birthDate: dataNascimento,
      });

      navigate('/paciente/inicio', { replace: true });
    } catch (e: any) {
      setError(e?.message ? String(e.message) : 'Falha ao salvar cadastro complementar.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6 max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-semibold mb-1" style={{ color: '#4E4D4D' }}>
            Complete seu cadastro
          </h1>
          <p className="text-sm" style={{ color: '#9D9D9D' }}>
            Precisamos de algumas informações complementares antes de liberar o acesso ao prontuário.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-sm" style={{ color: '#B91C1C' }}>
            {error}
          </div>
        )}

        <div className="bg-white rounded-lg border border-gray-100 p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <ClinicInput
              label="CPF"
              placeholder="000.000.000-00"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
            />
            <ClinicSelect
              label="Sexo"
              value={sexo}
              onChange={(e) => setSexo(e.target.value as any)}
              options={[
                { value: '', label: 'Selecione...' },
                { value: 'M', label: 'Masculino' },
                { value: 'F', label: 'Feminino' },
                { value: 'O', label: 'Outro' },
              ]}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <ClinicInput
              label="Telefone"
              placeholder="(00) 00000-0000"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
            />
            <div className="col-span-2">
              <ClinicDatePicker
                label="Data de Nascimento"
                value={dataNascimento}
                onChange={(e) => setDataNascimento(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <ClinicInput
              label="CEP"
              placeholder="00000-000"
              value={cep}
              onChange={(e) => setCep(e.target.value)}
            />
            <div className="col-span-2">
              <ClinicInput
                label="Endereço"
                placeholder="Rua, número, bairro, cidade/UF"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
              />
            </div>
          </div>

          <ClinicSelect
            label="Convênio"
            value={convenio}
            onChange={(e) => setConvenio(e.target.value)}
            options={[
              { value: '', label: 'Selecione...' },
              { value: 'particular', label: 'Particular' },
              { value: 'unimed', label: 'Unimed' },
              { value: 'sulamerica', label: 'SulAmérica' },
              { value: 'bradesco', label: 'Bradesco Saúde' },
              { value: 'amil', label: 'Amil' },
              { value: 'hapvida', label: 'Hapvida' },
            ]}
          />

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <ClinicButton variant="primary" onClick={handleSave} isLoading={isLoading}>
              Salvar e continuar
            </ClinicButton>
          </div>
        </div>
      </div>
    </main>
  );
}

