import { useMemo, useState, useEffect, useRef } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import useDebounce from "../hooks/useDebounce";
import { useCart } from "../context/CartContext";

export default function NavBar({ onSearch, initialQuery = "", onCartClick }) {
  const [open, setOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState(initialQuery);
  const debounced = useDebounce(localQuery, 300);
  const inputRef = useRef(null);
  const { count } = useCart();

  useEffect(() => { onSearch?.(debounced); }, [debounced, onSearch]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault(); inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const navLinks = useMemo(() => ["New & Featured", "Men", "Women", "Kids", "Sale", "SNKRS"], []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
      <div className="container">
        <div className="h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button className="md:hidden" aria-label="Открыть меню" onClick={() => setOpen(true)}><Menu /></button>
            <a href="#" className="text-2xl font-extrabold tracking-tight">NIKE</a>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((l) => (
              <a key={l} href="#" className="text-sm hover:underline underline-offset-4">{l}</a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <form className="hidden sm:flex items-center gap-2 rounded-full border px-3 py-1.5" onSubmit={(e)=>e.preventDefault()}>
              <Search className="h-4 w-4" />
              <input
                ref={inputRef}
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Поиск"
                className="input h-6 border-0 p-0"
              />
              {localQuery && (
                <button type="button" onClick={() => setLocalQuery("")} className="text-xs text-neutral-500">✕</button>
              )}
            </form>

            <button className="btn-ghost relative" aria-label="Корзина" onClick={onCartClick}>
              <ShoppingBag />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full bg-black text-white text-[10px] leading-[18px] text-center px-[5px]">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* мобильное меню (как было) */}
      {open && (
        <div className="fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-80 bg-white p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold">Menu</span>
              <button aria-label="Закрыть меню" onClick={() => setOpen(false)}><X /></button>
            </div>
            <div className="mt-4 flex flex-col">
              {navLinks.map((l) => (
                <a key={l} href="#" className="py-3 border-b">{l}</a>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-full border px-3 py-1.5">
              <Search className="h-4 w-4" />
              <input
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Поиск"
                className="input h-6 border-0 p-0"
              />
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
