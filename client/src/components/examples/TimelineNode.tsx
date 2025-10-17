import TimelineNode from '../TimelineNode';

export default function TimelineNodeExample() {
  return (
    <div className="p-8">
      <TimelineNode
        type="experience"
        organization="VaultofCodes"
        role="AI & Prompt Engineering Intern"
        period="Jun–Jul 2025"
        description="Optimized prompts, improved LLM accuracy, applied NLP methods."
        tags={["AI", "Prompt Engineering", "NLP"]}
        index={0}
      />
    </div>
  );
}
