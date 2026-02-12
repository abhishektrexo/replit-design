import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  FolderSearch, 
  LayoutList, 
  RefreshCw 
} from "lucide-react";
import fanChart from "@/assets/data-fan-chart.png";

export default function Home() {
  const stats = [
    { value: "96%", label: "Automated SLA Compliance", detail: "On-time delivery across agreed service levels." },
    { value: "110X", label: "Faster Turnaround", detail: "Quick delivery with improved speed." },
    { value: "85%", label: "Efficiency Gain", detail: "Improved performance through smarter processes." },
    { value: "80%", label: "Reduced Time", detail: "Minimized turnaround for quicker delivery." },
    { value: "70%", label: "Better Utilisation", detail: "Maximizing efficiency through smarter resource use." },
    { value: "631%", label: "Volume Throughput via Automation", detail: "The amount of workload or transactions processed within a given time." },
  ];

  const deliverItems = [
    { title: "Validate", description: "Verify bibliographic details, priority claims, and assignee data with bulk downloads across jurisdictions—minimizing errors." },
    { title: "Generate Documents", description: "Instantly create POA transmittals, 3.73 statements, and Office Action shells—automated from case data and claims." },
    { title: "Search & Download", description: "Bulk-download US & non-US patents with translations, manage IDS references, and auto-calculate USPTO fees." },
    { title: "Standardize", description: "Convert PDFs into USPTO-compliant formats and maintain consistent, accurate IP records." },
  ];

  return (
    <div className="min-h-screen bg-[#1A1A1E] text-white selection:bg-primary/30">
      {/* Top Blue Arc */}
      <div className="h-12 bg-[#1E88E5] rounded-b-[40px] mb-20"></div>

      <div className="container mx-auto px-6 max-w-5xl pb-24">
        {/* Stats Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 mb-24 items-center">
          <div className="lg:col-span-2 grid grid-cols-2 gap-x-8 gap-y-12">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="space-y-1"
              >
                <div className="text-4xl font-bold tracking-tight">{stat.value}</div>
                <div className="text-sm font-semibold text-white/90">{stat.label}</div>
                <div className="text-xs text-white/50 leading-relaxed max-w-[200px]">{stat.detail}</div>
              </motion.div>
            ))}
          </div>
          <div className="hidden lg:block">
            <motion.img 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              src={fanChart} 
              alt="Data Visualization" 
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>

        {/* What JUNE Delivers Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#E9ECEF] rounded-[32px] p-10 md:p-14 mb-24"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#1A1A1E]">What JUNE Delivers</h2>
          </div>
          
          <div className="space-y-4 mb-14 text-sm text-[#343A40] max-w-4xl mx-auto">
            {deliverItems.map((item, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-[#1E88E5] font-bold">•</span>
                <p>
                  <span className="font-bold">{item.title}:</span> {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 justify-items-center">
            {[
              { Icon: ShieldCheck, color: "text-[#1A3A5F]" },
              { Icon: FolderSearch, color: "text-[#1E88E5]" },
              { Icon: LayoutList, color: "text-[#5B6B78]" },
              { Icon: RefreshCw, color: "text-[#1E88E5]" }
            ].map(({ Icon, color }, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.1 }}
                className={`${color} p-4`}
              >
                <Icon size={72} strokeWidth={1.5} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose JUNE Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-6">Why Choose JUNE</h2>
          <p className="text-white/70 leading-relaxed">
            Built for IP professionals who demand accuracy. June simplifies 
            complex filings with intelligent automation and complete 
            transparency.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
