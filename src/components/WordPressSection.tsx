import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Globe, ChevronDown, ChevronUp } from "lucide-react";

const websites = [
  { name: "First Class Bounce Houses", url: "firstclassbouncehouses.com", category: "Entertainment" },
  { name: "New Flooring Inc", url: "newflooringinc.com", category: "Home Improvement" },
  { name: "Nothing But Muscles", url: "nothingbutmuscles.com", category: "Fitness" },
  { name: "Dumpster Drivers", url: "dumpsterdrivers.co", category: "Services" },
  { name: "Giarcidia", url: "giarcidia.com", category: "Business" },
  { name: "Rose Coffee", url: "rosecoffee.store", category: "E-commerce" },
  { name: "Finding Joy with Melinda", url: "findingjoywithmelinda.com", category: "Personal" },
  { name: "Zolsoft", url: "zolsoft.org", category: "Technology" },
  { name: "Kirei Cleaning Services", url: "kireicleaningservices.com", category: "Services" },
  { name: "JE Cargo", url: "jecargo.com", category: "Logistics" },
  { name: "Neatnest Solutions", url: "neatnestsolutionsllc.com", category: "Services" },
  { name: "LCDC Fund", url: "lcdc.fund", category: "Finance" },
  { name: "Avalynes", url: "avalynes.com", category: "Business" },
  { name: "MBN Transport", url: "mbntransport.com", category: "Logistics" },
  { name: "Pre Purchase Auto Inspection", url: "prepurchaseautoinspection.com", category: "Automotive" },
  { name: "Eblareina Insurance", url: "eblareinainsurance.com", category: "Insurance" },
  { name: "Distribuidora Dicastore", url: "distribuidoradicastore.com", category: "E-commerce" },
  { name: "DigiWise", url: "digiwisero.sg-host.com", category: "Technology" },
  { name: "Broken Glass Entertainment", url: "brokenglassent.com", category: "Entertainment" },
  { name: "Chicos Panaderia", url: "chicos-panaderia.com", category: "Food & Beverage" },
  { name: "Wakat Moving", url: "wakatmoving.com", category: "Services" },
  { name: "True Shine", url: "trueshine.us", category: "Services" },
  { name: "Torres Landscaping", url: "torreslandscaping.co", category: "Services" },
  { name: "Martha Cleaning LLC", url: "marthacleaningllc.com", category: "Services" },
  { name: "Napi Work FR", url: "napiworkfr.com", category: "Business" },
  { name: "Junk Terminator", url: "junk-terminator.com", category: "Services" },
  { name: "Sand and Scarves", url: "sandandscarves.com", category: "Fashion" },
  { name: "Dr Chimney", url: "drchimney.co", category: "Services" },
  { name: "Sanctuary Home of Kindness", url: "sanctuaryhomeofkindness.com", category: "Non-Profit" },
  { name: "Dec Masonry", url: "decmasonry.com", category: "Construction" },
  { name: "Beauty Elite Med Spa", url: "beautyelitemedspa.com", category: "Beauty" },
  { name: "Belle Peau Skin Care Shop", url: "bellepeauskinaresoshop.com", category: "E-commerce" },
  { name: "Pinedas Masonry Inc", url: "pinedasmasonryinc.com", category: "Construction" },
  { name: "Auric Care", url: "auriccare.com", category: "Healthcare" },
  { name: "Health Without Lice", url: "healthwithoutlice.com", category: "Healthcare" },
  { name: "Nooshe Jon Catering", url: "nooshejocncatering.com", category: "Food & Beverage" },
];

export function WordPressSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showAll, setShowAll] = useState(false);

  const displayedWebsites = showAll ? websites : websites.slice(0, 12);

  return (
    <section id="wordpress" className="py-32 bg-background relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-glow opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            WordPress Development
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Live <span className="text-gradient">Websites</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
            A showcase of {websites.length}+ WordPress websites I've worked on, including 
            content uploads, product management, page creation, and payment integrations.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border text-sm text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              PayPal Integration
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border text-sm text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Stripe Integration
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border text-sm text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Apple Pay
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border text-sm text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              WooCommerce Payments
            </span>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-8 mb-16"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-gradient mb-1">{websites.length}+</div>
            <div className="text-muted-foreground text-sm">Websites</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gradient mb-1">10+</div>
            <div className="text-muted-foreground text-sm">Industries</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gradient mb-1">100+</div>
            <div className="text-muted-foreground text-sm">Pages Created</div>
          </div>
        </motion.div>

        {/* Website grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {displayedWebsites.map((site, index) => (
            <motion.a
              key={site.url}
              href={`https://${site.url}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.5) }}
              className="group"
            >
              <div className="bg-card rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-card-hover transition-all duration-300">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium text-foreground text-sm group-hover:text-primary transition-colors truncate">
                      {site.name}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">{site.url}</p>
                    <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                      {site.category}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Show more/less button */}
        {websites.length > 12 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-8"
          >
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border bg-transparent text-foreground font-medium transition-all duration-300 hover:bg-secondary hover:border-primary/50"
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Show All {websites.length} Websites <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
