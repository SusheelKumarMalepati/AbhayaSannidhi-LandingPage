import { SectionHeading } from "../ui/SectionHeading";

interface MentorshipProps {
  id?: string;
}

export const Mentorship: React.FC<MentorshipProps> = ({ id }) => {
  return (
    <section
      id={id} // dynamic id
      className="py-32 bg-white text-black rounded-t-[3rem]"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div className="max-sm:w-[90vw]">
          <SectionHeading
            title="Professional Guidance & Advisory Support"
            subtitle="Seeking experienced leaders to guide a national public safety initiative."
            light={false} // keeps subtitle text dark for white bg
          />

          <p className="text-gray-700 mb-6 leading-relaxed text-lg">
            Abhaya Sannidhi SOS is envisioned as a long-term civic safety
            platform. We respectfully invite senior professionals to provide
            strategic guidance, governance insight, and architectural direction.
          </p>

          <p className="text-gray-600 leading-relaxed">
            We are looking to connect with experts for guidance in:
          </p>

          <ul className="mt-4 space-y-2 text-gray-700 list-disc list-inside">
            <li>Law Enforcement & Emergency Services</li>
            <li>Public Policy & Governance</li>
            <li>Disaster Management Authorities</li>
            <li>GovTech / CivicTech Architects</li>
            <li>System Architects & Technical Leads</li>
            <li>AI & Large-Scale Systems Experts</li>
          </ul>
        </div>

        {/* RIGHT CARD */}
        <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-xl max-sm:p-0">
          <h3 className="text-2xl font-bold mb-4">
            Interested in Guiding This Initiative?
          </h3>

          <p className="text-gray-600 mb-8 leading-relaxed">
            Reach out to us directly with your background and how you believe
            your experience can contribute to strengthening public safety
            systems across India.
          </p>

          <a
            href={`mailto:susheelmalepati2004@gmail.com?subject=Advisory Support – Abhaya Sannidhi SOS`}
            className="block text-center w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-saffron transition"
          >
            Contact Core Team via Email(susheelmalepati2004@gmail.com)
          </a>
        </div>
      </div>
    </section>
  );
};
