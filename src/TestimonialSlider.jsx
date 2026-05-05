import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Dr. Rajesh Khanna",
    role: "Pediatric Clinic Owner, Delhi NCR",
    content: "Oxxy helped us provide better value to patients while increasing our clinic revenue. The onboarding was seamless, and patients appreciate the immediate savings.",
    initials: "RK"
  },
  {
    id: 2,
    name: "Manoj Patel",
    role: "Retail Chemist Owner, Surat",
    content: "As a pharmacy, margins were getting tight. We started offering Oxxy plans to chronic patients buying monthly medicines. The recurring commissions created a strong extra income source.",
    initials: "MP"
  },
  {
    id: 3,
    name: "Dr. Anjali Sharma",
    role: "General Physician, Jaipur",
    content: "We recommend Oxxy to regular patients who need monthly healthcare support. Patients save money, and our clinic earns without any extra operational burden.",
    initials: "AS"
  },
  {
    id: 4,
    name: "Rakesh Verma",
    role: "Clinic Manager, Lucknow",
    content: "Oxxy gave our clinic a simple new revenue stream. The process is easy for our staff and helpful for patients.",
    initials: "RV"
  },
  {
    id: 5,
    name: "Dr. Amit Desai",
    role: "Cardiology Consultant, Ahmedabad",
    content: "Many of my patients need recurring medicines and diagnostics. Oxxy helps them save while giving us a trusted affiliate earning model.",
    initials: "AD"
  },
  {
    id: 6,
    name: "Neha Gupta",
    role: "Pharmacy Owner, Indore",
    content: "Simple onboarding, clear payouts, and useful plans for patients. Oxxy has become a valuable addition to our pharmacy business.",
    initials: "NG"
  },
  {
    id: 7,
    name: "Dr. Priya Nair",
    role: "Dental Clinic Owner, Kochi",
    content: "Our patients trust our recommendations. Oxxy allows us to offer them extra healthcare savings while building a recurring income channel.",
    initials: "PN"
  },
  {
    id: 8,
    name: "Sandeep Agarwal",
    role: "Pathlab Owner, Pune",
    content: "We introduced Oxxy to regular diagnostic customers. It improved patient retention and created additional monthly revenue.",
    initials: "SA"
  }
];

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isPaused, setIsPaused] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const itemsPerPage = isMobile ? 1 : 2;
  const totalPages = Math.ceil(testimonials.length / itemsPerPage);

  const paginate = useCallback((newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = totalPages - 1;
      if (nextIndex >= totalPages) nextIndex = 0;
      return nextIndex;
    });
  }, [totalPages]);

  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(() => {
        paginate(1);
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [isPaused, paginate]);

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const visibleTestimonials = testimonials.slice(
    currentIndex * itemsPerPage,
    currentIndex * itemsPerPage + itemsPerPage
  );

  return (
    <section className="py-24 px-6 bg-gray-50 border-t border-gray-100 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
            Trusted by Over 12,000+ <span className="text-primary italic">Clinics & Pharmacies</span>
          </h2>
          <p className="text-lg text-gray-600">
            Real results from medical professionals who integrated Oxxy.
          </p>
        </div>

        <div 
          className="relative px-4 md:px-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative min-h-[400px] md:min-h-[350px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 }
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 absolute w-full"
              >
                {visibleTestimonials.map((testimonial) => (
                  <motion.div
                    key={testimonial.id}
                    whileHover={{ y: -10 }}
                    className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative pt-12 h-full flex flex-col justify-between transition-shadow hover:shadow-xl"
                  >
                    <div className="absolute -top-6 left-8 bg-primary rounded-full w-12 h-12 flex items-center justify-center text-white shadow-lg text-2xl">
                      <Quote className="w-6 h-6" />
                    </div>
                    <p className="text-gray-700 text-lg italic mb-8 leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                      <div className="w-12 h-12 bg-green-50 text-primary rounded-full flex items-center justify-center font-bold">
                        {testimonial.initials}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all z-20 group"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all z-20 group"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === idx ? 'w-8 bg-primary' : 'w-2.5 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
