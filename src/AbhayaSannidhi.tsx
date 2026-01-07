import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Bell,
  Activity,
  Lock,
  MapPin,
  Users,
  Cpu,
  Globe,
  ChevronRight,
  Mail,
  Phone,
  Scale,
  Zap,
  HeartHandshake,
  Code2,
  AlertTriangle,
  Database,
} from "lucide-react";

// --- Types & Interfaces ---
interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface StepProps {
  number: string;
  title: string;
  description: string;
}

// --- Sub-Components ---

const SectionHeading: React.FC<{
  title: string;
  subtitle: string;
  light?: boolean;
}> = ({ title, subtitle, light }) => (
  <div className="text-center mb-16 px-4">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-3xl md:text-5xl font-serif font-bold mb-4 ${
        light
          ? "text-white"
          : "text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-orange-400 to-yellow-600"
      }`}
    >
      {title}
    </motion.h2>
    <div className="h-1 w-24 bg-blue-600 mx-auto mb-6"></div>
    <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
      {subtitle}
    </p>
  </div>
);

const FeatureCard: React.FC<FeatureProps> = ({ icon, title, description }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-orange-500/50 transition-all group"
  >
    <div className="mb-6 p-3 bg-orange-500/10 w-fit rounded-xl text-orange-500 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

// --- Main Component ---

export const AbhayaSannidhi: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500/30 font-sans">
      {/* 1. NAVIGATION */}
      <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Shield className="text-orange-500 w-8 h-8" />
              <div className="absolute inset-0 bg-orange-500 blur-lg opacity-20 animate-pulse"></div>
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase font-serif">
              Abhaya <span className="text-orange-500">Sannidhi</span>
            </span>
          </div>
          <div className="hidden lg:flex gap-10 text-xs font-bold tracking-widest uppercase text-gray-400">
            <a href="#vision" className="hover:text-orange-500 transition">
              Vision
            </a>
            <a href="#solution" className="hover:text-orange-500 transition">
              Solution
            </a>
            <a href="#invest" className="hover:text-orange-500 transition">
              Investment
            </a>
            <a href="#mentors" className="hover:text-orange-500 transition">
              Guidance
            </a>
          </div>
          <button className="bg-gradient-to-r from-orange-600 to-yellow-600 px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:shadow-[0_0_20px_rgba(234,88,12,0.4)] transition-all">
            Get Involved
          </button>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Divine Glow background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-orange-600/10 rounded-full blur-[160px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/5 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-200">
              National Safety Initiative
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-serif font-bold mb-6 tracking-tight leading-none"
          >
            Abhaya-Sannidhi{" "}
            <span className="text-orange-500 block md:inline underline underline-offset-[12px] decoration-blue-600">
              SOS
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-3xl text-yellow-500/80 font-serif italic mb-10"
          >
            "Rakshanam Paramam Dharmaḥ"
          </motion.p>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-12 leading-relaxed"
          >
            Revolutionizing public safety in India's spiritual heartlands
            through real-time technology, instant emergency response, and
            unified coordination.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-5 justify-center"
          >
            <button className="group bg-white text-black px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-orange-500 hover:text-white transition-all duration-300">
              Explore the Vision{" "}
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>
            <button className="border border-white/10 bg-white/5 backdrop-blur-md px-10 py-5 rounded-2xl font-bold hover:bg-white/10 transition-all">
              Connect for Partnership
            </button>
          </motion.div>
        </div>
      </section>

      {/* 3. PROBLEM STATEMENT */}
      <section id="vision" className="py-32 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title="The Critical Challenge"
            subtitle="The density of devotees during festivals often overwhelms traditional safety measures. We address these high-risk gaps."
          />
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: <AlertTriangle />,
                title: "Crowd Vulnerability",
                desc: "Small towns lack the real-time dynamic tracking required to prevent overcrowding and stampede risks.",
              },
              {
                icon: <Activity />,
                title: "Response Latency",
                desc: "Seconds save lives, yet traditional emergency channels suffer from coordination delays and miscommunication.",
              },
              {
                icon: <Globe />,
                title: "Rural Connectivity",
                desc: "Critical safety systems often fail in low-infrastructure pilgrimage zones where connectivity is inconsistent.",
              },
            ].map((item, idx) => (
              <FeatureCard
                key={idx}
                icon={item.icon}
                title={item.title}
                description={item.desc}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE SOLUTION */}
      <section
        id="solution"
        className="py-32 border-y border-white/5 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 text-blue-500">
              Divine Security, <br />
              <span className="text-white">Modern Vigilance.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Our platform serves as a decentralized nervous system for
              authorities. It enables seamless role-based coordination between
              temple trusts, local police, and medical responders.
            </p>
            <div className="space-y-6">
              {[
                {
                  label: "Centralized SOS Response",
                  icon: <Bell className="text-orange-500" />,
                },
                {
                  label: "Location-Aware Intelligence",
                  icon: <MapPin className="text-orange-500" />,
                },
                {
                  label: "High-Density Scalability",
                  icon: <Users className="text-orange-500" />,
                },
              ].map((point, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5"
                >
                  {point.icon}
                  <span className="font-bold tracking-tight">
                    {point.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-600/20 blur-[100px]"></div>
            <div className="relative z-10 p-2 border border-white/10 rounded-[2.5rem] bg-gradient-to-b from-gray-900 to-black overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1540324155974-7523202daa3f?auto=format&fit=crop&q=80&w=1200"
                alt="Pilgrimage Safety"
                className="rounded-[2rem] opacity-60 group-hover:opacity-100 transition duration-1000"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-orange-600 p-8 rounded-full shadow-[0_0_50px_rgba(234,88,12,0.6)] animate-pulse">
                  <Shield className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. CORE FEATURES (VERSION 1) */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title="Version 1.0 Architecture"
            subtitle="Built for speed, built for reliability, built for the public."
          />
          <div className="grid md:grid-cols-4 gap-6">
            <FeatureCard
              icon={<Zap />}
              title="One-Tap Activation"
              description="Instant SOS trigger for pilgrims with zero-friction UX."
            />
            <FeatureCard
              icon={<Database />}
              title="Secure Auth"
              description="JWT-based security ensuring only verified responders act."
            />
            <FeatureCard
              icon={<Lock />}
              title="Privacy First"
              description="Encrypted data handling following strict public safety norms."
            />
            <FeatureCard
              icon={<Cpu />}
              title="Incident Lifecycle"
              description="End-to-end tracking from alert trigger to incident resolution."
            />
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="py-32 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title="The Response Cycle"
            subtitle="A structured flow that bridges the gap between distress and help."
          />
          <div className="grid md:grid-cols-4 gap-8 relative">
            {[
              {
                num: "01",
                title: "SOS Trigger",
                desc: "User activates SOS via the Abhaya platform.",
              },
              {
                num: "02",
                title: "Geo-Capture",
                desc: "Precise coordinates are sent to the local hub.",
              },
              {
                num: "03",
                title: "Alert Broadcast",
                desc: "Authorities & first responders receive push alerts.",
              },
              {
                num: "04",
                title: "Resolution",
                desc: "Help arrives; incident is logged and closed.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="relative z-10 bg-black p-8 rounded-3xl border border-white/10"
              >
                <span className="text-4xl font-black text-orange-500/20 block mb-4">
                  {step.num}
                </span>
                <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY INVEST IN ABHAYA SANNIDHI */}
      <section
        id="invest"
        className="py-32 bg-gradient-to-br from-blue-900 via-blue-950 to-black relative"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-black/40 backdrop-blur-3xl p-12 md:p-20 rounded-[3rem] border border-blue-500/30 text-center">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">
              Strategic Opportunity
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto mb-16 leading-relaxed">
              Abhaya Sannidhi is scaling a national safety framework for a
              market involving over 500 million annual pilgrims. We offer high
              social impact paired with immense institutional scalability.
            </p>
            <div className="grid md:grid-cols-3 gap-10 text-left mb-16">
              <div className="border-l-2 border-orange-500 pl-6">
                <h4 className="text-2xl font-bold mb-2 italic">
                  Scalable Model
                </h4>
                <p className="text-blue-200/60 text-sm">
                  State-wide deployment ready across pilgrimage circuits.
                </p>
              </div>
              <div className="border-l-2 border-orange-500 pl-6">
                <h4 className="text-2xl font-bold mb-2 italic">
                  Civic Alignment
                </h4>
                <p className="text-blue-200/60 text-sm">
                  Strong synergy with Police and Administration goals.
                </p>
              </div>
              <div className="border-l-2 border-orange-500 pl-6">
                <h4 className="text-2xl font-bold mb-2 italic">
                  Long-Term Value
                </h4>
                <p className="text-blue-200/60 text-sm">
                  Standardizing safety in a high-growth religious tourism
                  sector.
                </p>
              </div>
            </div>
            <button className="bg-orange-600 hover:bg-orange-500 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-[0_20px_40px_rgba(234,88,12,0.3)]">
              Partner with Us
            </button>
          </div>
        </div>
      </section>

      {/* 8. ROADMAP & INNOVATION */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title="Future Roadmap"
            subtitle="Moving beyond SOS into predictive AI safety analytics."
          />
          <div className="space-y-12 max-w-4xl mx-auto">
            {[
              {
                title: "Responder Communication",
                desc: "Encrypted internal channels for authorities to sync in real-time.",
                date: "Q2 2026",
              },
              {
                title: "Predictive Analytics",
                desc: "AI-driven crowd density monitoring and bottleneck prediction.",
                date: "Q4 2026",
                highlighted: true,
              },
              {
                title: "Multi-Language Support",
                desc: "Ensuring safety is accessible in every Indian regional dialect.",
                date: "Q1 2027",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex items-center gap-10 p-8 rounded-3xl border transition-all ${
                  item.highlighted
                    ? "bg-orange-500/10 border-orange-500/40"
                    : "bg-white/5 border-white/5"
                }`}
              >
                <div className="hidden md:block">
                  <span className="text-orange-500 font-black text-sm">
                    {item.date}
                  </span>
                </div>
                <div>
                  <h4 className="text-2xl font-bold mb-2">{item.title}</h4>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. MENTORSHIP & GUIDANCE */}
      <section
        id="mentors"
        className="py-32 bg-white text-black rounded-t-[4rem]"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <HeartHandshake className="w-16 h-16 text-blue-600 mb-8" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Expert Guidance
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              We invite law enforcement professionals, disaster management
              experts, and safety policy advisors to help us refine the **Abhaya
              Sannidhi** protocols. This is a call for collaboration, not just
              contribution.
            </p>
            <div className="flex gap-4">
              <span className="bg-gray-100 border border-gray-200 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest">
                Policy Guidance
              </span>
              <span className="bg-gray-100 border border-gray-200 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest">
                Safety Experts
              </span>
            </div>
          </div>
          <div className="lg:w-1/2 w-full bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 shadow-xl">
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Expertise / Role"
                className="w-full bg-white border border-gray-200 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              <input
                type="email"
                placeholder="Professional Email"
                className="w-full bg-white border border-gray-200 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              <textarea
                placeholder="How would you like to guide the vision?"
                className="w-full bg-white border border-gray-200 p-5 rounded-2xl h-40 outline-none focus:ring-2 focus:ring-blue-500 transition"
              ></textarea>
              <button className="w-full bg-blue-600 text-white font-bold py-5 rounded-2xl hover:bg-black transition-all shadow-lg">
                Submit Interest
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 10. DEVELOPER CONTRIBUTION */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="p-12 border border-white/5 rounded-[3rem] bg-gradient-to-b from-[#0a0a0a] to-transparent text-center">
            <Code2 className="w-12 h-12 text-blue-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4 italic">Build for Impact</h2>
            <p className="text-gray-500 mb-12 max-w-xl mx-auto uppercase text-xs tracking-[0.3em] font-black">
              Help us engineer the safety net of the nation
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <h5 className="text-orange-500 font-bold mb-2">Backend Hub</h5>
                <p className="text-xs text-gray-500">
                  Java / Spring Boot / PostgreSQL
                </p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <h5 className="text-orange-500 font-bold mb-2">
                  Frontend Interface
                </h5>
                <p className="text-xs text-gray-500">
                  React / Vite / TypeScript
                </p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <h5 className="text-orange-500 font-bold mb-2">
                  Core AI Layer
                </h5>
                <p className="text-xs text-gray-500">
                  Incident Classification (Python)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. CONTACT & CONNECT */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-8">
                Secure the Future Together
              </h2>
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="bg-orange-500/10 p-4 rounded-full group-hover:bg-orange-500 transition duration-500">
                    <Mail className="w-6 h-6 text-orange-500 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-black">
                      Email
                    </p>
                    <p className="text-lg font-bold italic">
                      connect@abhayasannidhi.org
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="bg-orange-500/10 p-4 rounded-full group-hover:bg-orange-500 transition duration-500">
                    <MapPin className="w-6 h-6 text-orange-500 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-black">
                      Location
                    </p>
                    <p className="text-lg font-bold italic">Bengaluru, India</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              <button className="bg-blue-600 p-8 rounded-3xl flex items-center justify-between font-bold group hover:bg-orange-500 transition-all duration-500">
                <span className="text-xl italic font-serif">
                  Investor Relations
                </span>
                <ChevronRight className="w-8 h-8 group-hover:translate-x-2 transition" />
              </button>
              <button className="border border-white/10 p-8 rounded-3xl flex items-center justify-between font-bold group hover:bg-white/10 transition-all duration-500">
                <span className="text-xl italic font-serif">
                  Safety Expert Collaboration
                </span>
                <ChevronRight className="w-8 h-8 group-hover:translate-x-2 transition" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FOOTER */}
      <footer className="py-20 border-t border-white/5 text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <Shield className="text-orange-500/40 w-10 h-10" />
            <span className="text-2xl font-serif font-bold tracking-tight opacity-40 uppercase italic">
              Abhaya Sannidhi
            </span>
          </div>
          <p className="text-gray-500 text-xs tracking-[0.5em] font-black uppercase mb-4">
            Rakshanam Paramam Dharmaḥ
          </p>
          <div className="h-px w-40 bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6"></div>
          <p className="text-[10px] text-gray-600 uppercase tracking-widest">
            &copy; 2026 Abhaya Sannidhi SOS. A Public Safety Initiative. All
            Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AbhayaSannidhi;
