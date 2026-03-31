export function PatientAreaExams() {
  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6 space-y-2 max-w-3xl">
        <h1 className="text-2xl font-semibold" style={{ color: '#4E4D4D' }}>
          Meus exames
        </h1>
        <p className="text-sm" style={{ color: '#9D9D9D' }}>
          Lista de exames disponibilizados para você aparecerá aqui após integração com o backend (ACL por
          paciente e ID único por exame).
        </p>
      </div>
    </main>
  );
}
