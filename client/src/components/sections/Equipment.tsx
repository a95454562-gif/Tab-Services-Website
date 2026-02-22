import { motion } from "framer-motion";

// Import all equipment assets
import hoodImage from "@assets/image_1771755392369.png";
import anemometerImage from "@assets/image_1771755379795.png";
import ductImage from "@assets/image_1771755399930.png";
import sonicImage from "@assets/image_1771755406464.png";
import noiseImage from "@assets/image_1771755416053.png";
import slingImage from "@assets/image_1771755455088.png";
import infraredImage from "@assets/image_1771755469926.png";
import siteActivitiesImage from "@assets/image_1771755502090.png";
import vibImage1 from "@assets/image_1771755561580.png";
import vibImage2 from "@assets/image_1771755572649.png";
import flushingImage from "@assets/image_1771755627273.png";

const EQUIPMENT_CATEGORIES = [
  {
    title: "Airflow & Water Flow Measurement",
    items: [
      { img: hoodImage, name: "Airflow measuring using Capture hood" },
      { img: anemometerImage, name: "Airflow measuring using Digital Anemometer" },
      { img: ductImage, name: "Air flow measurement in Terminals Grills & diffusers" },
      { img: sonicImage, name: "Ultra sonic meter" },
    ]
  },
  {
    title: "Acoustics & Vibration",
    description: "Unwanted noise is nuisance. We ensure the noise level of all HVAC system within the limit recommended by the NEBB standard.",
    items: [
      { img: noiseImage, name: "Noise level measurement" },
      { img: vibImage1, name: "Vibration Measurement Display" },
      { img: vibImage2, name: "Vibration Testing Equipment" },
    ]
  },
  {
    title: "Temperature & Environmental",
    description: "We measure relative humidity and temperature to optimize conditions inside a building and ensure comfort.",
    items: [
      { img: slingImage, name: "Sling Psychrometer" },
      { img: infraredImage, name: "Infrared Thermometer" },
    ]
  },
  {
    title: "Specialized Activities",
    description: "The main objective of chilled water flushing is to remove dirt and debris from pipe work to reduce blockage.",
    items: [
      { img: flushingImage, name: "Chilled Water System Flushing" },
      { img: siteActivitiesImage, name: "TAB Activities at Site" },
    ]
  }
];

export function Equipment() {
  return (
    <section id="equipment" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">Instruments & Methods</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Advanced Equipment
          </h3>
          <p className="text-muted-foreground text-lg">
            Equipped with state-of-the-art instruments to provide accurate, reliable measurements for all systems.
          </p>
        </div>

        <div className="space-y-20">
          {EQUIPMENT_CATEGORIES.map((category, idx) => (
            <div key={idx}>
              <div className="mb-8">
                <h4 className="text-2xl font-bold text-foreground border-b-2 border-secondary inline-block pb-2 pr-4">{category.title}</h4>
                {category.description && (
                  <p className="text-muted-foreground mt-4 max-w-3xl">{category.description}</p>
                )}
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.items.map((item, itemIdx) => (
                  <motion.div
                    key={itemIdx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: itemIdx * 0.1 }}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-md shadow-slate-200/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className="aspect-square bg-slate-50 p-6 flex items-center justify-center overflow-hidden relative">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 border-t border-slate-100">
                      <p className="font-semibold text-sm text-center text-slate-800 line-clamp-2">{item.name}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
