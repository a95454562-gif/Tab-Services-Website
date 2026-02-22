import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white">
                <Activity className="w-5 h-5" />
              </div>
              <span className="font-display font-extrabold text-white text-lg tracking-tight">
                TAB TECHNICAL
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm">
              An independent testing agency since 2022 providing high quality, responsive, reliable and cost-effective range of TAB services.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Our Services</a></li>
              <li><a href="#equipment" className="hover:text-secondary transition-colors">Equipment</a></li>
              <li><a href="#projects" className="hover:text-secondary transition-colors">Projects</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Offices</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <p><strong>Chennai:</strong> Nandampakkam Kundrathur, Chennai 600069</p>
              <p><strong>Kerala:</strong> Udhayanapuram, Vaikom Kottayam, Kerala -686146</p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} TAB Technical Services. All rights reserved.</p>
          <p className="mt-2 md:mt-0 italic">Note: There are no other branches of TAB Technical Service in India.</p>
        </div>
      </div>
    </footer>
  );
}
