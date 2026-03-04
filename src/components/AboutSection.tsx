import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import aboutImg from "@/assets/about-construction.jpg";
import { CheckCircle } from "lucide-react";

const highlights = [
  "10+ Years of Industry Experience",
  "500+ Completed Projects Nationwide",
  "Registered with PEC & PCATP",
  "Committed to Quality & Safety",
];

const AboutSection = () => {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="about" className="section-padding bg-section-alt" ref={ref}>
      <div className="container-max">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src={aboutImg}
              alt="Engineers at construction site in Pakistan"
              className="rounded-sm w-full object-cover shadow-lg"
            />
            <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-6 py-4 rounded-sm shadow-lg">
              <span className="block font-heading text-3xl font-bold">12+</span>
              <span className="text-sm text-primary-foreground/80">Years Experience</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-2">About Us</p>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6 leading-tight">
              A Legacy of Trust in Construction & Real Estate
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              PakConstruct is a leading construction and real estate development company headquartered in Lahore, Pakistan. With over a decade of experience, we have successfully delivered residential, commercial, and mixed-use developments across Pakistan's major cities.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our mission is to transform Pakistan's urban landscape through innovative design, superior craftsmanship, and unwavering commitment to quality. We operate with full transparency and legal compliance at every stage.
            </p>
            <ul className="space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-foreground font-medium">
                  <CheckCircle size={18} className="text-accent flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
