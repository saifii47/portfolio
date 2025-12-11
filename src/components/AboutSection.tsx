import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, Building, Code, FileCode, Globe, Figma, Palette, PenTool, Smartphone, AtomIcon } from "lucide-react";

const skills = [
  { icon: FileCode, name: "HTML", description: "Semantic markup" },
  { icon: Code, name: "CSS", description: "Styling & layouts" },
  { icon: Globe, name: "WordPress", description: "CMS & websites" },
  { icon: Figma, name: "Figma", description: "UI/UX design" },
  { icon: Palette, name: "Photoshop", description: "Image editing" },
  { icon: PenTool, name: "Canva", description: "Quick designs" },
];

const learningSkills = [
  { icon: Smartphone, name: "Mobile App Development", description: "Currently learning" },
  { icon: AtomIcon, name: "React", description: "Currently learning" },
];

const timeline = [
  { 
    period: "July 7 - Sept 11, 2024", 
    title: "Internship", 
    duration: "2 months",
    description: "Learning and growing as a designer"
  },
  { 
    period: "Sept 12, 2024 - Present", 
    title: "Probation", 
    duration: "3 months",
    description: "Working on client projects independently"
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 bg-background relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-glow opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            My Journey at <span className="text-gradient">Creatics</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From intern to probation, I've been on an exciting journey of growth, 
            learning, and creating impactful digital experiences.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex-1 relative"
              >
                <div className="bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-card-hover transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      {index === 0 ? (
                        <Calendar className="w-5 h-5 text-primary" />
                      ) : (
                        <Building className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-primary">{item.duration}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{item.period}</p>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-serif font-bold text-center mb-8">
            My <span className="text-gradient">Skills</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="group"
              >
                <div className="bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mx-auto group-hover:bg-primary/20 transition-colors">
                    <skill.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {skill.name}
                  </h4>
                  <p className="text-muted-foreground text-sm">{skill.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Currently Learning */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-2xl font-serif font-bold text-center mb-8">
            Currently <span className="text-gradient">Learning</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto">
            {learningSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                className="group"
              >
                <div className="bg-card rounded-2xl p-6 border border-dashed border-primary/50 shadow-card hover:shadow-card-hover hover:border-primary transition-all duration-300 text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mx-auto group-hover:bg-primary/20 transition-colors">
                    <skill.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {skill.name}
                  </h4>
                  <p className="text-primary text-sm">{skill.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
