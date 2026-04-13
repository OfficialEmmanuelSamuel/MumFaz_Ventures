import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { StickyWhatsapp } from './StickyWhatsapp';

export function Layout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <main className="w-full pb-8 pt-24">
        <Outlet />
      </main>
      <StickyWhatsapp />
      <Footer />
    </div>
  );
}
