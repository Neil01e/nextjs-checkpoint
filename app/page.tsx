import Image from "next/image";
import Link from "next/link";
import { projects, skills, socials } from "./data/portfolio";
import ProjectCard from "./components/ProjectCard";
import { Project, Skill } from "./types";

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Projects Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title text-center">Featured Projects</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and
            expertise
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project: Project, index: number) => (
              <div
                key={project.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/projects" className="btn-outline">
              View All Projects →
            </Link>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <h2 className="section-title text-center">My Skills</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            I work with a variety of technologies to bring ideas to life
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((category: Skill, index: number) => (
              <div
                key={index}
                className="card p-8 text-center group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {index === 0 ? "🎨" : index === 1 ? "⚙️" : "🛠️"}
                </div>
                <h3 className="text-xl font-bold mb-4">{category.category}</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {category.items.map((skill: string, skillIndex: number) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
