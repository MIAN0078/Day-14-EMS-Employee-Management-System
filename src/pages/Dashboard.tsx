import { Link } from 'react-router-dom';
import { getAllEmployees, getDepartments } from '../api';
import { useFetch } from '../hooks/useFetch';
import StatCards from '../components/StatCards';
import { Empty, ErrorState, Loading } from '../components/States';

export default function Dashboard() {
  const { data, loading, error, reload } = useFetch(() => Promise.all([getAllEmployees(), getDepartments()]), []);
  if (loading) return <Loading />;
  if (error || !data) return <ErrorState message={error ?? 'Unknown error'} onRetry={reload} />;
  const [employees, departments] = data;
  const recent = [...employees].sort((a, b) => b.joinDate.localeCompare(a.joinDate)).slice(0, 5);

  return (
    <>
      <h2>Dashboard</h2>
      <StatCards employees={employees} departments={departments} />
      <h3>Recently joined</h3>
      {recent.length === 0 ? <Empty message="No employees yet." /> : (
        <ul className="plain">{recent.map((e) => <li key={e.id}><Link to={`/employees/${e.id}`}>{e.name}</Link> – {e.role}, {e.joinDate}</li>)}</ul>
      )}
    </>
  );
}
