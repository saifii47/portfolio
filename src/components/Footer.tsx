import { motion } from "framer-motion";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-background border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.a
            href="#home"
            className="text-xl font-serif font-bold text-gradient"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Saif Ahmed Siddiqui
          </motion.a>

          <p className="text-muted-foreground text-sm text-center">
            © {currentYear} Saif Ahmed Siddiqui. Designed with passion at Creatics.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-muted-foreground text-sm">5 Months Experience</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
