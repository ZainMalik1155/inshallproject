import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Building2, Landmark, Home, ClipboardList, Compass, TrendingUp } from "lucide-react";

const services = [
  { icon: Home, title: "Residential Construction", desc: "Premium homes and housing societies built with modern architecture and top-quality materials." },
  { icon: Building2, title: "Commercial Projects", desc: "State-of-the-art office complexes, plazas, and retail spaces designed for maximum ROI." },
  { icon: Landmark, title: "Real Estate Development", desc: "End-to-end land development including planning, approvals, and construction." },
  { icon: ClipboardList, title: "Project Management", desc: "Professional oversight ensuring projects are delivered on time and within budget." },
  { icon: Compass, title: "Architectural Design", desc: "Innovative architectural solutions blending aesthetics with structural integrity." },
  { icon: TrendingUp, title: "Investment Consultancy", desc: "Expert guidance on real estate investment opportunities across Pakistan." },
];

const ServicesSection = () => {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="services" className="section-padding" ref={ref}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-2">What We Offer</p>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Our Services</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card border border-border rounded-sm p-7 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-sm bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <s.icon size={22} className="text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
