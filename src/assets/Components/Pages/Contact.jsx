import React from "react";
import {
  Mail,
  Linkedin,
  Github,
  Download,
  ArrowUpRight,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="w-full bg-slate-950 text-white px-4 sm:px-6 md:px-10 lg:px-20 py-16 sm:py-20"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-blue-400 font-medium mb-3">
            Contact
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Let&apos;s Work Together
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Open to internships, freelance projects, collaborations,
            and full-time opportunities.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {/* Email */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=princeyadav.dev01@gmail.com"
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center mb-5">
              <Mail size={24} />
            </div>

            <h3 className="text-xl font-bold mb-2">Email</h3>

            <p className="text-slate-400 text-sm break-all">
              princeyadav.dev01@gmail.com
            </p>

            <div className="mt-5 flex items-center gap-2 text-blue-400 text-sm font-medium">
              Connect
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
              />
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href= "https://www.linkedin.com/in/prince-yadav-1778ba375"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center mb-5">
              <Linkedin size={24} />
            </div>

            <h3 className="text-xl font-bold mb-2">LinkedIn</h3>

            <p className="text-slate-400 text-sm">
              linkedin.com/in/yourusername
            </p>

            <div className="mt-5 flex items-center gap-2 text-blue-400 text-sm font-medium">
              View Profile
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
              />
            </div>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/p03-eng?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center mb-5">
              <Github size={24} />
            </div>

            <h3 className="text-xl font-bold mb-2">GitHub</h3>

            <p className="text-slate-400 text-sm">
              github.com/yourusername
            </p>

            <div className="mt-5 flex items-center gap-2 text-blue-400 text-sm font-medium">
              View Repositories
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
              />
            </div>
          </a>

          {/* Resume */}
          <a
            href="/Prince resume.pdf"
            download
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center mb-5">
              <Download size={24} />
            </div>

            <h3 className="text-xl font-bold mb-2">Resume</h3>

            <p className="text-slate-400 text-sm">
              Download my latest resume
            </p>

            <div className="mt-5 flex items-center gap-2 text-blue-400 text-sm font-medium">
              Download
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;