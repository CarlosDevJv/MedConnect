import { useMemo, useState } from 'react';
import { ClinicModal } from './ClinicModal';
import { ClinicButton } from './ClinicButton';
import { ClinicInput } from './ClinicInput';
import { ClinicSelect } from './ClinicSelect';
import { ClinicDatePicker } from './ClinicDatePicker';
import { Upload } from 'lucide-react';
import { medconnectApi } from '../../services/medconnectApi';

interface PatientFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: 'create' | 'edit';
  onCreated?: (patient: { fullName: string; email: string; phone?: string; birthDate?: string }) => void;
  patientData?: {
    nome?: string;
    cpf?: string;
    telefone?: string;
    email?: string;
    dataNascimento?: string;
    sexo?: string;
    endereco?: string;
    cep?: string;
    convenio?: string;
  };
}

export function PatientFormModal({ 
  isOpen, 
  onClose, 
  mode = 'create',
  onCreated,
  patientData 
}: PatientFormModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initial = useMemo(() => {
    return {
      nome: patientData?.nome ?? '',
      email: patientData?.email ?? '',
      telefone: patientData?.telefone ?? '',
      dataNascimento: patientData?.dataNascimento ?? '',
    };
  }, [patientData]);

  const [nome, setNome] = useState(initial.nome);
  const [email, setEmail] = useState(initial.email);
  const [telefone, setTelefone] = useState(initial.telefone);
  const [dataNascimento, setDataNascimento] = useState(initial.dataNascimento);

  const handleSubmit = async () => {
    setError(null);
    setIsLoading(true);
    try {
      if (mode === 'create') {
        const created = await medconnectApi.patients.create({
          fullName: nome,
          email,
          phone: telefone || undefined,
          birthDate: dataNascimento || undefined,
        });
        onCreated?.(created);
      } else {
        // este bundle ainda não tem fluxo de update ligado ao backend
      }
      onClose();
    } catch (e: any) {
      setError(e?.message ? String(e.message) : 'Falha ao cadastrar paciente.');
    } finally {
      setIsLoading(false);
    }
  };

  const title = mode === 'create' ? 'Cadastrar Novo Paciente' : 'Editar Cadastro do Paciente';
  const submitLabel = mode === 'create' ? 'Cadastrar Paciente' : 'Salvar Alterações';

  return (
    <ClinicModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="xl"
      footer={
        <>
          <ClinicButton 
            variant="secondary" 
            onClick={onClose}
          >
            Cancelar
          </ClinicButton>
          <ClinicButton 
            variant="primary" 
            onClick={handleSubmit}
            isLoading={isLoading}
          >
            {submitLabel}
          </ClinicButton>
        </>
      }
    >
      <div className="space-y-6">
        {error && (
          <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-sm" style={{ color: '#B91C1C' }}>
            {error}
          </div>
        )}
        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
            Foto do Paciente
          </label>
          <div className="flex items-center gap-4">
            <div 
              className="w-20 h-20 rounded-full flex items-center justify-center text-xl font-semibold"
              style={{ backgroundColor: '#FEF3E7', color: '#E79824' }}
            >
              {patientData?.nome ? patientData.nome.split(' ').map(n => n[0]).slice(0, 2).join('') : 'FP'}
            </div>
            <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Upload size={16} style={{ color: '#9D9D9D' }} />
              <span className="text-sm" style={{ color: '#4E4D4D' }}>
                Fazer upload
              </span>
            </button>
          </div>
        </div>

        {/* Personal Information */}
        <div>
          <h4 className="text-sm font-semibold mb-3" style={{ color: '#4E4D4D' }}>
            Informações Pessoais
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <ClinicInput
              label="Nome Completo"
              placeholder="Nome completo do paciente"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
            <ClinicInput
              label="CPF"
              placeholder="000.000.000-00"
              defaultValue={patientData?.cpf}
            />
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <ClinicDatePicker 
              label="Data de Nascimento" 
              value={dataNascimento}
              onChange={(e) => setDataNascimento(e.target.value)}
            />
            <ClinicSelect
              label="Sexo"
              defaultValue={patientData?.sexo}
              options={[
                { value: '', label: 'Selecione...' },
                { value: 'M', label: 'Masculino' },
                { value: 'F', label: 'Feminino' },
                { value: 'O', label: 'Outro' },
              ]}
            />
            <ClinicInput
              label="RG"
              placeholder="00.000.000-0"
            />
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h4 className="text-sm font-semibold mb-3" style={{ color: '#4E4D4D' }}>
            Informações de Contato
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <ClinicInput
              label="Telefone Principal"
              placeholder="(00) 00000-0000"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
            />
            <ClinicInput
              label="Telefone Secundário"
              placeholder="(00) 00000-0000"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <ClinicInput
              label="E-mail"
              type="email"
              placeholder="paciente@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <ClinicInput
              label="E-mail Secundário"
              type="email"
              placeholder="contato@email.com"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <h4 className="text-sm font-semibold mb-3" style={{ color: '#4E4D4D' }}>
            Endereço
          </h4>
          <div className="grid grid-cols-3 gap-4">
            <ClinicInput
              label="CEP"
              placeholder="00000-000"
              defaultValue={patientData?.cep}
            />
            <div className="col-span-2">
              <ClinicInput
                label="Rua"
                placeholder="Nome da rua"
              />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-4">
            <ClinicInput
              label="Número"
              placeholder="000"
            />
            <ClinicInput
              label="Complemento"
              placeholder="Apto, Bloco..."
            />
            <ClinicInput
              label="Bairro"
              placeholder="Nome do bairro"
            />
            <ClinicSelect
              label="Estado"
              options={[
                { value: '', label: 'UF' },
                { value: 'SP', label: 'SP' },
                { value: 'RJ', label: 'RJ' },
                { value: 'MG', label: 'MG' },
                { value: 'BA', label: 'BA' },
              ]}
            />
          </div>
        </div>

        {/* Health Insurance */}
        <div>
          <h4 className="text-sm font-semibold mb-3" style={{ color: '#4E4D4D' }}>
            Informações do Convênio
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <ClinicSelect
              label="Tipo de Atendimento"
              defaultValue={patientData?.convenio}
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
            <ClinicInput
              label="Número da Carteirinha"
              placeholder="0000000000000000"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <ClinicDatePicker label="Validade do Convênio" />
            <ClinicInput
              label="Nome do Titular"
              placeholder="Se dependente"
            />
          </div>
        </div>

        {/* Emergency Contact */}
        <div>
          <h4 className="text-sm font-semibold mb-3" style={{ color: '#4E4D4D' }}>
            Contato de Emergência
          </h4>
          <div className="grid grid-cols-3 gap-4">
            <ClinicInput
              label="Nome do Contato"
              placeholder="Nome completo"
            />
            <ClinicInput
              label="Telefone"
              placeholder="(00) 00000-0000"
            />
            <ClinicInput
              label="Parentesco"
              placeholder="Mãe, pai, cônjuge..."
            />
          </div>
        </div>
      </div>
    </ClinicModal>
  );
}
