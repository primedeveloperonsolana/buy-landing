"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TOKEN_ADDRESS } from "@/lib/config";

interface DexScreenerPair {
  priceUsd?: string;
}

interface DexScreenerResponse {
  pairs?: DexScreenerPair[];
}

export default function PriceTicker() {
  const [price, setPrice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchPrice = async () => {
    try {
      const res = await fetch(
        `https://api.dexscreener.com/latest/dex/tokens/${TOKEN_ADDRESS}`,
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("Failed to fetch");
      const data: DexScreenerResponse = await res.json();
      const pair = data.pairs?.find((p) => p.priceUsd);
      if (pair?.priceUsd) {
        const num = parseFloat(pair.priceUsd);
        // Format small numbers with enough decimals
        const formatted =
          num < 0.01
            ? num.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 6,
                maximumFractionDigits: 10,
              })
            : num.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 2,
                maximumFractionDigits: 6,
              });
        setPrice(formatted);
      } else {
        setPrice(null);
      }
    } catch {
      setPrice(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPrice();
    intervalRef.current = setInterval(fetchPrice, 15000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="flex items-baseline gap-2 text-sm sm:text-base text-neutral-600">
      <span className="font-medium tracking-wide">This is worth</span>
      <span className="font-heading font-bold text-black">—</span>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.span
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="font-heading font-bold text-black"
          >
            —
          </motion.span>
        ) : (
          <motion.span
            key={price || "none"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="font-heading font-bold text-black tabular-nums"
          >
            {price ?? "—"}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
