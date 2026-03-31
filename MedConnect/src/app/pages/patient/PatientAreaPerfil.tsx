import { Link } from 'react-router';
import { useAuth } from '../../auth/AuthContext';
import { getPatientProfile } from '../../profile/patientProfile';

export function PatientAreaPerfil() {
  const { user } = useAuth();
  const profile = user ? getPatientProfile(user.email) : null;

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6 space-y-4 max-w-3xl">
        <h1 className="text-2xl font-semibold" style={{ color: '#4E4D4D' }}>
          Meu perfil
        </h1>
        <div className="bg-white border border-gray-100 rounded-lg p-4 text-sm space-y-2" style={{ color: '#4E4D4D' }}>
          <p>
            <span className="font-medium">Nome:</span> {user?.fullName}
          </p>
          <p>
            <span className="font-medium">E-mail:</span> {user?.email}
          </p>
          {profile && (
            <>
              <p>
                <span className="font-medium">CPF:</span> {profile.cpf}
              </p>
              <p>
                <span className="font-medium">Telefone:</span> {profile.telefone}
              </p>
              <p>
                <span className="font-medium">Endereço:</span> {profile.endereco}
              </p>
            </>
          )}
        </div>
        <Link to="/cadastro-complementar" className="text-sm underline" style={{ color: '#E79824' }}>
          Atualizar dados complementares
        </Link>
      </div>
    </main>
  );
}
