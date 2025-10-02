import { useState } from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import { CartProvider } from "./context/CartContext";
import { LikesProvider } from "./context/LikesContext";

export default function App() {
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <LikesProvider>
        <div className="min-h-screen bg-white text-black">
          <NavBar onSearch={setQuery} initialQuery={query} onCartClick={() => setCartOpen(true)} />
          <Hero />
          <ProductGrid query={query} />
          <Footer />
          <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        </div>
      </LikesProvider>
    </CartProvider>
  );
}
