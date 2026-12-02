import { getAllEmployees, getDepartments } from '../api';
import { useFetch } from '../hooks/useFetch';
import { Empty, ErrorState, Loading } from '../components/States';

export default function Departments() {
  const { data, loading, error, reload } = useFetch(() => Promise.all([getDepartments(), getAllEmployees()]), []);
  if (loading) return <Loading />;
  if (error || !data) return <ErrorState message={error ?? 'Unknown error'} onRetry={reload} />;
  const [departments, employees] = data;
  if (!departments.length) return <Empty message="No departments yet." />;

  return (
    <>
      <h2>Departments</h2>
      <div className="grid">
        {departments.map((d) => (
          <div className="card" key={d.id}>
            <h3>{d.name}</h3>
            <p className="muted">Head: {d.head}</p>
            <p>{employees.filter((e) => e.department === d.name).length} employees</p>
          </div>
        ))}
      </div>
    </>
  );
}
