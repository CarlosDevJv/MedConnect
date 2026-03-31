export type PatientComplementaryProfile = {
  cpf: string;
  sexo: 'M' | 'F' | 'O' | '';
  telefone: string;
  dataNascimento: string; // YYYY-MM-DD
  cep: string;
  endereco: string;
  convenio: string;
};

const keyFor = (email: string) => `medconnect.patient.profile.${email.toLowerCase()}`;

export function getPatientProfile(email: string): PatientComplementaryProfile | null {
  try {
    const raw = localStorage.getItem(keyFor(email));
    if (!raw) return null;
    return JSON.parse(raw) as PatientComplementaryProfile;
  } catch {
    return null;
  }
}

export function setPatientProfile(email: string, profile: PatientComplementaryProfile) {
  localStorage.setItem(keyFor(email), JSON.stringify(profile));
}

export function isPatientProfileComplete(profile: PatientComplementaryProfile | null): boolean {
  if (!profile) return false;
  return Boolean(
    profile.cpf?.trim() &&
      profile.sexo?.trim() &&
      profile.telefone?.trim() &&
      profile.dataNascimento?.trim() &&
      profile.cep?.trim() &&
      profile.endereco?.trim() &&
      profile.convenio?.trim()
  );
}

