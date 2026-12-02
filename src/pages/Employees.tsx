import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { deleteEmployee, getDepartments, getEmployees } from '../api';
import type { Employee } from '../types';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { useToast } from '../context/ToastContext';
import EmployeeTable from '../components/EmployeeTable';
import { Empty, ErrorState, Loading } from '../components/States';

const LIMIT = 5;

export default function Employees() {
  const [sp, setSp] = useSearchParams();
  const notify = useToast();
  const q = sp.get('q') ?? '';
  const department = sp.get('department') ?? '';
  const status = sp.get('status') ?? '';
  const sort = sp.get('sort') ?? '';
  const order = (sp.get('order') as 'asc' | 'desc') ?? 'asc';
  const page = Number(sp.get('page') ?? 1);

  const [search, setSearch] = useState(q);
  const debounced = useDebounce(search);

  const update = (patch: Record<string, string | number>) => {
    const next = new URLSearchParams(sp);
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, String(v)) : next.delete(k)));
    setSp(next);
  };

  useEffect(() => { if (debounced !== q) update({ q: debounced, page: 1 }); /* eslint-disable-next-line */ }, [debounced]);

  const deps = useFetch(getDepartments, []);
  const { data, loading, error, reload } = useFetch(
    () => getEmployees({ q, department, status, sort, order, page, limit: LIMIT }),
    [q, department, status, sort, order, page],
  );

  const onSort = (field: string) => update({ sort: field, order: sort === field && order === 'asc' ? 'desc' : 'asc', page: 1 });
  const onDelete = async (e: Employee) => {
    if (!window.confirm(`Delete ${e.name}?`)) return;
    try { await deleteEmployee(e.id); notify(`${e.name} deleted`); reload(); }
    catch { notify('Could not delete employee', 'error'); }
  };

  const pages = Math.max(1, Math.ceil((data?.total ?? 0) / LIMIT));

  return (
    <>
      <div className="row">
        <h2>Employees</h2>
        <Link className="btn" to="/employees/new">Add employee</Link>
      </div>
      <div className="filters">
        <input type="search" placeholder="Search name, email or role" aria-label="Search employees" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Department" value={department} onChange={(e) => update({ department: e.target.value, page: 1 })}>
          <option value="">All departments</option>
          {deps.data?.map((d) => <option key={d.id}>{d.name}</option>)}
        </select>
        <select aria-label="Status" value={status} onChange={(e) => update({ status: e.target.value, page: 1 })}>
          <option value="">Any status</option><option value="active">Active</option><option value="inactive">Inactive</option>
        </select>
      </div>

      {loading ? <Loading /> : error || !data ? <ErrorState message={error ?? 'Unknown error'} onRetry={reload} /> :
        data.data.length === 0 ? <Empty message="No employees match your filters." /> : (
          <>
            <EmployeeTable employees={data.data} sort={sort} order={order} onSort={onSort} onDelete={onDelete} />
            <div className="pager">
              <button className="btn ghost" disabled={page <= 1} onClick={() => update({ page: page - 1 })}>Previous</button>
              <span>Page {page} of {pages}</span>
              <button className="btn ghost" disabled={page >= pages} onClick={() => update({ page: page + 1 })}>Next</button>
            </div>
          </>
        )}
    </>
  );
}
