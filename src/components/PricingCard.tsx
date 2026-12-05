
"use client";

import { CONTAINER_ANIMATION } from "@/lib/constants";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

interface PricingCardProps {
  title: string;
  items: PricingCardItem[];
}

const PricingCard = ({ title, items }: PricingCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );

    const currentSection = sectionRef.current;

    if (currentSection) observer.observe(currentSection);

    return () => {
      if (currentSection) observer.unobserve(currentSection);
      observer.disconnect();
    };
  }, []);

  return (
    <motion.div
      ref={sectionRef}
      variants={CONTAINER_ANIMATION}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      className="mb-12 w-full min-w-0"
    >
      <h2 className="text-3xl font-semibold mb-8 text-center text-white">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            custom={index}
            className="flex h-full min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-white backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] hover:border-white/25"
          >
            <h3 className="mb-2 break-words text-xl font-semibold">
              {item.title}
            </h3>

            <p className="mb-5 flex-grow break-words text-sm leading-relaxed text-gray-300">
              {item.details}
            </p>

            {/* Pricing */}
            <div className="mt-auto flex min-w-0 flex-wrap items-center gap-2">
              {/* INR Pricing */}
              <span className="inline-flex max-w-full whitespace-normal break-words rounded-full bg-gradient-to-r from-[#050505] via-[#1A0F2E] to-[#050505] px-4 py-2 text-sm font-semibold leading-snug text-white">
                {item.price}
              </span>

              {/* USD Pricing */}
              <span className="inline-flex max-w-full whitespace-normal break-words rounded-full bg-white/5 px-4 py-2 text-sm font-medium leading-snug text-gray-300">
                {item.usd}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PricingCard;
