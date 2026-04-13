import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-4 text-[10px] font-quicksand uppercase tracking-[0.12em] transition ${
    isActive ? 'text-emerald-300' : 'text-white/85 hover:text-emerald-200'
  }`;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 py-3 sm:px-6 lg:px-10 xl:px-14 lg:max-w-6xl lg:mx-auto">
      <div className="w-full rounded-2xl border border-white/10 bg-brand-900/95 px-3 shadow-soft backdrop-blur md:px-4">
        <div className="flex min-h-[62px] items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 text-white">
            <span className="inline-flex h-9 w-9 items-center justify-center brand-heading rounded-full text-blue-950 bg-emerald-500 text-sm font-bold">MF</span>
            <span className="brand-heading text-xl">MumFaz Ventures</span>
          </Link>

          <nav className="hidden items-center md:flex text-sm uppercase font-light font-quicksand tracking-[0.12em] gap-4">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/products" className={navLinkClass}>Products</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>


          <button
            type="button"
            onClick={() => setOpen((menu) => !menu)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 md:hidden"
            aria-label="Toggle menu"
          >
            <span
              className={`absolute rounded-full block h-[2px] w-5 bg-white transition ${open ? 'translate-y-0 rotate-45' : '-translate-y-1.5'}`}
            />
            <span className={`absolute rounded-full block h-[2px] w-5 bg-white transition ${open ? 'opacity-0' : 'opacity-100'}`} />
            <span
              className={`absolute rounded-full block h-[2px] w-5 bg-white transition ${open ? 'translate-y-0 -rotate-45' : 'translate-y-1.5'}`}
            />
          </button>
        </div>

        {open && (
          <nav className="grid gap-1 border-t border-white/10 py-2 md:hidden">
            <NavLink to="/" onClick={() => setOpen(false)} className={navLinkClass}>Home</NavLink>
            <NavLink to="/products" onClick={() => setOpen(false)} className={navLinkClass}>Products</NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)} className={navLinkClass}>About</NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)} className={navLinkClass}>Contact</NavLink>
          </nav>
        )}
      </div>
    </header>
  );
}
