import { useInsertionEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";

// Reusable Counter Component
const Counter = ({ value }:any) => {
  const count = useMotionValue(0); // 0 se start hoga
  const rounded = useTransform(count, (latest) => {
    // Number ko formatting dene ke liye (e.g., 1500 ko 1,500 banana)
    return Math.round(latest).toLocaleString();
  });
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useInsertionEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2, // 2 seconds mein counting khatam hogi
        ease: "easeOut",
      });
      return () => controls.stop();
    }
  }, [isInView, count, value]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const StatsSection = () => {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-16 px-6 py-10 mt-8">
      {/* Stat 1 */}
      <div className="text-center">
        <p className="text-6xl font-semibold text-[#121212]">
          <Counter value={20} />+
        </p>
        <p className="text-lg text-[#121212]">Expert-Led Internships</p>
      </div>

      <div className="hidden md:block w-px bg-gray-300 dark:bg-gray-600 h-16" />

      {/* Stat 2 */}
      <div className="text-center">
        <p className="text-6xl font-semibold text-[#121212]">
          <Counter value={1500} />+
        </p>
        <p className="text-lg text-[#121212]">Successful Graduates</p>
      </div>

      <div className="hidden md:block w-px bg-gray-300 dark:bg-gray-600 h-16" />

      {/* Stat 3 */}
      <div className="text-center">
        <p className="text-6xl font-semibold text-[#121212]">
          <Counter value={120} />k+
        </p>
        <p className="text-lg text-[#121212]">LinkedIn Followers</p>
      </div>
    </div>
  );
};

export default StatsSection;