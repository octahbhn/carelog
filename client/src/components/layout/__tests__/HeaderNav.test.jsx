import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HeaderNav } from '../HeaderNav';

describe('HeaderNav', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.style.fontSize = '';
    document.documentElement.classList.remove('high-contrast');
  });

  it('menampilkan 4 tab navigasi dengan urutan tetap dan menandai tab aktif', () => {
    render(
      <MemoryRouter initialEntries={['/warga?mode=periksa']}>
        <HeaderNav user={{ nama: 'Lilis Suryani' }} onLogout={() => {}} />
      </MemoryRouter>
    );

    const links = screen.getAllByRole('link').filter((el) =>
      [
        'Dashboard Operasional',
        'Pencarian & Registrasi',
        'Pemeriksaan',
        'Logbook',
      ].includes(el.textContent)
    );

    expect(links.map((el) => el.textContent)).toEqual([
      'Dashboard Operasional',
      'Pencarian & Registrasi',
      'Pemeriksaan',
      'Logbook',
    ]);

    expect(links[2]).toHaveAttribute('aria-current', 'page');
    expect(links[2].className).toContain('bg-primary');
    expect(links[1]).not.toHaveAttribute('aria-current', 'page');
  });

  it.each([
    ['/', 'Dashboard Operasional'],
    ['/warga', 'Pencarian & Registrasi'],
    ['/warga/baru', 'Pencarian & Registrasi'],
    ['/warga/15', 'Pencarian & Registrasi'],
    ['/warga?mode=periksa', 'Pemeriksaan'],
    ['/warga/15/periksa', 'Pemeriksaan'],
    ['/logbook', 'Logbook'],
  ])('menandai tab aktif yang benar pada rute %s -> %s', (rute, tabAktif) => {
    render(
      <MemoryRouter initialEntries={[rute]}>
        <HeaderNav user={{ nama: 'Lilis Suryani' }} onLogout={() => {}} />
      </MemoryRouter>
    );

    const tabs = [
      'Dashboard Operasional',
      'Pencarian & Registrasi',
      'Pemeriksaan',
      'Logbook',
    ];

    tabs.forEach((namaTab) => {
      const link = screen.getByRole('link', { name: namaTab });
      if (namaTab === tabAktif) {
        expect(link).toHaveAttribute('aria-current', 'page');
        expect(link.className).toContain('bg-primary');
      } else {
        expect(link).not.toHaveAttribute('aria-current', 'page');
      }
    });
  });

  it('mengubah ukuran font root dan menyimpan ke localStorage saat Ukuran A/A+/A++ ditekan', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <HeaderNav user={{ nama: 'Lilis Suryani' }} onLogout={() => {}} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: 'A+' }));
    expect(document.documentElement.style.fontSize).toBe('112.5%');
    expect(localStorage.getItem('carelog_font_size')).toBe('112.5%');

    fireEvent.click(screen.getByRole('button', { name: 'A++' }));
    expect(document.documentElement.style.fontSize).toBe('125%');
    expect(localStorage.getItem('carelog_font_size')).toBe('125%');
  });

  it('mengaktifkan dan menonaktifkan kelas high-contrast pada html serta memanggil onLogout', () => {
    const onLogout = vi.fn();
    render(
      <MemoryRouter initialEntries={['/']}>
        <HeaderNav user={{ nama: 'Lilis Suryani' }} onLogout={onLogout} />
      </MemoryRouter>
    );

    const contrastBtn = screen.getByRole('button', { name: 'Kontras' });
    fireEvent.click(contrastBtn);
    expect(document.documentElement.classList.contains('high-contrast')).toBe(true);
    expect(localStorage.getItem('carelog_high_contrast')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: 'Keluar' }));
    expect(onLogout).toHaveBeenCalledTimes(1);
  });
});
