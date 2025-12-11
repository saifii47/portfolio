import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, ArrowUpRight } from "lucide-react";

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-32 bg-card relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-glow opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Let's Create Something
            <br />
            <span className="text-gradient">Amazing Together</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-12">
            Looking for a designer who can bring your vision to life? 
            I'm always excited to work on new projects and collaborate with great people.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="mailto:saifahmedsiddiqui000@gmail.com"
              className="group inline-flex items-center gap-3 h-14 px-8 rounded-xl bg-primary text-primary-foreground font-semibold text-lg transition-all duration-300 hover:shadow-glow hover:scale-105"
            >
              <Mail className="w-5 h-5" />
              Send Email
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              href="tel:+923313371622"
              className="group inline-flex items-center gap-3 h-14 px-8 rounded-xl border border-border bg-transparent text-foreground font-semibold text-lg transition-all duration-300 hover:bg-secondary hover:border-primary/50"
            >
              <Phone className="w-5 h-5" />
              Call Me
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
