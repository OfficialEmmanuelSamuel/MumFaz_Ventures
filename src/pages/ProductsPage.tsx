import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { CATEGORY_META, CATEGORY_ORDER, PRODUCTS } from '../data/products';
import type { CategoryKey } from '../types/product';

export function ProductsPage() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<'all' | CategoryKey>('all');

  const filtered = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const byCategory = active === 'all' || item.category === active;
      const bag = `${item.name} ${item.short}`.toLowerCase();
      return byCategory && bag.includes(query.toLowerCase());
    });
  }, [active, query]);

  return (
    <div className="px-2">
      <section className='px-3 py-6 space-y-2 lg:max-w-7xl lg:mx-auto'>
        <p className="desc-font text-xs font-bold uppercase tracking-wider text-amber-600">Organized and Sellable Menu</p>
        <h1 className="brand-heading text-4xl">Products</h1>
        <p className="desc-font text-slate-600">Browse by category, search quickly, and chat to order instantly.</p>
      </section>

      <section className="rounded-2xl border border-slate-200 mb-5 bg-white p-4 shadow-soft lg:max-w-7xl lg:mx-auto">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products e.g. ponmo, panla, flour"
          className="w-full rounded-full border border-slate-300 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => setActive('all')} className={`rounded-full px-3 py-2 text-xs font-bold ${active === 'all' ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-700'}`}>All</button>
          {CATEGORY_ORDER.map((key) => (
            <button key={key} onClick={() => setActive(key)} className={`rounded-full px-3 py-2 text-xs font-bold ${active === key ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-700'}`}>
              {CATEGORY_META[key].label}
            </button>
          ))}
        </div>
      </section>

      {CATEGORY_ORDER.map((key) => {
        const items = filtered.filter((p) => p.category === key);
        if (!items.length) return null;
        return (
          <section key={key} className="space-y-3 mb-10 lg:max-w-7xl lg:mx-auto">
            <h2 className="px-1 brand-heading text-sm font-bold uppercase tracking-wide text-slate-700">
              {CATEGORY_META[key].label}
            </h2>
            <div className="grid grid-cols-2 gap-2 xs:grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        );
      })}

      {!filtered.length && <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-500">No products found.</div>}
    </div>
  );
}
