import logo from "../../assets/Logo Image.png";

export const Footer = () => (
  <footer className="bg-obsidian border-t border-white/5 font-inter">
    <div className="max-w-7xl mx-auto px-6 py-16 sm:py-20">
      <div className="flex flex-col items-center text-center gap-6">
        {/* Logo + Name */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 opacity-90">
          <img
            src={logo}
            alt="Abhaya Sannidhi SOS Logo"
            className="h-10 sm:h-12 w-auto
              drop-shadow-[0_0_14px_rgba(255,140,0,0.25)]
              sm:animate-pulse-slow"
          />

          <span className="text-2xl sm:text-3xl font-playfair font-bold tracking-tight">
            Abhaya <span className="text-saffron">Sannidhi</span>
          </span>
        </div>

        {/* Motto */}
        <p
          className="text-lg sm:text-xl md:text-2xl
            font-playfair font-semibold italic tracking-wide
            bg-clip-text text-transparent
            bg-gradient-to-r from-gold via-saffron to-yellow-600
            drop-shadow-[0_0_8px_rgba(255,200,50,0.45)]"
        >
          Rakshanam Paramam Dharmaḥ
        </p>

        {/* Divider */}
        <div className="h-px w-32 sm:w-48 bg-gradient-to-r from-transparent via-white/20 to-transparent my-4" />

        {/* Links */}
        <nav className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-xs sm:text-sm text-gray-400 uppercase tracking-widest font-semibold">
          <div className="flex flex-col md:flex-row gap-6 text-sm text-gray-400 uppercase tracking-widest font-semibold mb-8">
            <a href="/privacy-policy" className="hover:text-saffron transition">
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              className="hover:text-saffron transition"
            >
              Terms of Service
            </a>
          </div>
        </nav>

        {/* Copyright */}
        <p className="text-xs sm:text-sm text-gray-500 tracking-wide leading-relaxed mt-4">
          © 2026 Abhaya Sannidhi SOS — A Public Safety Initiative
          <br className="hidden sm:block" />
          Serving temples, towns, and communities across India.
        </p>
      </div>
    </div>
  </footer>
);
