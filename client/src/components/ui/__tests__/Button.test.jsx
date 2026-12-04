import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../Button';

describe('Button', () => {
  it('merender label kata kerja dan memanggil onClick saat ditekan', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Simpan Data</Button>);

    const btn = screen.getByRole('button', { name: 'Simpan Data' });
    expect(btn).toBeEnabled();
    expect(btn.className).toContain('bg-primary');

    fireEvent.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('menonaktifkan tombol dan tidak memanggil onClick saat disabled atau loading', () => {
    const handleClick = vi.fn();
    const { rerender } = render(
      <Button disabled onClick={handleClick}>
        Simpan
      </Button>
    );

    const btn = screen.getByRole('button', { name: 'Simpan' });
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(handleClick).not.toHaveBeenCalled();

    rerender(
      <Button loading onClick={handleClick}>
        Memproses
      </Button>
    );
    const loadingBtn = screen.getByRole('button', { name: 'Memproses' });
    expect(loadingBtn).toBeDisabled();
    fireEvent.click(loadingBtn);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('menerapkan class varian outline dan danger sesuai DESIGN.md', () => {
    const { rerender } = render(<Button variant="outline">Periksa Lagi</Button>);
    expect(screen.getByRole('button', { name: 'Periksa Lagi' }).className).toContain(
      'border-primary'
    );

    rerender(<Button variant="danger">Hapus</Button>);
    expect(screen.getByRole('button', { name: 'Hapus' }).className).toContain('bg-danger');
  });
});
