import { motion } from "framer-motion";
import { Building2 } from "lucide-react";

const PROJECTS = [
  "NIT - TRICHY, TAMILNADU",
  "KMCH HOSPITAL, KERALA",
  "SRIHARIKOTTA (ISRO)",
  "RAJAGIRI HOSPITAL KOCHI",
  "COCHIN AIRPORT GARGO (CIAL)",
  "KSDP (KERALA STATE DRUGS & PHARMACEUTICAL)",
  "TP SOLAR, TIRUNELVELI (TATA PROJECT)",
  "LAKESHORE HOSPITAL KERALA",
  "TECHNO PARK PHASE-03, TIRUVANANTHAPURAM",
  "IBM WORLD TRADE CENTRE, KAKKANAD",
  "VIJAYA CONVENTION CENTRE, THIRUVALLA",
  "IBM, KAKKANAD, KOCHI"
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-2">Portfolio</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Our Successful Projects
          </h3>
          <p className="text-primary-foreground/80 text-lg">
            Trusted by leading institutions and enterprises across various sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 flex items-center gap-4 hover:bg-white/20 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-5 h-5 text-secondary" />
              </div>
              <span className="font-semibold text-sm tracking-tight leading-snug">{project}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
