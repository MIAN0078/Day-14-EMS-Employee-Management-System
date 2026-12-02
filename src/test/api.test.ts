import { afterEach, describe, expect, it, vi } from 'vitest';
import { createEmployee, getEmployees } from '../api';

const mockFetch = (body: unknown, init: { ok?: boolean; status?: number; total?: string } = {}) =>
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: init.ok ?? true, status: init.status ?? 200, json: async () => body,
    headers: new Headers(init.total ? { 'X-Total-Count': init.total } : {}),
  }));

afterEach(() => vi.unstubAllGlobals());

describe('api', () => {
  it('builds query string and reads total count', async () => {
    mockFetch([{ id: 1 }], { total: '12' });
    const res = await getEmployees({ q: 'ayesha', department: 'Design', sort: 'name', order: 'desc', page: 2 });
    const url = (fetch as ReturnType<typeof vi.fn>).mock.calls[0][0] as string;
    expect(url).toContain('q=ayesha');
    expect(url).toContain('department=Design');
    expect(url).toContain('_sort=name');
    expect(url).toContain('_order=desc');
    expect(url).toContain('_page=2');
    expect(res.total).toBe(12);
  });

  it('throws on a failed response', async () => {
    mockFetch({}, { ok: false, status: 500 });
    await expect(getEmployees()).rejects.toThrow('Request failed (500)');
  });

  it('POSTs a new employee', async () => {
    mockFetch({ id: 99 });
    await createEmployee({ name: 'A', email: 'a@b.co', department: 'HR', role: 'R', salary: 1, status: 'active', joinDate: '2026-01-01' });
    expect((fetch as ReturnType<typeof vi.fn>).mock.calls[0][1].method).toBe('POST');
  });
});
