import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Projects() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans pt-32 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tighter text-white">
            Games
          </h1>
          <div className="h-1 w-16 bg-primary mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Link href="/projects/dhurandhar" className="group block">
              <div className="bg-card border border-card-border overflow-hidden transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)]">
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-black">
                  <img 
                    src="/project-dhurandhar.png" 
                    alt="Dhurandhar" 
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-black/60 px-3 py-1 text-xs font-bold tracking-widest text-white border border-white/10 uppercase">
                    UE5
                  </div>
                </div>
                
                <div className="p-6 md:p-8 flex flex-col">
                  <h2 className="font-display text-2xl font-bold text-white mb-3">
                    DHURANDHAR
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    A high-stakes chase sequence inspired by the movie Dandal.
                  </p>
                  <div className="flex items-center text-white font-bold text-sm tracking-wider uppercase group-hover:text-primary transition-colors">
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:mt-24"
          >
            <Link href="/projects/ramayana" className="group block">
              <div className="bg-card border border-card-border overflow-hidden transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)]">
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-black">
                  <img
                    src="/project-ramayana.png"
                    alt="Ramayana Game"
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-black/60 px-3 py-1 text-xs font-bold tracking-widest text-white border border-white/10 uppercase">
                    UE5
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col">
                  <h2 className="font-display text-2xl font-bold text-white mb-3">
                    RAMAYANA
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    An epic mythological action game bringing India's greatest ancient story to life.
                  </p>
                  <div className="flex items-center text-white font-bold text-sm tracking-wider uppercase group-hover:text-primary transition-colors">
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}