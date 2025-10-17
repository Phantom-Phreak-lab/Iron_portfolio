import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronDown, FileText } from 'lucide-react';
import arcReactorImg from '@assets/generated_images/Arc_Reactor_energy_core_d7b248a1.png';

export default function HeroSection() {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-hero">
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <motion.img
          src={arcReactorImg}
          alt="Arc Reactor"
          className="w-[600px] h-[600px] object-contain"
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h1 className="font-orbitron text-5xl md:text-7xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">
              Every Algorithm Has an Author.
            </span>
          </h1>
        </motion.div>

        <motion.p
          className="font-poppins text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          I'm <span className="text-primary font-semibold">Aditya Yadav</span> — teaching AI to see, think, and adapt.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <Button
            size="lg"
            onClick={scrollToProjects}
            className="min-w-[200px] font-orbitron text-base shadow-[0_0_20px_rgba(0,240,255,0.5)] hover:shadow-[0_0_30px_rgba(0,240,255,0.7)] transition-all"
            data-testid="button-view-projects"
          >
            <ChevronDown className="mr-2 h-5 w-5" />
            View Projects
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="min-w-[200px] font-orbitron text-base backdrop-blur-sm bg-background/30 border-primary hover:bg-primary/10"
            data-testid="button-access-resume"
          >
            <FileText className="mr-2 h-5 w-5" />
            Access Resume
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="h-8 w-8 text-primary opacity-50" />
      </motion.div>
    </section>
  );
}
