import { Link, useParams } from 'react-router-dom';
import { PRODUCTS, CATEGORY_META } from '../data/products';
import { buildWhatsappLink, productMessage } from '../utils/whatsapp';
import { Button } from '../components/Button';

export function ProductDetailsPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((item) => item.id === Number(id));

  if (!product) {
    return <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6">Product not found. <Link to="/products" className="font-bold text-brand-700">Go back to products</Link>.</div>;
  }

  const category = CATEGORY_META[product.category];

  return (
    <section className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft md:grid-cols-2">
      <div className="overflow-hidden rounded-xl bg-slate-100 p-4">
        <img src={product.image} alt={product.name} className="h-full min-h-[320px] w-full object-contain" />
      </div>
      <div>
        <p className="desc-font text-xs font-bold uppercase tracking-wider text-amber-600">{category.label}</p>
        <h1 className="brand-heading mt-2 text-4xl">{product.name}</h1>
        <p className="desc-font mt-3 text-slate-600">{product.short}</p>
        <p className="mt-2 font-semibold">{product.price}</p>

        <h3 className="brand-heading mt-5 text-2xl">Storage Tips</h3>
        <ul className="desc-font mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          {product.storageTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>

        <div className="mt-5 flex gap-2">
          <Button href={buildWhatsappLink(productMessage(product.name))} target="_blank" rel="noreferrer" full>
            Chat to Order Instantly
          </Button>
          <Button to="/products" variant="secondary" full>
            Back to Products
          </Button>
        </div>
      </div>
    </section>
  );
}
