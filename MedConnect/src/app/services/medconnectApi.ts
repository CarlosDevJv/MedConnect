export type PatientCreateRequest = {
  fullName: string;
  email: string;
  phone?: string;
  birthDate?: string; // YYYY-MM-DD
};

export type PatientResponse = {
  fullName: string;
  email: string;
  phone?: string;
  birthDate?: string; // YYYY-MM-DD
};

export type DoctorCreateRequest = {
  fullName: string;
  email: string;
  phone?: string;
  crm?: string;
  specialty?: string;
};

export type DoctorResponse = {
  fullName: string;
  email: string;
  phone?: string;
  crm?: string;
  specialty?: string;
};

export type SecretaryCreateRequest = {
  fullName: string;
  email: string;
  phone?: string;
  department?: string;
};

export type SecretaryResponse = {
  fullName: string;
  email: string;
  phone?: string;
  department?: string;
};

async function requestJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!res.ok) {
    let message = `Erro ${res.status}`;
    try {
      const body = (await res.json()) as any;
      if (body?.message) message = String(body.message);
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const medconnectApi = {
  patients: {
    list: () => requestJson<PatientResponse[]>('/api/patients'),
    create: (body: PatientCreateRequest) =>
      requestJson<PatientResponse>('/api/patients', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
  },
  doctors: {
    list: () => requestJson<DoctorResponse[]>('/api/doctors'),
    create: (body: DoctorCreateRequest) =>
      requestJson<DoctorResponse>('/api/doctors', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
  },
  secretaries: {
    list: () => requestJson<SecretaryResponse[]>('/api/secretaries'),
    create: (body: SecretaryCreateRequest) =>
      requestJson<SecretaryResponse>('/api/secretaries', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
  },
};

