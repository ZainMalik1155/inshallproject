import { motion } from "framer-motion";
import heroImg from "@/assets/hero-construction.jpg";

const HeroSection = () => (
  <section id="home" className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
    <div className="absolute inset-0">
      <img
        src={heroImg}
        alt="Modern housing development in Pakistan with construction cranes"
        className="w-full h-full object-cover animate-slow-zoom"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-overlay)/0.85)] via-[hsl(var(--hero-overlay)/0.6)] to-[hsl(var(--hero-overlay)/0.3)]" />
    </div>

    <div className="relative z-10 h-full flex items-center">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-accent font-medium tracking-widest uppercase text-sm mb-4"
          >
            Trusted Since 2012
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6"
          >
            Building Pakistan's Future with Excellence
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-primary-foreground/80 text-lg max-w-xl mb-8 leading-relaxed"
          >
            Delivering world-class residential and commercial developments across Lahore, Islamabad, and Karachi with transparency, quality, and on-time delivery.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="px-7 py-3.5 bg-accent text-accent-foreground font-semibold text-sm rounded-sm hover:brightness-110 transition-all duration-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 border-2 border-primary-foreground/40 text-primary-foreground font-semibold text-sm rounded-sm hover:bg-primary-foreground/10 transition-all duration-300"
            >
              Get Consultation
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
