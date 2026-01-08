import { SectionHeading } from "../ui/SectionHeading";

interface MentorshipProps {
  id?: string;
}

export const Mentorship: React.FC<MentorshipProps> = ({ id }) => {
  return (
    <section
      id={id}
      className="relative py-32 bg-obsidian text-white overflow-hidden"
    >
      {/* Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[70%] max-w-[900px] h-[420px] bg-saffron/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div>
          <SectionHeading
            title="Professional Guidance & Advisory Support"
            subtitle="Inviting experienced leaders to shape a national public safety initiative."
            light={true}
          />

          <p className="text-white/75 mb-6 leading-relaxed text-lg">
            Abhaya Sannidhi SOS is envisioned as a long-term civic safety
            platform. We respectfully invite senior professionals to offer
            strategic direction, governance insight, and system-level guidance.
          </p>

          <p className="text-white/60 leading-relaxed">
            We are looking to connect with professionals across:
          </p>

          <ul className="mt-5 space-y-2 text-white/75 list-disc list-inside">
            <li>Law Enforcement & Emergency Services</li>
            <li>Public Policy & Governance</li>
            <li>Disaster Management Authorities</li>
            <li>GovTech / CivicTech Architects</li>
            <li>System Architects & Technical Leads</li>
            <li>AI & Large-Scale Systems Experts</li>
          </ul>
        </div>

        {/* RIGHT CARD */}
        <div className="bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-[0_0_60px_rgba(255,140,0,0.08)]">
          <h3 className="text-2xl font-bold mb-4 text-white">
            Interested in Guiding This Initiative?
          </h3>

          <p className="text-white/65 mb-8 leading-relaxed">
            Share your background and perspective on how your experience can
            contribute to building resilient public safety systems across India.
          </p>

          <a
            href={`mailto:susheelmalepati2004@gmail.com?subject=Advisory Support – Abhaya Sannidhi SOS`}
            className="block text-center w-full bg-white text-black py-4 rounded-xl font-bold hover:bg-saffron hover:text-white transition"
          >
            Contact Core Team via Email
          </a>
        </div>
      </div>
    </section>
  );
};
