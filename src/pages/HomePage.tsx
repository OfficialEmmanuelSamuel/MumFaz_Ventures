import {
  FaDrumstickBite,
  FaFish,
  FaLayerGroup,
  FaPepperHot,
  FaSeedling,
} from "react-icons/fa";
import { Button } from "../components/Button";
import { ProductCard } from "../components/ProductCard";
import { CATEGORY_META, CATEGORY_ORDER, PRODUCTS } from "../data/products";
import { buildWhatsappLink, productMessage } from "../utils/whatsapp";

const heroImages = [
  "/images/Fresh_Prawns.jpg",
  "/images/driedfish.jpg",
  "/images/goatmeat.jpg",
  "/images/Smokefish.jpg",
];

const categoryIconMap = {
  "fa-fish": FaFish,
  "fa-drumstick-bite": FaDrumstickBite,
  "fa-seedling": FaSeedling,
  "fa-pepper-hot": FaPepperHot,
  "fa-layer-group": FaLayerGroup,
} as const;

export function HomePage() {
  const featured = PRODUCTS.filter((item) => item.bestSeller).slice(0, 6);

  return (
    <div className="space-y-10">
      <section className="anim-rise grid mx-auto gap-8 p-6 lg:max-w-7xl lg:grid-cols-2">
        <div className="self-center">
          <p className="desc-font text-xs font-bold uppercase tracking-widest text-amber-600">
            Premium Local Food Brand
          </p>
          <h1 className="brand-heading mt-2 text-4xl text-slate-900 md:text-5xl">
            Fresh, Clean and Ready-to-Cook Foodstuffs Delivered to You
          </h1>
          <p className="desc-font mt-3 text-slate-600">
            Premium dried fish, ponmo, flour and local staples, neatly packaged
            and ready for your kitchen.
          </p>
          <p className="desc-font mt-2 font-semibold text-emerald-700">
            We deliver home and abroad.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href={buildWhatsappLink(productMessage("General order"))}
              target="_blank"
              rel="noreferrer"
              className="soft-pulse px-10"
            >
              Order Now
            </Button>
            <Button to="/products" variant="secondary">
              Browse Products
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {heroImages.map((src) => (
            <img
              key={src}
              src={src}
              alt="MumFaz product"
              className="hover-zoom h-44 w-full rounded-2xl object-cover sm:h-52"
            />
          ))}
        </div>
      </section>

      <section className="anim-rise anim-delay-1 flex items-center bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-12 text-white shadow-soft lg:justify-between">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 lg:flex-row lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className="desc-font text-center text-xs font-bold uppercase tracking-wider text-emerald-100">
              Today Categories
            </p>
            <h2 className="brand-heading text-center text-3xl">
              Our Categories
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6">
            {CATEGORY_ORDER.map((key) => {
              const item = CATEGORY_META[key];
              const Icon =
                categoryIconMap[item.icon as keyof typeof categoryIconMap];

              return (
                <article
                  key={key}
                  className="hover-lift mx-auto w-full max-w-[180px] rounded-[999px] bg-white px-4 py-4 text-center text-blue-950 sm:max-w-[165px] lg:max-w-[132px]"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-700 text-white">
                    <Icon />
                  </span>
                  <img
                    src={item.image}
                    alt={item.label}
                    className="mx-auto mt-3 h-[78px] w-[78px] rounded-full object-cover sm:h-[72px] sm:w-[72px]"
                  />
                  <h3 className="brand-heading mt-2 text-lg leading-5 sm:text-base">
                    {item.label}
                  </h3>
                  <p className="desc-font mt-1 text-xs leading-4 sm:text-[11px]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="anim-rise anim-delay-2 mx-auto max-w-9xl space-y-6 px-2">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="brand-heading text-xl">Featured Best Sellers</h2>
          <Button
            to="/products"
            size="sm"
            className="bg-slate-900 text-white hover:bg-slate-800 hover:text-white"
          >
            View full menu
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="anim-rise anim-delay-2 mx-auto w-full bg-gradient-to-r from-brand-500 to-brand-700 p-6 shadow-soft lg:p-8">
        <div className="lg:max-w-5xl mx-auto space-y-6">
          <div className="mb-4">
            <p className="desc-font text-xs font-bold uppercase tracking-wider text-white">
              Why Choose Us
            </p>
            <h2 className="brand-heading text-2xl text-white">
              Trusted Quality, Always
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <article className="hover-lift rounded-2xl shadow-sm shadow-slate-200 bg-slate-50 p-5">
              <h3 className="brand-heading text-xl">
                Clean and Hygienic Packaging
              </h3>
              <p className="desc-font mt-2 text-sm text-slate-600">
                Every package is handled with strict hygiene and sealed for
                freshness.
              </p>
            </article>
            <article className="hover-lift rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="brand-heading text-xl">Quality Assured</h3>
              <p className="desc-font mt-2 text-sm text-slate-600">
                Only trusted sources and carefully checked products make it to
                your kitchen.
              </p>
            </article>
            <article className="hover-lift rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="brand-heading text-xl">Long Shelf Life</h3>
              <p className="desc-font mt-2 text-sm text-slate-600">
                Well processed products that remain fresh and usable for longer
                storage.
              </p>
            </article>
            <article className="hover-lift rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="brand-heading text-xl">
                Delivery Home and Abroad
              </h3>
              <p className="desc-font mt-2 text-sm text-slate-600">
                Reliable dispatch across Nigeria and international destinations.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="anim-rise anim-delay-3 mx-auto w-full bg-gradient-to-r p-6 lg:p-8">
        <div className="lg:max-w-5xl mx-auto space-y-6">
          <div className="mb-4">
            <p className="desc-font text-xs font-bold uppercase tracking-wider text-blue-950">
              Fast Process
            </p>
            <h2 className="brand-heading text-2xl">How to Order</h2>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "1",
                "Browse Products",
                "Check our menu and select what you need.",
              ],
              ["2", "Click WhatsApp", "Tap any Chat to Order button."],
              [
                "3",
                "Send Your Order",
                "Tell us quantity, delivery location and timeline.",
              ],
              [
                "4",
                "Get Delivery",
                "We process quickly and deliver to your destination.",
              ],
            ].map(([num, title, text]) => (
                <article
                  key={num}
                  className="hover-lift rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-white">
                  {num}
                </span>
                <h3 className="brand-heading text-xl text-slate-900">
                  {title}
                </h3>
                </div>
                
                <p className="desc-font mt-2 text-sm text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
