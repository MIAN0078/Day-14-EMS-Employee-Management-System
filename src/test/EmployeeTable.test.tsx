import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import EmployeeTable from '../components/EmployeeTable';
import type { Employee } from '../types';

const employees: Employee[] = [
  { id: 1, name: 'Ayesha Khan', email: 'a@c.com', department: 'Engineering', role: 'Lead', salary: 220000, status: 'active', joinDate: '2021-03-15' },
  { id: 2, name: 'Bilal Ahmed', email: 'b@c.com', department: 'Design', role: 'Director', salary: 190000, status: 'inactive', joinDate: '2022-01-10' },
];

const setup = () => {
  const onSort = vi.fn(), onDelete = vi.fn();
  render(<MemoryRouter><EmployeeTable employees={employees} onSort={onSort} onDelete={onDelete} /></MemoryRouter>);
  return { onSort, onDelete };
};

describe('EmployeeTable', () => {
  it('renders a row per employee', () => {
    setup();
    expect(screen.getByText('Ayesha Khan')).toBeInTheDocument();
    expect(screen.getByText('Bilal Ahmed')).toBeInTheDocument();
    expect(screen.getByText('inactive')).toBeInTheDocument();
  });

  it('calls onSort with the column key', async () => {
    const { onSort } = setup();
    await userEvent.click(screen.getByRole('button', { name: 'Salary' }));
    expect(onSort).toHaveBeenCalledWith('salary');
  });

  it('calls onDelete with the employee', async () => {
    const { onDelete } = setup();
    await userEvent.click(screen.getByRole('button', { name: 'Delete Bilal Ahmed' }));
    expect(onDelete).toHaveBeenCalledWith(employees[1]);
  });
});
