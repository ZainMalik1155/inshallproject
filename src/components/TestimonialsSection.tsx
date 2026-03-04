import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  { name: "Ahmed Raza", location: "Lahore", text: "PakConstruct delivered our dream home on time and within budget. Their attention to detail and transparency throughout the process was remarkable." },
  { name: "Fatima Khan", location: "Islamabad", text: "We invested in their commercial project and the returns have been excellent. A truly professional and trustworthy team." },
  { name: "Usman Ali", location: "Karachi", text: "From design to handover, everything was seamless. The quality of construction exceeded our expectations. Highly recommended." },
];

const TestimonialsSection = () => {
  const { ref, isInView } = useScrollReveal();
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-section-alt" ref={ref}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-2">Testimonials</p>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">What Our Clients Say</h2>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <div className="relative bg-card rounded-sm p-8 md:p-12 shadow-sm min-h-[220px]">
            <Quote size={32} className="text-accent/20 absolute top-6 left-6" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <p className="text-foreground text-lg leading-relaxed mb-6 italic">
                  "{testimonials[current].text}"
                </p>
                <p className="font-heading font-semibold text-foreground">{testimonials[current].name}</p>
                <p className="text-muted-foreground text-sm">{testimonials[current].location}</p>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-3 mt-8">
              <button onClick={prev} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors">
                <ChevronLeft size={18} />
              </button>
              <button onClick={next} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
