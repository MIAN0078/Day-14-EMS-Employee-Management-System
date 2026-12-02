import { Link, useParams } from 'react-router-dom';
import { getEmployee } from '../api';
import { useFetch } from '../hooks/useFetch';
import { ErrorState, Loading } from '../components/States';

export default function EmployeeDetail() {
  const { id = '' } = useParams();
  const { data: e, loading, error, reload } = useFetch(() => getEmployee(id), [id]);
  if (loading) return <Loading />;
  if (error || !e) return <ErrorState message={error ?? 'Not found'} onRetry={reload} />;

  return (
    <div className="card">
      <h2>{e.name}</h2>
      <dl>
        <dt>Email</dt><dd>{e.email}</dd>
        <dt>Department</dt><dd>{e.department}</dd>
        <dt>Role</dt><dd>{e.role}</dd>
        <dt>Salary</dt><dd>{e.salary.toLocaleString()}</dd>
        <dt>Joined</dt><dd>{e.joinDate}</dd>
        <dt>Status</dt><dd><span className={`badge ${e.status}`}>{e.status}</span></dd>
      </dl>
      <Link className="btn" to={`/employees/${e.id}/edit`}>Edit employee</Link>{' '}
      <Link to="/employees">Back to list</Link>
    </div>
  );
}
