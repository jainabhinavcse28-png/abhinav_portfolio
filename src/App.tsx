/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Cpu, 
  Globe, 
  Award, 
  BookOpen, 
  Briefcase, 
  ChevronRight,
  User,
  MapPin,
  Calendar,
  Rocket
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode, icon: any }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
      <Icon size={24} />
    </div>
    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{children}</h2>
  </div>
);

const ExperienceCard = ({ title, company, period, description, skills }: { title: string, company: string, period: string, description: string[], skills?: string[] }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="relative pl-8 pb-12 last:pb-0 border-l-2 border-indigo-100 ml-4"
  >
    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-sm" />
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
        <div>
          <h3 className="text-xl font-bold text-slate-900">{title}</h3>
          <p className="text-indigo-600 font-medium">{company}</p>
        </div>
        <div className="flex items-center text-slate-500 text-sm bg-slate-50 px-3 py-1 rounded-full w-fit">
          <Calendar size={14} className="mr-2" />
          {period}
        </div>
      </div>
      <ul className="space-y-2 mb-4">
        {description.map((item, i) => (
          <li key={i} className="text-slate-600 flex items-start gap-2">
            <span className="text-indigo-400 mt-1.5">•</span>
            {item}
          </li>
        ))}
      </ul>
      {skills && (
        <div className="flex flex-wrap gap-2">
          {skills.map(skill => (
            <span key={skill} className="text-xs font-medium px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md">
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  </motion.div>
);

const SkillBadge = ({ name, level }: { name: string, level?: string }) => (
  <div className="group bg-white border border-slate-200 p-4 rounded-xl hover:border-indigo-300 hover:shadow-sm transition-all">
    <div className="flex items-center justify-between mb-1">
      <span className="font-semibold text-slate-800">{name}</span>
      {level && <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">{level}</span>}
    </div>
    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: '100%' }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-indigo-500 rounded-full"
      />
    </div>
  </div>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tight text-indigo-600"
          >
            AJ.
          </motion.span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            {['About', 'Experience', 'Skills', 'Highlights'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-indigo-600 transition-colors">
                {item}
              </a>
            ))}
            <a 
              href="mailto:abhijain4554@gmail.com"
              className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all shadow-sm hover:shadow-md"
            >
              Contact Me
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-200 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 text-center md:text-left"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Available for Summer Internships
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                Abhinav <span className="text-indigo-600">Jain</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl">
                Computer Science Sophomore at <span className="font-semibold text-slate-900">VIT Vellore</span>. 
                Passionate about building impactful technology and leading community initiatives. 
                Head of Finance at IEEE-PELS VIT.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <a 
                  href="https://www.linkedin.com/in/abhinav-jain-vit/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all shadow-lg"
                >
                  <Linkedin size={20} />
                  LinkedIn
                </a>
                <a 
                  href="mailto:abhijain4554@gmail.com"
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-all shadow-sm"
                >
                  <Mail size={20} />
                  Email Me
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-indigo-100 overflow-hidden border-4 border-white shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://picsum.photos/seed/abhinav/800/800" 
                  alt="Abhinav Jain" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                    <Code2 size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Skills</p>
                    <p className="text-sm font-bold text-slate-900">Front-End Developer</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About / Education */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle icon={BookOpen}>Education</SectionTitle>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                  <Globe className="text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Vellore Institute of Technology</h3>
                  <p className="text-slate-500">B.Tech in Computer Science & Engineering</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Duration</span>
                  <span className="font-semibold">2024 — 2028</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Location</span>
                  <span className="font-semibold">Vellore, Tamil Nadu</span>
                </div>
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Focusing on core computer science principles, data structures, algorithms, and modern software development practices.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                  <Award className="text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Raunaq Public School</h3>
                  <p className="text-slate-500">High School Education</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Location</span>
                  <span className="font-semibold">New Delhi, India</span>
                </div>
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Completed senior secondary education with a strong focus on Science and Mathematics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle icon={Briefcase}>Experience</SectionTitle>
          <div className="max-w-4xl">
            <ExperienceCard 
              title="Head of Finance"
              company="IEEE-PELS VIT VELLORE"
              period="Jan 2026 — Present"
              description={[
                "Leading the financial planning and budget management for club activities and events.",
                "Coordinating with the board members to ensure smooth execution of technical workshops and seminars.",
                "Managing sponsorships and resource allocation for large-scale events."
              ]}
              skills={["Financial Planning", "Team Management", "Leadership"]}
            />
            <ExperienceCard 
              title="Core Member"
              company="IEEE-PELS VIT VELLORE"
              period="Jan 2025 — Jan 2026"
              description={[
                "Contributed to front-end development projects using HTML and CSS.",
                "Active member of the organizing committee for various technical events.",
                "Collaborated with cross-functional teams to deliver successful club initiatives."
              ]}
              skills={["HTML", "CSS", "Teamwork"]}
            />
            <ExperienceCard 
              title="Organizing Committee Member"
              company="Yantra VIT Vellore"
              period="Feb 2026"
              description={[
                "Managed event logistics and participant coordination for the Yantra technical fest.",
                "Ensured smooth execution of scheduled activities and handled on-ground operations."
              ]}
              skills={["Event Management", "Operations"]}
            />
            <ExperienceCard 
              title="Volunteer"
              company="graVITas VIT Vellore"
              period="Sep 2025 — Oct 2025"
              description={[
                "Assisted in the organization of VIT's annual technical festival, graVITas.",
                "Supported event management teams in coordinating large-scale student participation."
              ]}
            />
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle icon={Terminal}>Technical Skills</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            <SkillBadge name="C++" level="Advanced" />
            <SkillBadge name="Python" level="Intermediate" />
            <SkillBadge name="HTML/CSS" level="Advanced" />
            <SkillBadge name="C Programming" level="Advanced" />
            <SkillBadge name="Verilog" level="Intermediate" />
            <SkillBadge name="MATLAB" level="Intermediate" />
            <SkillBadge name="OOP" level="Advanced" />
            <SkillBadge name="Front-End Dev" level="Intermediate" />
          </div>

          <SectionTitle icon={User}>Interpersonal Skills</SectionTitle>
          <div className="flex flex-wrap gap-3">
            {["Team Management", "Event Management", "Leadership", "Financial Planning", "Public Speaking", "Problem Solving"].map(skill => (
              <span key={skill} className="px-6 py-3 bg-slate-50 border border-slate-100 text-slate-700 rounded-2xl font-medium hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all cursor-default">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section id="highlights" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle icon={Rocket}>Key Highlights</SectionTitle>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm"
            >
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-6">
                <Rocket size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Meeting Dr. Veeramuthuvel</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Had the honor of meeting the Project Director of Chandrayaan 3 at ISRO. Discussed the future of space exploration and technology in India.
              </p>
              <div className="mt-6 text-xs font-bold text-slate-400 uppercase tracking-widest">July 2024</div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm"
            >
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">TED Talk Organizer</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Served as a Member of the Board and Organizing Committee for the TED Talk by IEEE PELS, hosting industry leaders from Philips R&D.
              </p>
              <div className="mt-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Feb 2026</div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm"
            >
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Terminal size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Hackovation 36h Hackathon</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Core organizing member for Hackovation by IEEE PELS. Managed operations for a 36-hour intensive innovation marathon.
              </p>
              <div className="mt-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Sept 2025</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Let's build something together.</h2>
              <p className="text-slate-400 max-w-md">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
            </div>
            <div className="flex gap-4">
              <a 
                href="mailto:abhijain4554@gmail.com"
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Mail size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/in/abhinav-jain-vit/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© 2026 Abhinav Jain. All rights reserved.</p>
            <div className="flex gap-8">
              <p>Vellore Institute of Technology, Vellore</p>
              <p>New Delhi, India</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
