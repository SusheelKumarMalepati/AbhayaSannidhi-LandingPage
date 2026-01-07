import { Code2, Mail } from "lucide-react";

interface SectionProps {
  id?: string;
}

export const DeveloperSection: React.FC<SectionProps> = ({ id }) => (
  <section id={id} className="py-28 bg-black">
    <div className="max-w-7xl mx-auto px-6">
      <div
        className="p-10 md:p-14 border border-white/5 rounded-[2.5rem]
        bg-gradient-to-b from-[#0b0b0b] to-black text-center"
      >
        {/* Icon */}
        <Code2 className="w-12 h-12 text-blue-500 mx-auto mb-6 animate-pulse-slow" />

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
          Open Invitation for Engineers
        </h2>

        {/* Context */}
        <p
          className="text-gray-500 mb-10 max-w-2xl mx-auto
          text-xs md:text-sm uppercase tracking-[0.28em] font-semibold leading-relaxed"
        >
          Participate as a contributor to a national public safety initiative —
          this is a voluntary, open-source effort driven by impact, not a hiring
          or internship program
        </p>

        {/* Roles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="p-6 rounded-xl bg-white/5 border border-white/5">
            <h5 className="text-saffron font-bold mb-2 tracking-wide">
              Backend
            </h5>
            <p className="text-xs text-gray-400 font-mono">
              Java / Spring Boot
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/5">
            <h5 className="text-saffron font-bold mb-2 tracking-wide">
              Frontend
            </h5>
            <p className="text-xs text-gray-400 font-mono">
              React / Vite / TypeScript
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/5">
            <h5 className="text-saffron font-bold mb-2 tracking-wide">
              AI & Systems Intelligence
            </h5>
            <p className="text-xs text-gray-400 font-mono">
              Python · Analytics · Future AI Phases
            </p>
          </div>
        </div>

        {/* Contact */}
        <a
          href="mailto:susheelmalepati2004@gmail.com?subject=Open Source Contribution — Abhaya Sannidhi SOS"
          className="inline-flex items-center gap-2 text-white/80
          hover:text-saffron transition font-inter font-medium"
        >
          <Mail className="w-5 h-5" />
          susheelmalepati2004@gmail.com
        </a>
      </div>
    </div>
  </section>
);
