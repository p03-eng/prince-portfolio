import React from "react";
import { Code2, Server, Database, Wrench,BarChart3} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend",
    icon: <Code2 size={24} />,
    skills: ["React", "Html", "Css", "Tailwind CSS","JavaScript"],
  },
  {
    title: "Backend",
    icon: <Server size={24} />,
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    title: "Database",
    icon: <Database size={24} />,
    skills: ["MongoDB", "PostgreSQL","My Sql"],
  },
  {
    title: "Tools",
    icon: <Wrench size={24} />,
    skills: ["Git", "GitHub",  "Vercel", "Firebase"],
  },
  {
    title: "Data Analysis",
    icon: <BarChart3 size = {24}/>,
    skills:["NumPy","Pandas","Matplotlib","Seaborn","Data Cleaning","ML","Scikit-learn","Data Visualization","EDA"],
  }
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-white px-6 sm:px-10 lg:px-20 py-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-blue-400 font-medium mb-3">Technical Skills</p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Skills & Technologies
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Technologies I use to build responsive interfaces, scalable APIs,
            reliable databases, and production-ready applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center mb-5">
                {group.icon}
              </div>

              <h3 className="text-xl font-bold mb-4">{group.title}</h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-800 text-slate-300 text-sm px-4 py-2 rounded-full border border-slate-700"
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
  );
};

export default Skills;