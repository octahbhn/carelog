import { Kartu, Spinner } from '../ui';

/**
 * Fallback loading CareLog untuk React.Suspense saat chunk halaman dimuat secara dinamis.
 */
export function PageLoadingFallback({
  fullScreen = false,
  label = 'Sedang memuat halaman…',
}) {
  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream p-8">
        <Kartu className="px-8 py-6">
          <Spinner label={label} />
        </Kartu>
      </div>
    );
  }

  return (
    <div className="min-h-[360px] flex items-center justify-center p-8">
      <Kartu className="px-8 py-6">
        <Spinner label={label} />
      </Kartu>
    </div>
  );
}

export default PageLoadingFallback;
