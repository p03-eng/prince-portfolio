import React from "react";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
const HeroSection = () =>  {
  return (
    <section  id= "home"className="min-h-screen w-full bg-slate-950 text-white flex items-center px-6 sm:px-10 lg:px-20 py-20">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-center lg:text-left">
          <p className="text-blue-400 font-medium mb-4 tracking-wide">
            Hi, I&apos;m
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-5">
            Prince Yadav
          </h1>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300 mb-6">
           Python Developer & AI/ML Engineer
          </h2>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
           Building intelligent applications and automation systems using Python, Machine Learning, SQL, and modern AI tools. Focused on creating scalable, data-driven solutions with real-world impact.

          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-blue-600/20"
            >
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="/Prince resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 border border-slate-600 hover:border-blue-500 hover:text-blue-400 px-6 py-3 rounded-xl font-medium transition-all duration-300"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-xl font-medium transition-all duration-300"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center lg:justify-start gap-5">
            <a
              href="https://github.com/p03-eng"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300"
            >
              <Github size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/prince-yadav-1778ba375"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300"
            >
              <Linkedin size={22} />
            </a>
          </div>
        </div>

        {/* Right Image / Illustration */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80">
            <div className="absolute inset-0 bg-blue-600 rounded-full blur-3xl opacity-25 animate-pulse" />

            <div className="relative w-full h-full rounded-full border-4 border-slate-800 bg-slate-900 overflow-hidden shadow-2xl shadow-blue-900/30 flex items-center justify-center">
              {/* Replace this with your own profile image */}
              <img
                src="/profile.png"
                alt="Prince Yadav"
               className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
