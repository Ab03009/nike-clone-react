export default function Footer() {
    return (
      <footer className="border-t">
        <div className="container py-10 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {["Help", "About", "Guides", "Follow"].map(h => (
            <div key={h}>
              <h4 className="font-semibold mb-3">{h}</h4>
              <ul className="space-y-2 text-sm text-neutral-500">
                <li><a href="#">Orders</a></li>
                <li><a href="#">Shipping</a></li>
                <li><a href="#">Returns</a></li>
              </ul>
            </div>
          ))}
        </div>
        <div className="text-center text-xs text-neutral-500 pb-8">© {new Date().getFullYear()} Not Nike™ — demo project</div>
      </footer>
    );
  }
  