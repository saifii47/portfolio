import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X } from "lucide-react";

// Import logo images
import cateringLogo from "@/assets/logos/catering-logo.png";
import bloomzyLogo from "@/assets/logos/bloomzy-logo.png";
import hairSaloonLogo from "@/assets/logos/hair-saloon-logo.jpg";
import sabrinaLogo from "@/assets/logos/sabrina-housekeeping-logo.jpeg";
import chikiDesignLogo from "@/assets/logos/chiki-design-logo.jpeg";
import alissCleaningLogo from "@/assets/logos/aliss-cleaning-logo.jpeg";
import peregrineLogo from "@/assets/logos/peregrine-security-logo.jpeg";
import beautyEliteLogo from "@/assets/logos/beauty-elite-logo.jpeg";
import digiwiserLogo from "@/assets/logos/digiwiser-logo.jpeg";
import amarasLogo from "@/assets/logos/amaras-wellness-logo.jpeg";
import mayvesCleaning1 from "@/assets/logos/mayves-cleaning-1.jpeg";
import mayvesCleaning2 from "@/assets/logos/mayves-cleaning-2.jpeg";
import zaikaLogo from "@/assets/logos/zaika-logo.png";
import wakatFlyer from "@/assets/logos/wakat-flyer.jpg";
import wakatBanner from "@/assets/logos/wakat-banner.jpg";

const logos = [
  {
    name: "Catering Brand",
    category: "Food & Beverage",
    image: cateringLogo,
    bgColor: "bg-white",
  },
  {
    name: "Bloomzy",
    category: "Fashion & Lifestyle",
    image: bloomzyLogo,
    bgColor: "bg-white",
  },
  {
    name: "Hair Saloon",
    category: "Beauty & Wellness",
    image: hairSaloonLogo,
    bgColor: "bg-white",
  },
  {
    name: "Sabrina & J Housekeeping",
    category: "Cleaning Services",
    image: sabrinaLogo,
    bgColor: "bg-background",
  },
  {
    name: "Chiki Design Events",
    category: "Events & Planning",
    image: chikiDesignLogo,
    bgColor: "bg-background",
  },
  {
    name: "ALISS Cleaning",
    category: "Cleaning Services",
    image: alissCleaningLogo,
    bgColor: "bg-background",
  },
  {
    name: "Peregrine Security",
    category: "Security Services",
    image: peregrineLogo,
    bgColor: "bg-white",
  },
  {
    name: "Beauty Elite Med Spa",
    category: "Beauty & Wellness",
    image: beautyEliteLogo,
    bgColor: "bg-white",
  },
  {
    name: "DigiWiser",
    category: "Digital Marketing",
    image: digiwiserLogo,
    bgColor: "bg-background",
  },
  {
    name: "Amara's Wellness",
    category: "Health & Wellness",
    image: amarasLogo,
    bgColor: "bg-white",
  },
  {
    name: "Mayve's Cleaning Service",
    category: "Cleaning Services",
    image: mayvesCleaning1,
    bgColor: "bg-white",
  },
  {
    name: "Mayve's Cleaning",
    category: "Cleaning Services",
    image: mayvesCleaning2,
    bgColor: "bg-white",
  },
  {
    name: "Zaika",
    category: "Food & Restaurant",
    image: zaikaLogo,
    bgColor: "bg-white",
  },
  {
    name: "Z&M Wakat Moving",
    category: "Moving Services",
    image: wakatFlyer,
    bgColor: "bg-white",
  },
  {
    name: "Z&M Wakat Moving Banner",
    category: "Moving Services",
    image: wakatBanner,
    bgColor: "bg-white",
  },
];

export function LogosSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedLogo, setSelectedLogo] = useState<typeof logos[0] | null>(null);

  return (
    <section id="logos" className="py-32 bg-background relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 right-0 w-1/2 h-1/2 bg-gradient-glow opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Brand Identity
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Logo <span className="text-gradient">Designs</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A collection of logo designs crafted for various businesses, 
            each reflecting unique brand identities and values.
          </p>
        </motion.div>

        {/* Logo grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name + index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedLogo(logo)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-border shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-500">
                <div className={`absolute inset-0 ${logo.bgColor} flex items-center justify-center p-6`}>
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-background/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                  <h3 className="text-foreground font-semibold text-center mb-1">
                    {logo.name}
                  </h3>
                  <span className="text-primary text-sm">{logo.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {selectedLogo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedLogo(null)}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full"
          >
            <button
              onClick={() => setSelectedLogo(null)}
              className="absolute -top-12 right-0 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            
            <div className={`${selectedLogo.bgColor} rounded-2xl p-8 flex items-center justify-center`}>
              <img
                src={selectedLogo.image}
                alt={selectedLogo.name}
                className="max-w-full max-h-[60vh] object-contain"
              />
            </div>
            
            <div className="text-center mt-6">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-1">
                {selectedLogo.name}
              </h3>
              <span className="text-primary">{selectedLogo.category}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
