import { PRODUCTS } from "../data/products";
import ProductCard from "./ProductCard";

function normalize(str = "") {
  return str.toLowerCase().normalize("NFKD").replace(/\p{Diacritic}/gu, "");
}

export default function ProductGrid({ query = "" }) {
  const q = normalize(query.trim());
  const filtered = q
    ? PRODUCTS.filter((p) =>
        normalize(`${p.name} ${p.color} ${p.tag}`).includes(q)
      )
    : PRODUCTS;

  return (
    <section className="container py-10">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl sm:text-3xl font-bold">Trending</h2>
        <a className="text-sm underline underline-offset-4" href="#">
          Все товары
        </a>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 text-neutral-500">
          Ничего не найдено по запросу <span className="font-medium">“{query}”</span>.
          Попробуй другое слово.
        </div>
      ) : (
        <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </section>
  );
}
