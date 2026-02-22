import { motion } from "framer-motion";
import { Settings, CheckSquare } from "lucide-react";
import iconImage from "@assets/image_1771755347555.png";

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Comprehensive TAB Solutions
          </h3>
          <p className="text-muted-foreground text-lg">
            Ensuring your MEP systems achieve optimum performance and reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Service 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
          >
            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Settings className="w-8 h-8 text-primary" />
            </div>
            <h4 className="text-2xl font-bold text-foreground mb-4">HVAC Functional Performance including Startup</h4>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Functional performance tests allow us to better understand the "brains" behind why equipment performs and reacts as it does. To make sure a piece of equipment works as intended and can provide the expected performance is the main reason to functionally test HVAC systems.
            </p>
            <p className="text-slate-700 font-semibold border-l-4 border-secondary pl-4">
              TAB Technical Services offers the assurance that systems are working correctly and as intended.
            </p>
          </motion.div>

          {/* Service 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <CheckSquare className="w-8 h-8 text-secondary" />
            </div>
            <h4 className="text-2xl font-bold text-foreground mb-4">Testing Commissioning (HVAC system)</h4>
            <p className="text-muted-foreground leading-relaxed mb-6 relative z-10">
              Our TAB specialist ensures to achieve optimum performance of the building HVAC equipment by adjusting and balancing the air and water system. We perform air and hydronic measurements on the MEP systems and adjust the flow rates as required for achieving optimum performance.
            </p>
            
            <div className="mt-8 flex justify-end">
              <img 
                src={iconImage} 
                alt="HVAC Diagram Icon" 
                className="w-32 h-auto opacity-80 mix-blend-multiply"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
