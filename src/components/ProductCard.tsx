import { FaCartPlus, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { CATEGORY_META } from "../data/products";
import type { Product } from "../types/product";
import { buildWhatsappLink, productMessage } from "../utils/whatsapp";

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  const category = CATEGORY_META[product.category];

  return (
    <article className="overflow-hidden rounded-[22px] shadow-sm shadow-slate-300 sm:p-3 shadow-soft">
      <Link
        to={`/products/${product.id}`}
        className="relative block overflow-hidden rounded-2xl p-1 sm:p-2"
      >
        <span className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-slate-500 sm:right-3 sm:top-3 sm:h-7 sm:w-7">
          <FaHeart className="text-[10px] sm:text-xs" />
        </span>
        <div className="flex h-28 items-center justify-center sm:h-40 lg:h-44">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover rounded-t-[22px]"
          />
        </div>
      </Link>

      <div className="pt-2 px-2 sm:pt-3">
        <Link to={`/products/${product.id}`} className="block">
          <h3 className="brand-heading text-base leading-5 text-slate-900 sm:text-lg lg:text-xl">
            {product.name}
          </h3>
        </Link>

        <div className="mt-1.5 flex flex-wrap gap-1">
          <span className="rounded-full bg-slate-200 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-700 sm:px-2 sm:text-[10px]">
            {category.label}
          </span>
          <span className="rounded-full bg-slate-200 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-700 sm:px-2 sm:text-[10px]">
            Clean
          </span>
          <span className="rounded-full bg-slate-200 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-700 sm:px-2 sm:text-[10px]">
            Packed
          </span>
        </div>

        <p className="desc-font mt-1.5 line-clamp-2 min-h-[42px] text-xs text-slate-600 sm:mt-2 sm:line-clamp-3 sm:min-h-[56px] sm:text-sm">
          {product.short}
        </p>
      </div>

      <div className="flex px-2 items-center justify-center gap-2 mb-4 mt-2">
        <a
          href={buildWhatsappLink(productMessage(product.name))}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-w-[120px] items-center justify-center gap-1.5 rounded-full bg-brand-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-brand-700 sm:min-w-[145px] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
        >
          <FaCartPlus className="text-xs" />
          Order Now
        </a>
      </div>
    </article>
  );
}
