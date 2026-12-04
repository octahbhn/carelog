import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Input } from '../Input';

describe('Input', () => {
  it('merender label terhubung ke input, teks bantuan, dan satuan di kanan', () => {
    render(
      <Input
        label="Berat Badan"
        helperText="Masukkan angka dalam kilogram"
        satuan="kg"
        defaultValue="12.5"
      />
    );

    const input = screen.getByLabelText('Berat Badan');
    expect(input).toHaveValue('12.5');
    expect(screen.getByText('Masukkan angka dalam kilogram')).toBeInTheDocument();
    expect(screen.getByText('kg')).toBeInTheDocument();
  });

  it('menghubungkan pesan error melalui aria-describedby dan aria-invalid', () => {
    render(
      <Input
        label="NIK"
        value="357803"
        onChange={() => {}}
        error="NIK harus 16 angka. Anda baru mengisi 6 angka."
      />
    );

    const input = screen.getByLabelText('NIK');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const errorEl = screen.getByRole('alert');
    expect(errorEl).toHaveTextContent('NIK harus 16 angka. Anda baru mengisi 6 angka.');
    expect(input.getAttribute('aria-describedby')).toContain(errorEl.id);
  });

  it('merender rightAction seperti tombol Tampilkan dan menanggapi klik', () => {
    const onToggle = vi.fn();
    render(
      <Input
        label="Kata Sandi"
        type="password"
        rightAction={
          <button type="button" onClick={onToggle}>
            Tampilkan
          </button>
        }
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Tampilkan' }));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
