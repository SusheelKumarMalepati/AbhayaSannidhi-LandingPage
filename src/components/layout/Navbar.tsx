import { useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import logo from "../../assets/Logo Image.png";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Vision", to: "vision" },
    // { label: "Contribute", to: "development" },
    { label: "Mentorship", to: "mentors" },
    // { label: "Collaboration", to: "adoption" },
    // { label: "Invest", to: "invest" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Abhaya Sannidhi SOS Logo"
            className="h-10 sm:h-12 w-auto
              drop-shadow-[0_0_10px_rgba(255,140,0,0.25)]
              sm:animate-pulse-slow"
          />
          <span className="text-xl sm:text-2xl md:text-3xl font-playfair font-bold tracking-tight">
            Abhaya <span className="text-saffron">Sannidhi</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-xs lg:text-sm font-bold tracking-widest text-gray-400 uppercase">
          {navItems.map((item, idx) => (
            <ScrollLink
              key={idx}
              to={item.to}
              spy
              smooth="linear"
              duration={800}
              offset={-80}
              className="cursor-pointer hover:text-saffron transition"
              activeClass="text-saffron"
            >
              {item.label}
            </ScrollLink>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-xs uppercase tracking-widest text-gray-400 font-semibold"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/5">
          <div className="flex flex-col items-center gap-6 py-8 text-sm font-bold tracking-widest uppercase text-gray-400">
            {navItems.map((item, idx) => (
              <ScrollLink
                key={idx}
                to={item.to}
                spy
                smooth="linear"
                duration={800}
                offset={-80}
                onClick={() => setOpen(false)}
                className="cursor-pointer hover:text-saffron transition"
                activeClass="text-saffron"
              >
                {item.label}
              </ScrollLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
