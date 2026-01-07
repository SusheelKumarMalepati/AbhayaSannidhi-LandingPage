import React from "react";
import { motion } from "framer-motion";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  variant?: "default" | "outline";
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  variant = "default",
}) => (
  <motion.div
    whileHover={{ y: -8 }}
    className={`p-8 rounded-3xl border transition-all duration-300 ${
      variant === "default"
        ? "bg-white/5 border-white/10 hover:border-saffron/50"
        : "bg-transparent border-white/5 hover:bg-white/5"
    }`}
  >
    <div className="mb-6 p-4 bg-gradient-to-br from-saffron/20 to-orange-600/5 w-fit rounded-2xl text-saffron shadow-inner">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-white font-serif">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);
