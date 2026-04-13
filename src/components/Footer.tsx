import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-12 bg-brand-900 px-4 py-10 text-slate-200 sm:px-6 lg:px-10 xl:px-14">
      <div className="grid w-full gap-6 md:grid-cols-3">
        <div>
          <h4 className="brand-heading text-xl">MumFaz Ventures</h4>
          <p className="desc-font mt-2 text-sm text-slate-300">Premium foodstuffs, processed with care and delivered with speed.</p>
        </div>
        <div>
          <h4 className="brand-heading text-xl">Quick Links</h4>
          <div className="desc-font mt-2 space-y-1 text-sm text-slate-300">
            <p><Link to="/products">Products</Link></p>
            <p><Link to="/about">About</Link></p>
            <p><Link to="/contact">Contact</Link></p>
          </div>
        </div>
        <div className="desc-font text-sm text-slate-300">
          <h4 className="brand-heading text-xl text-slate-200">Contact</h4>
          <p className="mt-2">WhatsApp: +234 816 645 2095</p>
          <p>Location: Lagos, Nigeria</p>
          <p>Delivery: Home and abroad</p>
        </div>
      </div>
    </footer>
  );
}
