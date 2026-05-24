import React from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    name: "Data Analysis Dashboard",
    description:
          "An interactive data analysis dashboard built with Python libraries to analyze, filter, and visualize datasets.",
    features: [
      "Data Cleaning & Preprocessing",
    "Interactive Filters",
    "Charts & Visualizations",
    "Dataset Insights",
    "Export-ready Analysis"
    ],
    tech: ["Python", "NumPy", "Pandas", "Matplotlib" , "React ","Fast api "],
    live: "https://your-live-demo.com",
    github: "https://github.com/princecodes03",
  },
    {
  name: "Reel Project",
  description:
    "A modern reel-style social media frontend application with login authentication UI, smooth vertical scrolling, and save reel functionality.",
  features: [
    "User Authentication UI",
    "Vertical Reel Scrolling",
    "Save Reel Feature",
    "Responsive Design",
    "Modern Social Media UI"
  ],
  tech: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
  live: "https://reel-project-f34i5e1ez-yadav-prince-s-projects.vercel.app",
  github: "https://github.com/p03-eng/Reel-project-",
},
    {
  name: "Placement Prediction ML Project",
  description:
    "A beginner machine learning project that predicts student placement chances using academic performance, skills, and communication data.",
  features: [
    "Placement Chance Prediction",
    "CGPA & IQ Based Analysis",
    "Internship and Project Evaluation",
    "Random Forest Classifier Model",
    "Fast Prediction System"
  ],
  tech: ["Python", "Pandas", "Scikit-learn", "Joblib"],
  live: "YOUR_LIVE_LINK",
  github: "https://github.com/p03-eng/placement-prediction-ml",
}
];

const Projects = () => {
  return (
    <section id="projects" className="bg-slate-950 text-white px-6 sm:px-10 lg:px-20 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-blue-400 font-medium mb-3">My Work</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Featured Projects
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Projects that show real-world development skills, clean UI, backend logic,
            and practical problem solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.name}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition-all duration-300 shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-3">{project.name}</h3>

              <p className="text-slate-400 mb-5 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-5">
                <h4 className="text-sm font-semibold text-blue-400 mb-3">
                  Key Features
                </h4>

                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-slate-300 text-sm flex items-center gap-2"
                    >
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-blue-400 mb-3">
                  Tech Stack
                </h4>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-slate-700 hover:border-blue-500 px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                  <Github size={16} />
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;