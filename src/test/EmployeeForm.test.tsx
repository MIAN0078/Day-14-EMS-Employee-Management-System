import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import EmployeeForm from '../components/EmployeeForm';

const departments = [{ id: 1, name: 'Design', head: 'B' }];

describe('EmployeeForm', () => {
  it('shows validation errors and does not submit when empty', async () => {
    const onSubmit = vi.fn();
    render(<EmployeeForm departments={departments} submitLabel="Add employee" onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole('button', { name: 'Add employee' }));
    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Choose a department')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('rejects an invalid email', async () => {
    render(<EmployeeForm departments={departments} submitLabel="Save" onSubmit={vi.fn()} />);
    await userEvent.type(screen.getByLabelText('Email'), 'nope');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('Enter a valid email address')).toBeInTheDocument();
  });

  it('submits valid data', async () => {
    const onSubmit = vi.fn();
    render(<EmployeeForm departments={departments} submitLabel="Save" onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText('Full name'), 'Test User');
    await userEvent.type(screen.getByLabelText('Email'), 'test@company.com');
    await userEvent.selectOptions(screen.getByLabelText('Department'), 'Design');
    await userEvent.type(screen.getByLabelText('Role'), 'Designer');
    await userEvent.clear(screen.getByLabelText('Salary'));
    await userEvent.type(screen.getByLabelText('Salary'), '100000');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect(onSubmit.mock.calls[0][0]).toMatchObject({ name: 'Test User', salary: 100000, department: 'Design' });
  });
});
