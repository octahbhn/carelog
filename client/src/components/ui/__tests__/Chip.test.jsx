import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Chip } from '../Chip';

describe('Chip', () => {
  it('selalu menampilkan ikon dan teks pada setiap varian status', () => {
    const { container, rerender } = render(<Chip variant="sukses">Terisi</Chip>);
    expect(screen.getByText('Terisi')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeNull();

    rerender(<Chip variant="perhatian">Perlu dicek ulang</Chip>);
    expect(screen.getByText('Perlu dicek ulang')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeNull();

    rerender(<Chip variant="kosong">Belum diukur</Chip>);
    expect(screen.getByText('Belum diukur')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeNull();
  });
});
