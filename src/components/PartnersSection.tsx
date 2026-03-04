import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const partners = [
  "Habib Bank Ltd", "Allied Bank", "DHA Lahore", "Bahria Town", "Nespak", "FWO",
];

const PartnersSection = () => {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="investors" className="section-padding" ref={ref}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-2">Partners & Investors</p>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Trusted By Industry Leaders</h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group flex items-center justify-center h-20 bg-muted/50 rounded-sm border border-border hover:border-accent/30 transition-all duration-300"
            >
              <span className="font-heading font-semibold text-muted-foreground group-hover:text-accent transition-colors text-sm text-center px-2">
                {p}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
