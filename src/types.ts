export type Status = 'active' | 'inactive';
export interface Employee {
  id: number; name: string; email: string; department: string;
  role: string; salary: number; status: Status; joinDate: string;
}
export type EmployeeInput = Omit<Employee, 'id'>;
export interface Department { id: number; name: string; head: string }
