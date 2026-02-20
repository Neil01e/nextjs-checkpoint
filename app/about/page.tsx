import Image from "next/image";
import { skills } from "../data/portfolio";
import { Skill } from "../types";

export default function About() {
  return (
    <div className="container-custom py-20 animate-fade-in">
      <h1 className="section-title">About Me</h1>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
          <Image
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
            alt="Workspace"
            width={800}
            height={600}
            className="object-cover w-full h-full"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-4">Who I Am</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            I&apos;m a passionate full-stack developer with experience in
            building web applications. I love solving complex problems and
            creating beautiful, user-friendly interfaces.
          </p>

          <p className="text-gray-600 mb-8 leading-relaxed">
            When I&apos;m not coding, you can find me hiking, reading tech
            blogs, or experimenting with new technologies. I believe in
            continuous learning and staying up-to-date with the latest industry
            trends.
          </p>

          <div className="space-y-6">
            {skills.map((skillGroup: Skill, index: number) => (
              <div key={index}>
                <h3 className="text-lg font-semibold mb-3">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill: string, skillIndex: number) => (
                    <span
                      key={skillIndex}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
