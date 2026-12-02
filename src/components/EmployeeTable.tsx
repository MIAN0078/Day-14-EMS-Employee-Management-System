import { Link } from 'react-router-dom';
import type { Employee } from '../types';

interface Props {
  employees: Employee[];
  sort?: string;
  order?: 'asc' | 'desc';
  onSort: (field: string) => void;
  onDelete: (e: Employee) => void;
}

const columns: [string, string][] = [['name', 'Name'], ['department', 'Department'], ['role', 'Role'], ['salary', 'Salary'], ['status', 'Status']];

export default function EmployeeTable({ employees, sort, order, onSort, onDelete }: Props) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map(([key, label]) => (
              <th key={key} aria-sort={sort === key ? (order === 'desc' ? 'descending' : 'ascending') : 'none'}>
                <button className="th-btn" onClick={() => onSort(key)}>
                  {label}{sort === key ? (order === 'desc' ? ' ▼' : ' ▲') : ''}
                </button>
              </th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id}>
              <td><Link to={`/employees/${e.id}`}>{e.name}</Link><small>{e.email}</small></td>
              <td>{e.department}</td>
              <td>{e.role}</td>
              <td>{e.salary.toLocaleString()}</td>
              <td><span className={`badge ${e.status}`}>{e.status}</span></td>
              <td className="actions">
                <Link to={`/employees/${e.id}/edit`}>Edit</Link>
                <button className="link-btn danger" onClick={() => onDelete(e)} aria-label={`Delete ${e.name}`}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
