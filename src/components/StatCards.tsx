import { memo } from 'react';
import type { Department, Employee } from '../types';

const DAY = 86_400_000;

function StatCards({ employees, departments }: { employees: Employee[]; departments: Department[] }) {
  const newJoiners = employees.filter((e) => Date.now() - new Date(e.joinDate).getTime() < 90 * DAY).length;
  const stats = [
    ['Total employees', employees.length],
    ['Active', employees.filter((e) => e.status === 'active').length],
    ['Departments', departments.length],
    ['New joiners (90 days)', newJoiners],
  ] as const;
  return (
    <div className="stats">
      {stats.map(([label, value]) => (
        <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>
      ))}
    </div>
  );
}
export default memo(StatCards);
