import { useForm } from 'react-hook-form';
import type { Department, EmployeeInput } from '../types';

interface Props {
  departments: Department[];
  defaultValues?: EmployeeInput;
  submitLabel: string;
  onSubmit: (data: EmployeeInput) => void | Promise<void>;
}

const empty: EmployeeInput = { name: '', email: '', department: '', role: '', salary: 0, status: 'active', joinDate: new Date().toISOString().slice(0, 10) };

export default function EmployeeForm({ departments, defaultValues = empty, submitLabel, onSubmit }: Props) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<EmployeeInput>({ defaultValues });
  const err = (k: keyof EmployeeInput) => errors[k] && <p className="field-error" role="alert">{errors[k]?.message}</p>;

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>Full name
        <input {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })} />
        {err('name')}
      </label>
      <label>Email
        <input type="email" {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' } })} />
        {err('email')}
      </label>
      <label>Department
        <select {...register('department', { required: 'Choose a department' })}>
          <option value="">Select…</option>
          {departments.map((d) => <option key={d.id}>{d.name}</option>)}
        </select>
        {err('department')}
      </label>
      <label>Role
        <input {...register('role', { required: 'Role is required' })} />
        {err('role')}
      </label>
      <label>Salary
        <input type="number" {...register('salary', { valueAsNumber: true, required: 'Salary is required', min: { value: 1, message: 'Salary must be greater than 0' } })} />
        {err('salary')}
      </label>
      <label>Join date
        <input type="date" {...register('joinDate', { required: 'Join date is required' })} />
        {err('joinDate')}
      </label>
      <label>Status
        <select {...register('status')}><option value="active">Active</option><option value="inactive">Inactive</option></select>
      </label>
      <button className="btn" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : submitLabel}</button>
    </form>
  );
}
