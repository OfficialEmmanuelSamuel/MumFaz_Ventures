import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../components/Button';
import { PRODUCTS } from '../data/products';
import { buildWhatsappLink } from '../utils/whatsapp';

export function ContactPage() {
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [note, setNote] = useState('');

  const productOptions = useMemo(() => PRODUCTS.map((item) => item.name), []);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!product) return;

    const msg = [
      'Hello MumFaz Ventures,',
      '',
      'I want to order:',
      `Product: ${product}`,
      `Quantity: ${quantity || 'Not specified'}`,
      `Additional message: ${note || 'None'}`,
    ].join('\n');

    window.open(buildWhatsappLink(msg), '_blank', 'noopener,noreferrer');
    setProduct('');
    setQuantity('');
    setNote('');
  };

  return (
    <div className="space-y-8 px-4">
      <section className="anim-rise grid mx-auto gap-1 p-6 lg:max-w-7xl">
        <p className="desc-font text-xs font-bold uppercase tracking-wider text-amber-600">Talk To Us</p>
        <h1 className="brand-heading text-2xl lg:text-4xl">Contact MumFaz Ventures</h1>
        <p className="desc-font text-slate-600 text-sm">Fast responses. Easy ordering. Delivery home and abroad.</p>
      </section>

      <section className="anim-rise grid gap-4 lg:grid-cols-2 lg:max-w-7xl lg:mx-auto">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['WhatsApp', 'Best for quick orders and product questions.', '+234 816 645 2095'],
            ['Phone', 'Available during business hours.', '+234 816 645 2095'],
            ['Location', 'Lagos, Nigeria', 'Shipping nationwide and internationally.'],
            ['Working Hours', 'Mon - Sat: 8:00 AM - 6:00 PM', 'Sun: 10:00 AM - 4:00 PM (WAT)'],
          ].map(([title, p1, p2]) => (
            <article key={title} className="rounded-xl bg-white p-4 shadow-soft">
              <h3 className="brand-heading text-lg">{title}</h3>
              <p className="desc-font mt-1 text-sm text-slate-600">{p1}</p>
              <p className="desc-font text-sm text-slate-600">{p2}</p>
            </article>
          ))}
        </div>

        <form onSubmit={onSubmit} className="rounded-xl bg-white p-4 shadow-soft">
          <h2 className="brand-heading text-3xl">Quick Order Form</h2>
          <p className="desc-font mt-2 text-sm text-slate-600">Select your product and we will open WhatsApp with your order details.</p>

          <div className="mt-4 space-y-3">
            <select value={product} onChange={(e) => setProduct(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" required>
              <option value="">Select a product</option>
              {productOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <input value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Quantity or Amount" />
            <textarea value={note} onChange={(e) => setNote(e.target.value)} className="h-28 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Additional Message" />
            <Button type="submit" full>
              Chat to Order Instantly
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
