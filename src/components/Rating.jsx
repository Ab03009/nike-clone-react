import { Star } from "lucide-react";

export default function Rating({ value }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center gap-1" aria-label={`Рейтинг ${value} из 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < full ? "fill-current" : half && i === full ? "fill-current/50" : "fill-transparent"}`}
        />
      ))}
    </div>
  );
}
