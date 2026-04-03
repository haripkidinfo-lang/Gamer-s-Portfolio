import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Download, Play } from "lucide-react";

export default function GameDetail() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="relative h-[60vh] w-full bg-black">
        <img 
          src="/detail-dhurandhar.png" 
          alt="Dhurandhar Gameplay" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:px-24">
          <div className="max-w-6xl mx-auto">
            <Link href="/projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white transition-colors text-sm font-bold uppercase tracking-wider mb-6">
              <ArrowLeft className="w-4 h-4" />
              <span>Games</span>
            </Link>
            
            <h1 className="font-display text-5xl md:text-7xl font-black tracking-tighter text-white">
              DHURANDHAR
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">About the Project</h2>
              <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
                Dhurandhar is an ambitious fan-project that turns cinematic live-action sequences into playable gameplay. 
                Featuring a complex Karma Point system, Metahuman characters (Tonga and Hamza), and a dynamic city environment built in UE5.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="border-t border-card-border pt-6">
                <h3 className="font-bold text-lg text-white mb-2">Karma Point System</h3>
                <p className="text-muted-foreground">Dynamic morality affecting gameplay choices and world reaction.</p>
              </div>
              <div className="border-t border-card-border pt-6">
                <h3 className="font-bold text-lg text-white mb-2">Metahumans</h3>
                <p className="text-muted-foreground">Ultra-realistic characters Tonga and Hamza powered by UE5.</p>
              </div>
              <div className="border-t border-card-border pt-6">
                <h3 className="font-bold text-lg text-white mb-2">UE5 City Environment</h3>
                <p className="text-muted-foreground">A sprawling Mumbai built for verticality.</p>
              </div>
              <div className="border-t border-card-border pt-6">
                <h3 className="font-bold text-lg text-white mb-2">Fan Project</h3>
                <p className="text-muted-foreground">A passion project demonstrating solo dev capabilities.</p>
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <div className="bg-card border border-card-border p-8 sticky top-32">
              <h3 className="font-bold text-lg text-white mb-6 uppercase tracking-wider">Links</h3>
              
              <a 
                href="http://www.youtube.com/watch?v=KS_nVjpqS1Q"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-white text-black font-bold py-4 px-6 hover:bg-gray-200 transition-colors mb-4"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Watch Devlog</span>
              </a>

              <a
                href="https://enentee.gumroad.com/l/Dhurandhar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 border border-white text-white font-bold py-4 px-6 hover:bg-white/10 transition-colors"
              >
                <Download className="w-5 h-5" />
                <span>Download (Win)</span>
              </a>
              
              <div className="mt-8 pt-8 border-t border-card-border space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Engine</span>
                  <span className="text-white font-medium">UE 5.3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-primary font-medium">Alpha</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Developer</span>
                  <span className="text-white font-medium">Enentee</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}