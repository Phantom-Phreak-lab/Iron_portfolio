import ProjectCard from '../ProjectCard';

export default function ProjectCardExample() {
  return (
    <div className="p-8">
      <ProjectCard
        missionNumber="MISSION 01"
        title="Face Recognition System"
        description="Teaching machines to recognize familiar faces — safely and fast."
        tools={["Python", "OpenCV", "Firebase"]}
        impact="Automated real-time attendance tracking with 98% accuracy."
        notebookUrl="#"
        index={0}
      />
    </div>
  );
}
