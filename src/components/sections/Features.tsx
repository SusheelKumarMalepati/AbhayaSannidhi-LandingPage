import { Bell, MapPin, Users, ShieldCheck } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { FeatureCard } from "../ui/FeatureCard";

interface SectionProps {
  id?: string;
}

export const Features: React.FC<SectionProps> = ({ id }) => (
  <section id={id} className="py-32 bg-obsidian">
    <div className="max-w-7xl mx-auto px-6 text-center md:text-left">
      {/* Section Heading */}
      <SectionHeading
        title="Core System Capabilities"
        subtitle="Version 1.0 — a secure, reliable foundation built for public safety deployment."
        light
      />

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-12">
        <FeatureCard
          icon={<Bell className="w-10 h-10 text-saffron" />}
          title="One-Tap SOS Activation"
          description="Immediate SOS trigger designed for panic situations, enabling rapid alert initiation with minimal user interaction."
        />
        <FeatureCard
          icon={<MapPin className="w-10 h-10 text-blue-500" />}
          title="Real-Time Location Sharing"
          description="Accurate GPS-based location capture shared instantly with authorized responders for faster intervention."
        />
        <FeatureCard
          icon={<Users className="w-10 h-10 text-gold" />}
          title="Role-Based Access Control"
          description="Structured access for administrators and responders ensuring accountability and controlled operations."
        />
        <FeatureCard
          icon={<ShieldCheck className="w-10 h-10 text-green-400" />}
          title="Secure & Trusted Architecture"
          description="JWT-based authentication and secure data handling with a strong focus on privacy and system integrity."
        />
      </div>
    </div>
  </section>
);
