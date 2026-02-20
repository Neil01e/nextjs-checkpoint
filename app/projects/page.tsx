import { projects } from "../data/portfolio";
import ProjectCard from "../components/ProjectCard";
import { Project } from "../types";

export default function Projects() {
  return (
    <div className="container-custom py-20 animate-fade-in">
      <h1 className="section-title">My Projects</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project: Project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
