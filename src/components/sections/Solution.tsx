import { motion } from "framer-motion";
import { Shield, Zap, Database } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

interface SolutionProps {
  id?: string;
}

export const Solution: React.FC<SolutionProps> = ({ id }) => (
  <section
    id={id} // dynamic id for router navigation
    className="py-32 border-y border-white/5 bg-black relative overflow-hidden"
  >
    {/* Background Blur */}
    <div className="absolute inset-0 bg-blue-900/10 blur-[180px]" />

    <div className="relative max-w-6xl mx-auto px-6">
      <SectionHeading
        title="A Unified Safety Framework"
        subtitle="Abhaya Sannidhi SOS connects citizens, temples, and emergency responders into a single, reliable public safety system."
        light // white subtitle for dark bg
      />

      <div className="mt-16 grid md:grid-cols-3 gap-8">
        {[
          {
            icon: <Shield className="text-blue-500" size={28} />,
            title: "Centralized SOS Command",
            description:
              "All emergency signals flow through a secure, role-based system linking temple authorities, police, and responders for coordinated action.",
          },
          {
            icon: <Zap className="text-saffron" size={28} />,
            title: "Optimized for Low Connectivity",
            description:
              "Operates reliably in small towns, pilgrimage centers, and dense temple complexes even with inconsistent network coverage.",
          },
          {
            icon: <Database className="text-green-500" size={28} />,
            title: "Actionable Incident Logs",
            description:
              "Every SOS event is logged with time, location, and resolution, enabling accountability and data-driven improvements.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="text-xl font-playfair font-bold mb-3">
              {item.title}
            </h3>
            <p className="text-gray-400 leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
