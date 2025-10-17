import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  missionNumber: string;
  title: string;
  description: string;
  tools: string[];
  impact?: string;
  outcome?: string;
  models?: string[];
  notebookUrl?: string;
  index: number;
}

export default function ProjectCard({
  missionNumber,
  title,
  description,
  tools,
  impact,
  outcome,
  models,
  notebookUrl,
  index,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      whileHover={{ scale: 1.02 }}
      data-testid={`card-project-${index}`}
    >
      <Card className="h-full backdrop-blur-md bg-card/50 border-primary/30 hover:border-primary/60 hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] transition-all duration-300 overflow-hidden">
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between">
            <span className="font-orbitron text-sm font-semibold text-primary" data-testid={`text-mission-${index}`}>
              {missionNumber}
            </span>
          </div>

          <h3 className="font-orbitron text-xl font-bold text-foreground leading-tight" data-testid={`text-title-${index}`}>
            {title}
          </h3>

          <p className="text-muted-foreground leading-relaxed" data-testid={`text-description-${index}`}>
            {description}
          </p>

          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Tools:</p>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, i) => (
                  <Badge
                    key={i}
                    variant="outline"
                    className="border-primary/40 text-primary bg-primary/5"
                    data-testid={`badge-tool-${index}-${i}`}
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
            </div>

            {models && models.length > 0 && (
              <div>
                <p className="text-xs text-muted-foreground mb-2">Models Built:</p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  {models.map((model, i) => (
                    <li key={i}>{model}</li>
                  ))}
                </ul>
              </div>
            )}

            {impact && (
              <div>
                <p className="text-xs text-primary/80 mb-1">Impact:</p>
                <p className="text-sm text-foreground">{impact}</p>
              </div>
            )}

            {outcome && (
              <div>
                <p className="text-xs text-secondary/80 mb-1">Outcome:</p>
                <p className="text-sm text-foreground">{outcome}</p>
              </div>
            )}
          </div>

          {notebookUrl && (
            <Button
              size="sm"
              variant="outline"
              className="w-full font-orbitron backdrop-blur-sm bg-accent/20 border-primary/40 hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all"
              data-testid={`button-notebook-${index}`}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Open Notebook
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
