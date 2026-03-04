import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { MapPin } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

const projects = [
  { img: project1, name: "Emerald Residencia", location: "Islamabad", status: "Completed" },
  { img: project2, name: "Blue Horizon Plaza", location: "Karachi", status: "Ongoing" },
  { img: project3, name: "Palm Villas Estate", location: "Lahore", status: "Completed" },
  { img: project4, name: "Sky Tower Heights", location: "Islamabad", status: "Under Construction" },
];

const ProjectsSection = () => {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="projects" className="section-padding bg-section-alt" ref={ref}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-2">Portfolio</p>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Our Projects</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-sm shadow-sm bg-card"
            >
              <div className="overflow-hidden aspect-[4/3]">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-lg text-foreground">{p.name}</h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="flex items-center gap-1 text-muted-foreground text-sm">
                    <MapPin size={14} /> {p.location}
                  </span>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    p.status === "Completed"
                      ? "bg-accent/10 text-accent"
                      : "bg-primary/10 text-primary"
                  }`}>
                    {p.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
