import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface TimelineNodeProps {
  type: 'experience' | 'education';
  organization: string;
  role?: string;
  period: string;
  description: string;
  tags?: string[];
  index: number;
  isLast?: boolean;
}

export default function TimelineNode({
  type,
  organization,
  role,
  period,
  description,
  tags,
  index,
  isLast,
}: TimelineNodeProps) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      data-testid={`timeline-node-${index}`}
    >
      <div className="flex gap-6">
        <div className="flex flex-col items-center">
          <motion.div
            className="w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_rgba(0,240,255,0.8)]"
            whileHover={{ scale: 1.3, boxShadow: '0 0 25px rgba(0,240,255,1)' }}
            data-testid={`node-dot-${index}`}
          />
          {!isLast && (
            <div className="w-0.5 h-full bg-gradient-to-b from-primary/50 to-transparent mt-2" />
          )}
        </div>

        <div className="flex-1 pb-12">
          <Card className="backdrop-blur-md bg-card/40 border-primary/20 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.2)] transition-all duration-300">
            <div className="p-6 space-y-3">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h3 className="font-orbitron text-lg font-bold text-foreground" data-testid={`text-organization-${index}`}>
                    {organization}
                  </h3>
                  {role && (
                    <p className="text-primary font-semibold mt-1" data-testid={`text-role-${index}`}>
                      {role}
                    </p>
                  )}
                </div>
                <Badge
                  variant="outline"
                  className="border-primary/40 text-primary bg-primary/5 whitespace-nowrap"
                  data-testid={`badge-period-${index}`}
                >
                  {period}
                </Badge>
              </div>

              <p className="text-muted-foreground leading-relaxed" data-testid={`text-description-${index}`}>
                {description}
              </p>

              {tags && tags.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {tags.map((tag, i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="text-xs"
                      data-testid={`badge-tag-${index}-${i}`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
