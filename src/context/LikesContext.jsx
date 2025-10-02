import { createContext, useContext, useEffect, useMemo, useState } from "react";

const LikesContext = createContext(null);
const LS_KEY = "likes_v1";

export function LikesProvider({ children }) {
  const [liked, setLiked] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(liked));
  }, [liked]);

  const toggle = (id) =>
    setLiked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const isLiked = (id) => liked.includes(id);

  const value = useMemo(() => ({ liked, toggle, isLiked }), [liked]);
  return <LikesContext.Provider value={value}>{children}</LikesContext.Provider>;
}

export function useLikes() {
  const ctx = useContext(LikesContext);
  if (!ctx) throw new Error("useLikes must be used within <LikesProvider>");
  return ctx;
}
