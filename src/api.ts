import type { Department, Employee, EmployeeInput } from './types';

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

async function request(path: string, init?: RequestInit): Promise<Response> {
  const res = await fetch(BASE + path, { headers: { 'Content-Type': 'application/json' }, ...init });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res;
}

export interface ListParams {
  q?: string; department?: string; status?: string;
  sort?: string; order?: 'asc' | 'desc'; page?: number; limit?: number;
}

export async function getEmployees(p: ListParams = {}) {
  const qs = new URLSearchParams();
  if (p.q) qs.set('q', p.q);
  if (p.department) qs.set('department', p.department);
  if (p.status) qs.set('status', p.status);
  if (p.sort) { qs.set('_sort', p.sort); qs.set('_order', p.order ?? 'asc'); }
  qs.set('_page', String(p.page ?? 1));
  qs.set('_limit', String(p.limit ?? 5));
  const res = await request(`/employees?${qs}`);
  return { data: (await res.json()) as Employee[], total: Number(res.headers.get('X-Total-Count') ?? 0) };
}

export const getAllEmployees = async (): Promise<Employee[]> => (await request('/employees')).json();
export const getEmployee = async (id: string | number): Promise<Employee> => (await request(`/employees/${id}`)).json();
export const createEmployee = async (e: EmployeeInput): Promise<Employee> =>
  (await request('/employees', { method: 'POST', body: JSON.stringify(e) })).json();
export const updateEmployee = async (id: number | string, e: EmployeeInput): Promise<Employee> =>
  (await request(`/employees/${id}`, { method: 'PUT', body: JSON.stringify(e) })).json();
export const deleteEmployee = async (id: number) => { await request(`/employees/${id}`, { method: 'DELETE' }); };
export const getDepartments = async (): Promise<Department[]> => (await request('/departments')).json();
