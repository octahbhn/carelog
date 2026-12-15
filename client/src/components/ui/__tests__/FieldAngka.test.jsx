import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FieldAngka } from '../FieldAngka';

function WrapperField({ initialValue = '' }) {
  const [val, setVal] = useState(initialValue);
  return (
    <FieldAngka
      label="Berat Badan"
      value={val}
      onChange={setVal}
      satuan="kg"
      step={0.1}
      min={2}
      max={25}
    />
  );
}

describe('components/ui/FieldAngka', () => {
  it('menormalkan desimal koma Indonesia saat tombol + atau - ditekan tanpa mereset ke 0', () => {
    render(<WrapperField initialValue="8,4" />);

    const input = screen.getByRole('textbox', { name: /Berat Badan/i });
    expect(input).toHaveValue('8,4');

    fireEvent.click(screen.getByRole('button', { name: 'Tambah Berat Badan' }));
    expect(input).toHaveValue('8.5');

    fireEvent.click(screen.getByRole('button', { name: 'Kurangi Berat Badan' }));
    expect(input).toHaveValue('8.4');
  });
});
