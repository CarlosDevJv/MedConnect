import { useAuth } from '../../auth/AuthContext';

export function PatientAreaDashboard() {
  const { user } = useAuth();
  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6 space-y-4 max-w-3xl">
        <h1 className="text-2xl font-semibold" style={{ color: '#4E4D4D' }}>
          Olá, {user?.fullName ?? 'paciente'}
        </h1>
        <p className="text-sm" style={{ color: '#9D9D9D' }}>
          Esta é a sua área no MediConnect. Use o menu para ver exames, laudos e consultas.
        </p>
        <div className="p-4 rounded-lg border border-gray-100 bg-white text-sm" style={{ color: '#4E4D4D' }}>
          Em produção, o acesso do paciente será liberado após o compartilhamento de um exame pela clínica
          (fluxo com e-mail e primeiro acesso com senha), conforme o documento de RBAC do projeto.
        </div>
      </div>
    </main>
  );
}
