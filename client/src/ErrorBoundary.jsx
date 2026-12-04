import { Component } from 'react';
import { useNavigate, useRouteError } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Button, Kartu, PesanError } from './components/ui';

export function RouteErrorFallback({ errorMessage }) {
  const routeError = useRouteError();
  const navigate = useNavigate();

  const detail =
    errorMessage ||
    routeError?.statusText ||
    routeError?.message ||
    'Terjadi kendala tak terduga saat membuka halaman ini.';

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream p-8">
      <Kartu className="max-w-lg w-full flex flex-col gap-5">
        <h1 className="text-h1 font-bold text-primary">Ada Gangguan Halaman</h1>
        <PesanError
          title="Halaman tidak dapat ditampilkan"
          message={detail}
        />
        <Button
          variant="primary"
          icon={Home}
          fullWidth
          onClick={() => navigate('/', { replace: true })}
        >
          Kembali ke Beranda
        </Button>
      </Kartu>
    </div>
  );
}

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-cream p-8">
          <div className="bg-white border border-cream-dark rounded-lg shadow-card p-6 max-w-lg w-full flex flex-col gap-4">
            <h1 className="text-h1 font-bold text-primary">Ada Gangguan Aplikasi</h1>
            <PesanError
              title="Tampilan mengalami kendala"
              message={this.state.error?.message || 'Silakan muat ulang halaman.'}
            />
            <Button
              variant="primary"
              fullWidth
              onClick={() => window.location.assign('/')}
            >
              Kembali ke Beranda
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default RouteErrorFallback;
