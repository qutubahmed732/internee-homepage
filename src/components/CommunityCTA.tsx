import { useState, useInsertionEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch } from "react-icons/fa";
import StatsSection from './StatsSection';
import ctaMask from "../assets/cta-mask.svg";

export default function CommunityCTA() {

  const testimonials = [
    {
      id: 1,
      name: 'Ayesha Khan',
      location: 'Lahore, Pakistan',
      quote: '“Internee.pk gave me the best learning experience. Now I’m a software engineer at a top firm.”',
      image: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=300&auto=format&fit=crop',
    },
    {
      id: 2,
      name: 'Ali Raza',
      location: 'Islamabad, Pakistan',
      quote: '“I built my confidence and technical skills through this platform. Highly recommended!”',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop',
    },
    {
      id: 3,
      name: 'Mohammad Rafiq',
      location: 'Larkana, Pakistan',
      quote: '“I find internee.pk to be an outstanding platform to get hands on experience.”',
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=300&auto=format&fit=crop',
    },
  ];

  const [index, setIndex] = useState(1);

  // Auto-slide functionality
  useInsertionEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[index];

  return (
    <section>
      <div className="bg-white text-black font-urbanist">
        <div className="py-16 md:py-20 px-4 md:px-8">

          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 text-center lg:text-left">
              <div className="inline-flex items-center bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium">
                Trusted By Thousands
              </div>
              <h2 className="text-3xl sm:text-5xl mt-6 leading-tight">
                Join Thousands of Achievers Connect, Learn, Succeed.
              </h2>
              <div className="mt-6">
                <a
                  className="bg-[#43A724] hover:bg-[#368A1D] text-white px-7 py-3 rounded-full text-sm md:text-base font-semibold inline-block transition-all duration-300"
                  href="/internship"
                >
                  Join Our Community
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative flex flex-col items-center w-full max-w-md mx-auto">

                {/* Container for Animation */}
                <div className="relative w-full h-62.5"> {/* Height fixed rakhi hai taaki layout jump na kare */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={index} // Key change hone par animation trigger hogi
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.95 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="absolute inset-0 bg-white p-6 md:p-7 rounded-2xl border border-gray-200 w-full text-left shadow-sm"
                    >
                      {/* Profile Section */}
                      <div className="flex items-center gap-4">
                        <img
                          alt={current.name}
                          className="w-12 h-12 rounded-full border border-gray-200 object-cover"
                          src={current.image}
                        />
                        <div>
                          <h3 className="text-lg font-semibold text-[#171717]">
                            {current.name}
                          </h3>
                          <p className="text-gray-500 text-sm">{current.location}</p>
                        </div>
                      </div>

                      {/* Quote Text */}
                      <p className="mt-4 text-gray-700 text-sm leading-relaxed">
                        {current.quote}
                      </p>

                      {/* Rating Stars */}
                      <div className="mt-4 flex">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-[#43A724] text-base">★</span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Dynamic Pagination Dots */}
                <div className="mt-8 flex space-x-2">
                  {testimonials.map((_, i) => (
                    <motion.button
                      key={i}
                      onClick={() => setIndex(i)}
                      animate={{
                        width: i === index ? 24 : 8, // Active dot wide ho jayega
                        backgroundColor: i === index ? "#43A724" : "#D1D5DB"
                      }}
                      className="h-2 rounded-full transition-all"
                    />
                  ))}
                </div>

              </div>
            </div>

          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-white font-urbanist">
            <div className="relative overflow-hidden rounded-3xl bg-[#121212] text-white px-6 md:px-10 py-12 md:py-14">
              <div className="pointer-events-none absolute right-0 top-0 h-full hidden md:block">
                <img
                  src={ctaMask}
                  alt=""
                  className="h-full w-auto opacity-90"
                />
              </div>
              <div className="relative max-w-3xl">
                <div className="inline-flex items-center bg-white/10 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-6">
                  <span className="bg-[#43A724] text-white px-3 py-1 rounded-full text-xs font-semibold mr-2">
                    Trending
                  </span>
                  Explore Internship Opportunities
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight mb-5">
                  Unlock New Opportunities
                  <br />
                  With Top-tier Internships.
                </h1>
                <p className="text-white/80 text-base md:text-lg mb-8">
                  Take the first step toward a successful career with Internee.pk.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <a
                    className="bg-[#43A724] text-white px-7 py-3 text-sm md:text-base rounded-full font-semibold transition-all hover:bg-[#368A1D] w-fit"
                    href="/graduateprogram"
                  >
                    Get Started Now
                  </a>
                  <a
                    className="flex items-center text-white border border-[#43A724]/60 px-7 py-3 text-sm md:text-base rounded-full font-semibold hover:bg-[#43A724]/10 transition-all w-fit"
                    href="/internship"
                    >
                    <FaSearch className="mr-2 text-lg" />{" "}
                    Explore Internships
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <StatsSection />

      </div>
    </section>
  )
}