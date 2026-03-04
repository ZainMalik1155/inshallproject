import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Award, Handshake, Clock, Scale, Users } from "lucide-react";

const reasons = [
  { icon: Award, title: "10+ Years Experience", desc: "Proven track record in Pakistan's construction industry" },
  { icon: Handshake, title: "Transparent Dealings", desc: "Clear contracts and honest communication at every step" },
  { icon: Clock, title: "On-Time Delivery", desc: "Committed schedules with no compromise on deadlines" },
  { icon: Scale, title: "Legal Compliance", desc: "Fully registered and compliant with all regulations" },
  { icon: Users, title: "Skilled Workforce", desc: "Experienced engineers, architects, and craftsmen" },
];

const WhyChooseUs = () => {
  const { ref, isInView } = useScrollReveal();

  return (
    <section className="section-padding" ref={ref}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-2">Our Promise</p>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Why Choose Us</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <r.icon size={24} className="text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-1">{r.title}</h3>
              <p className="text-muted-foreground text-sm">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
