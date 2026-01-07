import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

interface InvestmentProps {
  id?: string;
}

export const Investment: React.FC<InvestmentProps> = ({ id }) => (
  <section
    id={id} // now dynamically settable via props
    className="py-32 bg-gradient-to-br from-blue-900 via-black to-black border-y border-blue-900/30"
  >
    <div className="max-w-7xl mx-auto px-6 text-center">
      <SectionHeading
        title="National Public Safety Potential"
        subtitle="Abhaya Sannidhi SOS is envisioned as a long-term civic safety infrastructure for temples, towns, and public institutions across India."
        light
      />

      <div className="grid md:grid-cols-3 gap-10 mb-20">
        {[
          {
            label: "Public Reach",
            value: "Millions Daily",
            sub: "Temples & pilgrimage centers with high footfall",
          },
          {
            label: "Strategic Value",
            value: "GovTech Ready",
            sub: "Designed for police, administration & civic adoption",
          },
          {
            label: "Future Capability",
            value: "AI-Driven Safety",
            sub: "Crowd insights, predictive alerts & response optimization",
          },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            viewport={{ once: true }}
            className="p-10 border border-white/10 rounded-[2.5rem] bg-white/5 backdrop-blur-lg"
          >
            <h4 className="text-saffron text-xs font-black uppercase tracking-[0.3em] mb-4">
              {stat.label}
            </h4>
            <div className="text-4xl font-playfair font-bold mb-3">
              {stat.value}
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* CTA Button with Mailto + Subject + Body */}
      <a
        href={`mailto:susheelmalepati2004@gmail.com?subject=Abhaya%20Sannidhi%20Strategic%20Discussion&body=Dear%20Team%2C%0D%0A%0D%0AI%20am%20interested%20in%20exploring%20strategic%20partnership%20opportunities%20with%20Abhaya%20Sannidhi%20SOS.%20Please%20share%20more%20details%20about%20collaboration.%0D%0A%0D%0AThank%20you.`}
        className="inline-block bg-black text-white px-14 py-5 rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:bg-saffron hover:text-white transition transform hover:scale-105"
      >
        Initiate Strategic Discussion
      </a>
    </div>
  </section>
);
