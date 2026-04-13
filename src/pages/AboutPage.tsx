import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="space-y-8 px-5">
      <section className="anim-rise grid mx-auto gap-1 p-6 lg:max-w-7xl">
        <p className="desc-font text-xs font-bold uppercase tracking-wider text-amber-600">Trust Starts Here</p>
        <h1 className="brand-heading text-2xl lg:text-4xl">About MumFaz Ventures</h1>
        <p className="desc-font text-slate-600">Built on clean processing, honest service and consistent quality.</p>
      </section>

      <section className=" anim-rise grid gap-6 rounded-2xl bg-white p-5 shadow-soft md:grid-cols-2 lg:max-w-7xl lg:mx-auto">
        <div>
          <h2 className="brand-heading text-3xl">Our Story</h2>
          <p className="desc-font mt-3 text-slate-600">MumFaz Ventures started with one goal: make premium local foodstuffs easy to buy from anywhere. Today, we serve homes, restaurants and resellers with trusted quality and delivery across Nigeria and abroad.</p>
        </div>
        <img src="/images/Cowmeat.jpg" alt="MumFaz quality" className="h-72 w-full rounded-xl object-cover" />
      </section>

      <section className="anim-rise grid gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:max-w-7xl lg:mx-auto">
        {[
          ['Sourcing', 'We source from verified suppliers known for quality seafood, meat and staples.'],
          ['Inspection', 'Products are checked for cleanliness, dryness and consistency before packaging.'],
          ['Packaging', 'Food-safe packaging preserves freshness and gives longer shelf life.'],
          ['Delivery', 'We dispatch quickly and track each order for local and international customers.'],
        ].map(([title, text]) => (
          <article key={title} className="rounded-xl bg-white p-4 shadow-soft">
            <h3 className="brand-heading text-xl">{title}</h3>
            <p className="desc-font mt-2 text-sm text-slate-600">{text}</p>
          </article>
        ))}
      </section>

      <section className="anim-rise rounded-2xl bg-gradient-to-r from-brand-900 to-brand-500 p-8 text-center text-white shadow-soft lg:p-12 lg:max-w-7xl lg:mx-auto">
        <h2 className="brand-heading text-2xl">Ready to Cook Better Meals?</h2>
        <p className="desc-font mt-2">Browse the full menu and chat with us for quick order confirmation.</p>
        <Link to="/products" className="mt-8 desc-font inline-block rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-900">View Products</Link>
      </section>
    </div>
  );
}
