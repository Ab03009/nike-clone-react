import { motion } from "framer-motion";
import { Heart, ChevronRight } from "lucide-react";
import Rating from "./Rating";
import { useCart } from "../context/CartContext";
import { useLikes } from "../context/LikesContext";

export default function ProductCard({ p }) {
  const { addItem } = useCart();
  const { isLiked, toggle } = useLikes();
  const liked = isLiked(p.id);

  return (
    <motion.div layout whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 20 }} className="group">
      <div className="card overflow-hidden">
        <div className="relative">
          <img
            src={p.img}
            alt={p.name}
            className="h-64 w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />

          {/* бейдж в углу слева */}
          <span className="absolute left-3 top-3 text-xs bg-black/80 text-white px-2 py-1 rounded-full">
            {p.tag}
          </span>

          {/* сердечко — лайк */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); toggle(p.id); }}
            aria-pressed={liked}
            aria-label={liked ? "Убрать из избранного" : "Добавить в избранное"}
            className={`absolute right-3 top-3 p-2 rounded-full transition
              ${liked ? "bg-red-50" : "bg-white/80 backdrop-blur hover:bg-white"}`}
          >
            <Heart
              className={`h-4 w-4 ${liked ? "text-red-500" : ""}`}
              {...(liked ? { fill: "currentColor" } : {})}
            />
          </button>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-medium leading-tight">{p.name}</h3>
              <p className="text-sm text-neutral-500">{p.color}</p>
            </div>
            <p className="font-semibold">${p.price.toFixed(2)}</p>
          </div>

          <div className="mt-2"><Rating value={p.rating} /></div>

          <button className="btn btn-primary w-full mt-3" onClick={() => addItem(p)}>
            В корзину <ChevronRight className="ml-1 h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
