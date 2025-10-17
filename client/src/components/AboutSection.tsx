import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import profileImg from '@assets/generated_images/Glowing_edge-lit_profile_portrait_80a81b7e.png';

export default function AboutSection() {
  return (
    <section className="relative py-20 px-4 md:px-8" data-testid="section-about">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-orbitron text-4xl md:text-5xl font-bold text-center mb-16 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary">The</span> Blueprint
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="relative group"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative overflow-hidden rounded-md border-2 border-primary/30 shadow-[0_0_30px_rgba(0,240,255,0.3)]">
              <img
                src={profileImg}
                alt="Aditya Yadav"
                className="w-full h-auto object-cover"
                data-testid="img-profile"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-30 blur-xl -z-10 group-hover:opacity-50 transition-opacity" />
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-bio">
              I began my AI journey in <span className="text-foreground font-semibold">Lucknow</span>, exploring how code can make machines see.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My first spark came inside <span className="text-primary font-semibold">Google Colab</span> — a notebook that learned to recognize faces.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              That notebook became my <span className="text-secondary font-semibold">first mission</span>, proving that intelligence can be built line by line.
            </p>

            <div className="pt-4">
              <Button
                size="lg"
                variant="outline"
                className="font-orbitron backdrop-blur-sm bg-accent/30 border-primary/50 hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all"
                data-testid="button-colab-mission"
              >
                <ExternalLink className="mr-2 h-5 w-5" />
                Open My First Colab Mission
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
