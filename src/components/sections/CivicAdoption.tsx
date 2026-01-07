import { Landmark, ShieldCheck, Map } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

interface SectionProps {
  id?: string;
}

export const CivicAdoption: React.FC<SectionProps> = ({ id }) => (
  <section id={id} className="py-32 bg-black border-y border-white/5">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <SectionHeading
        title="Institutional Adoption & Civic Participation"
        subtitle="Abhaya Sannidhi SOS invites temples, police departments, and local administrations to adopt, pilot, and strengthen public safety infrastructure."
        light
      />

      <div className="grid md:grid-cols-3 gap-10 mb-16">
        {[
          {
            icon: <Landmark size={32} />,
            title: "Temple & Pilgrimage Authorities",
            desc: "Enhance on-ground safety during festivals, peak darshan hours, and daily operations with structured emergency response workflows.",
          },
          {
            icon: <ShieldCheck size={32} />,
            title: "Police & Emergency Services",
            desc: "Enable faster incident awareness, coordinated response, and accountability through a unified SOS and location-based alert system.",
          },
          {
            icon: <Map size={32} />,
            title: "Small Towns & Rural Villages",
            desc: "Deploy a lightweight, reliable public safety system designed for low-connectivity regions and limited infrastructure.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            viewport={{ once: true }}
            className="p-10 border border-white/10 rounded-[2.5rem] bg-white/5 backdrop-blur-lg"
          >
            <div className="text-saffron mb-4 flex justify-center">
              {item.icon}
            </div>
            <h4 className="text-lg font-bold mb-3">{item.title}</h4>
            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <p className="max-w-3xl mx-auto text-gray-400 text-sm leading-relaxed mb-10">
        Abhaya Sannidhi SOS is a public safety initiative built for real-world
        adoption. We welcome institutions seeking a structured, transparent, and
        technology-driven approach to emergency preparedness and response.
      </p>

      <a
        href="mailto:susheelmalepati2004@gmail.com?subject=Request for Civic Adoption of Abhaya Sannidhi SOS"
        className="inline-block bg-black text-white px-14 py-5 rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:bg-saffron hover:text-white transition transform hover:scale-105"
      >
        Request Institutional Adoption
      </a>
    </div>
  </section>
);
