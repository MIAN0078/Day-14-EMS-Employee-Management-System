import { useNavigate, useParams } from 'react-router-dom';
import { createEmployee, getDepartments, getEmployee, updateEmployee } from '../api';
import type { EmployeeInput } from '../types';
import { useFetch } from '../hooks/useFetch';
import { useToast } from '../context/ToastContext';
import EmployeeForm from '../components/EmployeeForm';
import { ErrorState, Loading } from '../components/States';

export default function EmployeeFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const notify = useToast();
  const { data, loading, error, reload } = useFetch(
    () => Promise.all([getDepartments(), id ? getEmployee(id) : Promise.resolve(undefined)]),
    [id],
  );

  if (loading) return <Loading />;
  if (error || !data) return <ErrorState message={error ?? 'Unknown error'} onRetry={reload} />;
  const [departments, employee] = data;

  const onSubmit = async (values: EmployeeInput) => {
    try {
      if (id) await updateEmployee(id, values); else await createEmployee(values);
      notify(id ? 'Employee updated' : 'Employee added');
      navigate('/employees');
    } catch {
      notify('Could not save employee', 'error');
    }
  };

  let defaults: EmployeeInput | undefined;
  if (employee) { const { id: _ignored, ...rest } = employee; defaults = rest; }

  return (
    <div className="card">
      <h2>{id ? 'Edit employee' : 'Add employee'}</h2>
      <EmployeeForm departments={departments} defaultValues={defaults}
        submitLabel={id ? 'Save changes' : 'Add employee'} onSubmit={onSubmit} />
    </div>
  );
}
