import React from "react";
import { Briefcase, GraduationCap, Award, Code, GitPullRequest } from "lucide-react";

const timelineItems = [
  {
  type: "Education",
  title: "Master of Business Administration (MBA) in Information Technology",
  org: "Parul University",
  date: "2026 - Present",
  icon: GraduationCap,
  points: [
    "Currently pursuing MBA in Information Technology.",
    "Learning business management, IT strategy, and technology-driven solutions.",
  ],
},
  {
  type: "Internship",
  title: "Web Development Intern",
  org: "AA Digital Solution",
  date: "May 2025 - June 2025",
  icon: Briefcase,
  points: [
    "Developed and maintained responsive web pages using HTML, CSS, and JavaScript.",
    "Collaborated with the team to improve UI/UX and resolve design issues.",
    "Learned frontend development concepts and real project workflows.",
    "Gained hands-on experience in debugging and building web applications.",
  ],
},
 
    {
  type: "Education",
  title: "Bachelor of Computer Applications (BCA)",
  org: "K.S.V University",
  date: "2022 - 2025",
  icon: GraduationCap,
  points: [
    "Focused on programming, web development, and software engineering fundamentals.",
    "Worked on frontend development and beginner machine learning projects.",
  ],
},
    {
  type: "Education",
  title: "Higher Secondary (12th)",
  org: "G.S.E Board",
  date: "2022",
  icon: GraduationCap,
  points: [
    "Completed higher secondary education with Commerce stream.",
    "Studied business, economics, and accountancy fundamentals.",
  ],
},
  {
  type: "Education",
  title: "Senior Secondary (10th)",
  org: "C.B.S.E Board",
  date: "2020",
  icon: GraduationCap,
  points: [
    "Completed secondary education under the C.B.S.E board.",
    "Built strong fundamentals in mathematics and computer basics.",
  ],
},
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="w-full bg-slate-950 text-white px-4 sm:px-6 md:px-10 lg:px-20 py-16 sm:py-20"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-blue-400 font-medium mb-3">
            My Journey
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Experience & Education
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            A professional overview of my internships, freelance work,
            education, certifications, and practical development experience.
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-px bg-slate-800 -translate-x-1/2" />

          <div className="space-y-8 sm:space-y-10">
            {timelineItems.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={item.title}
                  className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start ${
                    isLeft ? "" : "md:[&>div:first-child]:col-start-2"
                  }`}
                >
                  <div
                    className={`bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 hover:border-blue-500 transition-all duration-300 ${
                      isLeft ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 mb-4 ${
                        isLeft ? "md:justify-end" : "justify-start"
                      }`}
                    >
                      <span className="text-xs sm:text-sm text-blue-400 bg-blue-600/10 px-3 py-1 rounded-full">
                        {item.type}
                      </span>

                      <span className="text-xs sm:text-sm text-slate-500">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold mb-2">
                      {item.title}
                    </h3>

                    <p className="text-slate-400 mb-4 text-sm sm:text-base">
                      {item.org}
                    </p>

                    <ul className="space-y-2">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className={`text-slate-300 text-sm sm:text-base leading-relaxed flex gap-2 ${
                            isLeft
                              ? "md:justify-end md:flex-row-reverse"
                              : "justify-start"
                          }`}
                        >
                          <span className="mt-2 w-2 h-2 bg-blue-500 rounded-full shrink-0"></span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 w-12 h-12 rounded-full bg-slate-900 border border-blue-500 text-blue-400 items-center justify-center z-10">
                    <Icon size={22} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;