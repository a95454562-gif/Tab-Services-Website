import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, Target } from "lucide-react";

export function About() {
  const stats = [
    { icon: Award, label: "Independent Agency", desc: "Established in 2022" },
    { icon: Users, label: "Expert Team", desc: "Qualified engineers & technicians" },
    { icon: Target, label: "All Sectors", desc: "Commercial, Residential, Industrial" },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-foreground mb-6">
              Dedicated to Providing a Truly Independent Service
            </h3>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                <strong>TAB TECHNICAL SERVICES</strong> is an independent testing agency since 2022, head office in Chennai. We consist of a team of experienced engineers.
              </p>
              <p>
                We provide a high quality, responsive, reliable and cost-effective range of TAB services and would like the opportunity to demonstrate how this can help your business premises. The company is one of the most outstanding and fast-growing in the field of Duct Testing & Commissioning Management Services.
              </p>
              <p>
                Our history covers almost every MEP application including Airports, pharmaceutical production facilities, hospitals, libraries, hotels, malls, residential and commercial complexes, etc.
              </p>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-100">
              <h4 className="font-bold text-foreground mb-4">Our Commitment</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Timely execution", "Within budget", "High skilled engineers", "Compliance with schedules"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-3xl transform rotate-3 scale-105" />
            <div className="relative bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12">
              <div className="space-y-10">
                {stats.map((stat, i) => (
                  <div key={i} className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                      <stat.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-foreground mb-1">{stat.label}</h4>
                      <p className="text-muted-foreground">{stat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
