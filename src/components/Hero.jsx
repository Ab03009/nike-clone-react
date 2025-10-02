export default function Hero() {
    return (
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80 z-10" />
        <img
          src="https://mir-s3-cdn-cf.behance.net/project_modules/fs/d5d2a227881689.5636c2c24c261.jpg"
          alt="Hero"
          className="h-[70vh] w-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="container">
            <div className="max-w-xl text-white">
              <h1 className="text-4xl sm:text-6xl font-extrabold leading-[1.05] tracking-tight">Run the Day</h1>
              <p className="mt-3 sm:text-lg text-white/90">Ultralight. Responsive. Built to move with you.</p>
              <div className="mt-6 flex gap-3">
                <a href="#" className="btn btn-primary rounded-2xl">Shop Men</a>
                <a href="#" className="btn rounded-2xl border">Shop Women</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  