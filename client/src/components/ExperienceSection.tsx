import { motion } from 'framer-motion';
import TimelineNode from './TimelineNode';

const timeline = [
  {
    type: 'experience' as const,
    organization: 'VaultofCodes',
    role: 'AI & Prompt Engineering Intern',
    period: 'Jun–Jul 2025',
    description: 'Optimized prompts, improved LLM accuracy, applied NLP methods.',
    tags: ['AI', 'Prompt Engineering', 'NLP'],
  },
  {
    type: 'experience' as const,
    organization: 'Oasis Infobyte',
    role: 'Data Science Intern',
    period: 'Sep–Oct 2025',
    description: 'Preprocessed data, built ML baselines, and explored model metrics.',
    tags: ['Data Science', 'Machine Learning', 'Analytics'],
  },
  {
    type: 'education' as const,
    organization: 'University of Lucknow',
    role: 'B.Tech CSE (AI)',
    period: 'Expected 2027',
    description: 'Courses: DSA, ML, NLP, Database Systems.',
    tags: ['Computer Science', 'Artificial Intelligence'],
  },
  {
    type: 'education' as const,
    organization: 'Intellipaat × IIT Indore',
    role: 'AI & Data Science Program',
    period: 'In Progress',
    description: 'Deep Learning | Time Series | TensorFlow | Keras.',
    tags: ['Deep Learning', 'TensorFlow', 'Keras'],
  },
];

export default function ExperienceSection() {
  return (
    <section className="relative py-20 px-4 md:px-8" data-testid="section-experience">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="font-orbitron text-4xl md:text-5xl font-bold text-center mb-4 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary">The</span> Network
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Experience & Education Timeline
        </motion.p>

        <div className="space-y-0">
          {timeline.map((item, index) => (
            <TimelineNode
              key={index}
              {...item}
              index={index}
              isLast={index === timeline.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
