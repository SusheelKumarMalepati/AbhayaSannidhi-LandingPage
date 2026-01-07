import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import logo from "../../assets/Logo Image.png";

interface HeroProps {
  id?: string;
}

export const Hero: React.FC<HeroProps> = ({ id }) => (
  <section
    id={id}
    className="relative min-h-screen flex items-center pt-28 overflow-hidden bg-obsidian"
  >
    {/* Ambient Glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] max-w-[880px] h-[480px] bg-saffron/10 rounded-full blur-[140px] pointer-events-none" />

    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex justify-center md:justify-start w-full md:w-2/5"
        >
          <img
            src={logo}
            alt="Abhaya Sannidhi SOS Logo"
            className="w-32 sm:w-36 md:w-44 lg:w-full drop-shadow-[0_0_32px_rgba(255,140,0,0.25)] select-none"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col justify-center text-center md:text-left w-full md:w-3/5 lg:ml-16"
        >
          {/* Title */}
          <br />
          <h1 className="font-playfair font-bold mb-4  leading-tight">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              Abhaya&nbsp;Sannidhi
            </span>
            <span className="block text-2xl sm:text-3xl md:text-4xl text-saffron tracking-widest mt-1">
              SOS
            </span>
          </h1>

          {/* Motto */}
          <p className="text-lg sm:text-xl md:text-2xl font-playfair italic mb-6 bg-gradient-to-r from-gold via-saffron to-yellow-600 bg-clip-text text-transparent">
            Rakshanam Paramam Dharmaḥ
          </p>

          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-full md:max-w-2xl mb-10 leading-relaxed font-inter">
            A public safety and emergency response platform designed for
            temples, pilgrimage centers, and small towns — built on trust,
            cultural responsibility, and rapid action.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center md:justify-start">
            <ScrollLink
              to="vision"
              smooth={true}
              duration={600}
              offset={-80}
              className="cursor-pointer bg-white text-black px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-saffron hover:text-white transition"
            >
              Project Vision <ChevronRight size={20} />
            </ScrollLink>
            <ScrollLink
              to="mentors"
              smooth={true}
              duration={600}
              offset={-80}
              className="cursor-pointer border border-white/15 bg-white/5 px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-bold text-white hover:bg-white/10 transition"
            >
              Guidance & Support
            </ScrollLink>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
