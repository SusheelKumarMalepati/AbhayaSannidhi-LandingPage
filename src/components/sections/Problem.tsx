import { AlertTriangle, Users, MapPin } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { FeatureCard } from "../ui/FeatureCard";

interface SectionProps {
  id?: string;
}

export const Problem: React.FC<SectionProps> = ({ id }) => (
  <section id={id} className="py-32 bg-[#080808] relative">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeading
        title="The Safety Gap in Sacred & Civic Spaces"
        subtitle="Protection in temples, pilgrimage centers, and small towns is challenged by fragmented coordination and delayed alerts."
      />

      <div className="grid md:grid-cols-3 gap-8 mt-12">
        <FeatureCard
          icon={<AlertTriangle size={28} />}
          title="High-Risk Crowds"
          description="Heavy pilgrim footfall, festivals, and peak visiting hours create extreme crowd pressure, where incidents can escalate rapidly without instant alerts."
        />
        <FeatureCard
          icon={<MapPin size={28} />}
          title="Location Challenges"
          description="Standard GPS and mobile networks often struggle in temple complexes, urban towns, and rural villages, slowing responder navigation."
        />
        <FeatureCard
          icon={<Users size={28} />}
          title="Fragmented Coordination"
          description="Lack of coordinated communication among responders can lead to slower interventions and reduced safety outcomes."
        />
      </div>
    </div>
  </section>
);
