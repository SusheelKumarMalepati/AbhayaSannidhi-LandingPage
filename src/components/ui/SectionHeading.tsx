import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  light?: boolean;
  underlineColor?: string; // default fits SOS theme
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  light = false,
  underlineColor = "bg-saffron",
}) => (
  <div className="text-center mb-16 px-4 md:mb-20">
    {/* Heading */}
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 ${
        light
          ? "text-white"
          : "text-transparent bg-clip-text bg-gradient-to-r from-gold via-saffron to-yellow-600"
      }`}
    >
      {title}
    </motion.h2>

    {/* Underline */}
    <div
      className={`h-1 w-24 mx-auto mb-6 rounded-full ${underlineColor}`}
    ></div>

    {/* Subtitle */}
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`max-w-2xl mx-auto text-lg md:text-xl leading-relaxed ${
        light ? "text-gray-200" : "text-gray-400"
      }`}
    >
      {subtitle}
    </motion.p>
  </div>
);
