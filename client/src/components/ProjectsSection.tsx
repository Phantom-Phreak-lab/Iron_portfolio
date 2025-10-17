import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const projects = [
  {
    missionNumber: 'MISSION 01',
    title: 'Face Recognition Attendance System',
    description: 'Teaching machines to recognize familiar faces — safely and fast.',
    tools: ['Python', 'OpenCV', 'face_recognition', 'Firebase'],
    impact: 'Automated real-time attendance tracking with 98% accuracy.',
    notebookUrl: '#',
  },
  {
    missionNumber: 'MISSION 02',
    title: 'Neural Network Lab',
    description: 'Training artificial neurons — one layer at a time.',
    tools: ['Python', 'NumPy', 'TensorFlow', 'Keras', 'Matplotlib'],
    models: [
      'Sigmoid activation function',
      'Dense neural network (feedforward)',
      'Binary classification',
      'Model evaluation (accuracy & loss visualization)',
    ],
    outcome: 'Learned and implemented Deep Learning workflows.',
    notebookUrl: '#',
  },
  {
    missionNumber: 'MISSION 03',
    title: 'Machine Learning Mini Projects',
    description: 'From data to decisions.',
    tools: ['Scikit-learn', 'Pandas', 'Matplotlib'],
    models: [
      'Linear Regression',
      'Logistic Regression',
      'K-Means Clustering',
      'Decision Tree',
    ],
    outcome: 'Mastered ML pipelines from data preprocessing to evaluation.',
    notebookUrl: '#',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 px-4 md:px-8" data-testid="section-projects">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-orbitron text-4xl md:text-5xl font-bold text-center mb-4 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary">The</span> Workshop
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Mission files from the HUD
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
