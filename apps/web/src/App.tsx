import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { SkipLink } from '@/components/SkipLink';

export default function App() {
  return (
    <div id="top" className="flex min-h-svh flex-col">
      <SkipLink />
      <Navbar />
      <main id="main" className="grid flex-1 place-items-center">
        {/* TODO(M9-03): reemplazar el texto fijo por t('clave'); las secciones llegan con M2 en adelante */}
        <h1 className="text-3xl font-bold">Portfolio</h1>
      </main>
      <Footer />
    </div>
  );
}
