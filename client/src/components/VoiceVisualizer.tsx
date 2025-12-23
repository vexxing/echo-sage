import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface VoiceVisualizerProps {
  isSpeaking: boolean;
}

export function VoiceVisualizer({ isSpeaking }: VoiceVisualizerProps) {
  return (
    <div className="flex items-center justify-center gap-1 h-12">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1.5 bg-secondary rounded-full shadow-[0_0_10px_var(--color-secondary)]"
          animate={{
            height: isSpeaking ? [10, 30, 10] : 4,
            opacity: isSpeaking ? 1 : 0.5,
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
