"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AnimatedImage() {
  return (
    <motion.div
      className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48"
      animate={{
        scale: [1, 1.04, 1],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Image
        src="/images/pfp.png"
        alt={`${process.env.NEXT_PUBLIC_TOKEN_NAME || "购买"} logo`}
        width={192}
        height={192}
        className="w-full h-full object-contain rounded-lg"
        priority
        unoptimized
      />
    </motion.div>
  );
}
