import { X, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartDrawer({ open, onClose }) {
  const { items, inc, dec, removeItem, clear, total } = useCart();

  return (
    <div className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`}>
      {/* overlay */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      {/* panel */}
      <aside
        className={`absolute right-0 top-0 h-full w-[90%] sm:w-[420px] bg-white shadow-2xl p-4 transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-label="Корзина"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Корзина</h3>
          <button className="btn-ghost" aria-label="Закрыть" onClick={onClose}><X /></button>
        </div>

        {items.length === 0 ? (
          <div className="text-neutral-500 mt-8">Пока пусто. Добавь товары 🙂</div>
        ) : (
          <>
            <ul className="divide-y mt-4">
              {items.map((it) => (
                <li key={it.id} className="py-4 flex gap-3">
                  <img src={it.img} alt={it.name} className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <div className="font-medium leading-tight">{it.name}</div>
                    <div className="text-sm text-neutral-500">{it.color}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <button className="p-1 rounded-md border" onClick={() => dec(it.id)} aria-label="Минус">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center">{it.qty}</span>
                      <button className="p-1 rounded-md border" onClick={() => inc(it.id)} aria-label="Плюс">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">${(it.price * it.qty).toFixed(2)}</div>
                    <button className="mt-2 text-xs text-red-500 flex items-center gap-1" onClick={() => removeItem(it.id)}>
                      <Trash2 className="h-3.5 w-3.5" /> удалить
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600">Итого</span>
                <span className="text-lg font-bold">${total.toFixed(2)}</span>
              </div>
              <div className="mt-3 flex gap-2">
                <button className="btn flex-1 btn-primary">Перейти к оплате</button>
                <button className="btn flex-1 border" onClick={clear}>Очистить</button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
