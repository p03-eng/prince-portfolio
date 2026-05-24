import React from "react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800 px-4 sm:px-6 md:px-10 lg:px-20 py-8 sm:py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-white">
            Prince<span className="text-blue-500">.</span>
          </h2>

          <p className="text-slate-400 text-sm mt-2 max-w-md">
           AI/ML Developer focused on building intelligent, data-driven applications using machine learning, Python, and modern web technologies.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/p03-eng?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full bg-slate-900 border border-slate-800 hover:border-blue-500 flex items-center justify-center text-slate-300 hover:text-blue-400 transition"
          >
            <Github size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/prince-yadav-1778ba375"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full bg-slate-900 border border-slate-800 hover:border-blue-500 flex items-center justify-center text-slate-300 hover:text-blue-400 transition"
          >
            <Linkedin size={20} />
          </a>

          <a
             href="https://mail.google.com/mail/?view=cm&fs=1&to=princeyadav.dev01@gmail.com"
            className="w-11 h-11 rounded-full bg-slate-900 border border-slate-800 hover:border-blue-500 flex items-center justify-center text-slate-300 hover:text-blue-400 transition"
          >
            <Mail size={20} />
          </a>

          {/* Back To Top */}
          <a
            href="#home"
            className="w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white transition"
          >
            <ArrowUp size={20} />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-800 mt-8 pt-6 text-center">
        <p className="text-slate-500 text-sm">
          © 2026 Prince Yadav. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;