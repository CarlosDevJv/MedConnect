export function PatientAreaConsultas() {
  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6 space-y-2 max-w-3xl">
        <h1 className="text-2xl font-semibold" style={{ color: '#4E4D4D' }}>
          Minhas consultas
        </h1>
        <p className="text-sm" style={{ color: '#9D9D9D' }}>
          Em breve: agenda de consultas do paciente (somente leitura), sincronizada com o sistema da clínica.
        </p>
      </div>
    </main>
  );
}
