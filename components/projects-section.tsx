"use client";

import { SectionWrapper } from "./section-wrapper";
import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";

const ACCENT_LIGHT = "#67e8f9";
const ACCENT = "#22d3ee";

const featuredProjects = [
  {
    title: "Document Intelligence System for Insurance",
    description:
      "Developed an AI-based pipeline to process and extract structured information from scanned insurance documents, including handwritten text and checkboxes. Combined OCR, computer vision, and LLM-based validation to automate document analysis and reduce manual processing.",
    tech: ["Python", "Computer Vision", "OCR", "LLMs", "Azure"],
    github: "https://github.com/danycywiak/",
    live: "https://project1.demo.com",
  },
  {
    title: "NLP Document Intelligence Platform",
    description:
      "Developed an end-to-end document processing system using transformer models for entity extraction, summarization, and classification. Processes 10K+ documents daily.",
    tech: ["PyTorch", "Hugging Face", "FastAPI", "Docker"],
    github: "https://github.com/yourusername/project2",
    live: null,
  },
  {
    title: "Predictive Analytics Dashboard",
    description:
      "Created a real-time analytics platform for forecasting business metrics using time series models. Features interactive visualizations and automated reporting.",
    tech: ["Python", "Prophet", "Plotly", "Streamlit"],
    github: "https://github.com/yourusername/project3",
    live: "https://project3.demo.com",
  },
];

const otherProjects = [
  {
    title: "Computer Vision Quality Control",
    description:
      "Automated defect detection system for manufacturing using CNNs with 99.2% accuracy.",
    tech: ["OpenCV", "TensorFlow", "Python"],
    github: "https://github.com/yourusername/project4",
  },
  {
    title: "Chatbot with RAG",
    description:
      "Context-aware conversational AI using Retrieval-Augmented Generation for enterprise knowledge bases.",
    tech: ["LangChain", "OpenAI", "Pinecone"],
    github: "https://github.com/yourusername/project5",
  },
  {
    title: "MLOps Pipeline Template",
    description:
      "Production-ready ML pipeline with automated training, versioning, and deployment workflows.",
    tech: ["MLflow", "Airflow", "Kubernetes"],
    github: "https://github.com/yourusername/project6",
  },
];

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span style={{ color: ACCENT }} className="font-mono text-xl">
            03.
          </span>
          Featured Projects
          <span className="flex-1 h-px bg-gray-800 ml-4" />
        </motion.h2>

        <div className="space-y-24 mt-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`relative grid md:grid-cols-12 gap-4 items-center ${
                index % 2 === 0 ? "" : "md:text-right"
              }`}
            >
              <div
                className={`md:col-span-7 ${
                  index % 2 === 0 ? "md:col-start-1" : "md:col-start-6"
                } md:row-start-1`}
              >
                <div className="relative aspect-video bg-[#082326]/80 rounded-lg overflow-hidden group border border-[#67e8f9]/10">
                  <div className="absolute inset-0 bg-[#67e8f9]/10 group-hover:bg-[#67e8f9]/5 transition-all duration-300" />
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-[#67e8f9]/15 flex items-center justify-center">
                        <span style={{ color: ACCENT }} className="text-2xl font-mono">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm">Project Preview</p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`md:col-span-6 ${
                  index % 2 === 0 ? "md:col-start-6" : "md:col-start-1"
                } md:row-start-1 relative z-10`}
              >
                <p style={{ color: ACCENT }} className="font-mono text-sm mb-2">
                  Featured Project
                </p>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {project.title}
                </h3>

                <div className="p-6 bg-[#05080d]/95 border border-gray-800 rounded-lg shadow-lg mb-4">
                  <p className="text-gray-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <ul
                  className={`flex flex-wrap gap-3 text-sm font-mono text-gray-400 mb-4 ${
                    index % 2 === 0 ? "" : "md:justify-end"
                  }`}
                >
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div
                  className={`flex gap-4 ${
                    index % 2 === 0 ? "" : "md:justify-end"
                  }`}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-[#67e8f9] transition-colors"
                      aria-label="GitHub"
                    >
                      <Github size={20} />
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-[#67e8f9] transition-colors"
                      aria-label="Live Demo"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-white text-center mt-24 mb-12"
        >
          Other Noteworthy Projects
        </motion.h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-6 bg-[#05080d]/80 border border-gray-800 rounded-lg hover:border-[#67e8f9]/60 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(103,232,249,0.10)] transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <Folder style={{ color: ACCENT }} className="w-10 h-10" />

                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#67e8f9] transition-colors"
                      aria-label="GitHub"
                    >
                      <Github size={18} />
                    </a>
                  )}
                </div>
              </div>

              <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-[#67e8f9] transition-colors">
                {project.title}
              </h4>

              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <ul className="flex flex-wrap gap-2 text-xs font-mono text-gray-500">
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}