import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen w-full relative bg-background text-foreground font-sans">
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero-bg.png" 
          alt="Hero background" 
          className="w-full h-full object-cover object-center opacity-30 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-start justify-center px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-muted-foreground mb-6">
            ENENTEE
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed">
            Solo independent game developer building ambitious titles in Unreal Engine 5.
          </p>

          <Link href="/projects" className="group inline-flex items-center justify-center">
            <div className="px-8 py-4 bg-primary text-white font-sans font-bold text-lg flex items-center gap-3 hover:bg-primary/90 transition-colors border border-transparent">
              <span>View Projects</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}