const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function fetchAPI(endpoint: string, options?: RequestInit) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

// Patients API
export const patientsAPI = {
  getAll: () => fetchAPI('/patients'),
  getById: (id: string) => fetchAPI(`/patients/${id}`),
  create: (data: any) => fetchAPI('/patients', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchAPI(`/patients/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchAPI(`/patients/${id}`, { method: 'DELETE' }),
  search: (query: string) => fetchAPI(`/patients/search/${query}`),
};

// Doctors API
export const doctorsAPI = {
  getAll: () => fetchAPI('/doctors'),
  getById: (id: string) => fetchAPI(`/doctors/${id}`),
  create: (data: any) => fetchAPI('/doctors', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchAPI(`/doctors/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchAPI(`/doctors/${id}`, { method: 'DELETE' }),
};

// Appointments API
export const appointmentsAPI = {
  getAll: (params?: string) => fetchAPI(`/appointments${params ? `?${params}` : ''}`),
  getById: (id: string) => fetchAPI(`/appointments/${id}`),
  create: (data: any) => fetchAPI('/appointments', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchAPI(`/appointments/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchAPI(`/appointments/${id}`, { method: 'DELETE' }),
  getToday: () => fetchAPI('/appointments/today/all'),
};

// Medical Records API
export const medicalRecordsAPI = {
  getAll: (patientId?: string) => fetchAPI(`/medical-records${patientId ? `?patientId=${patientId}` : ''}`),
  getById: (id: string) => fetchAPI(`/medical-records/${id}`),
  create: (data: any) => fetchAPI('/medical-records', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchAPI(`/medical-records/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchAPI(`/medical-records/${id}`, { method: 'DELETE' }),
};
