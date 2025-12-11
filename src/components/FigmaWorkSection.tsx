import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";

// Import project images
import donationImg from "@/assets/projects/donation-website.png";
import cateringImg from "@/assets/projects/catering-website.png";
import hairBraidingImg from "@/assets/projects/hair-braiding.png";
import medSpaImg from "@/assets/projects/med-spa.png";
import nutritionImg from "@/assets/projects/nutrition-juices.png";
import remodelingImg from "@/assets/projects/remodeling.png";
import lazeezEatsImg from "@/assets/projects/lazeez-eats.png";
import royalHairImg from "@/assets/projects/royal-hair.png";
import beautyProductsImg from "@/assets/projects/beauty-products.png";

const projects = [
  {
    title: "Donation Website",
    category: "Non-Profit",
    image: donationImg,
    link: "https://www.figma.com/proto/6iabTCL0JLo1NUCc0OqvXg/Untitled?node-id=0-3&t=j7wbBGMzSmuFo5Gi-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  {
    title: "Nooshe Joon Catering",
    category: "Food & Restaurant",
    image: cateringImg,
    link: "https://www.figma.com/proto/Ax4P16vjFmDACpbEUS1ihF/Nooshe-Joon?node-id=1-2&p=f&t=dY5eDFyo8fNsZeKf-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  {
    title: "Lazeez Eats",
    category: "Food & Restaurant",
    image: lazeezEatsImg,
    link: "https://www.figma.com/proto/u6zwwthBHC0u4EWHNJRR6B/Untitled?node-id=1-2&p=f&t=XE23Wp6F2wwZ9To4-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  {
    title: "Hair Braiding Studio",
    category: "Beauty & Wellness",
    image: hairBraidingImg,
    link: "https://www.figma.com/proto/uJTEAELcUPJnGFZMtDzxnK/Untitled?node-id=1-2",
  },
  {
    title: "Royal Hair African Braiding",
    category: "Beauty & Wellness",
    image: royalHairImg,
    link: "https://www.figma.com/proto/1wHlq9i9P1RTVpYVg0eSQm/Untitled?node-id=1-2&t=zyKEjqGzXVYRbUVX-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  {
    title: "Med Spa",
    category: "Healthcare",
    image: medSpaImg,
    link: "https://www.figma.com/proto/T39eNafqW52cTsV9eJrr7W/Untitled?node-id=2-232",
  },
  {
    title: "Amara's Nutrition Juices",
    category: "Food & Beverage",
    image: nutritionImg,
    link: "https://www.figma.com/proto/G8XozG2RqD99aBvmcbnFhN/Untitled?node-id=1-2",
  },
  {
    title: "King David Remodeling",
    category: "Construction",
    image: remodelingImg,
    link: "https://www.figma.com/proto/vt1ywuegSBdKhBuPFxPZTj/Untitled?node-id=2-400&t=uTwGsgVhlOtCEZew-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  {
    title: "Angel Touch Nail",
    category: "Beauty Products",
    image: beautyProductsImg,
    link: "https://www.figma.com/proto/gwICo6sjfvOtklEphXAey1/Untitled?node-id=0-3&t=lkjpHeKPQfZYg1sC-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
];

export function FigmaWorkSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="work" className="py-32 bg-card relative overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Figma Designs
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            UI/UX <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A collection of website designs created during my time at Creatics, 
            ranging from e-commerce to service-based businesses. 
            <span className="text-primary font-medium"> All designs are client-approved.</span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl bg-secondary border border-border shadow-card group-hover:shadow-card-hover group-hover:border-primary/30 transition-all duration-500">
                {/* Image container */}
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex items-center gap-2 px-6 py-3 bg-primary rounded-full text-primary-foreground font-medium">
                    <span>View Design</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <span className="text-primary text-sm font-medium">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-semibold text-foreground mt-1 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
