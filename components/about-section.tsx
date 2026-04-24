"use client";

import { SectionWrapper } from "./section-wrapper";
import { motion } from "framer-motion";

const ACCENT_LIGHT = "#67e8f9";
const ACCENT = "#22d3ee";

export function AboutSection() {
  return (
    <SectionWrapper id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span style={{ color: ACCENT }} className="font-mono text-xl">
            01.
          </span>
          About Me
          <span className="flex-1 h-px bg-gray-800 ml-4" />
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-12 mt-12">
          <div className="md:col-span-2 space-y-4 text-gray-400 leading-relaxed">
            <p>
              I&apos;m an AI Engineer and Data Scientist with a background in physics, 
              passionate about building intelligent systems that solve real-world problems. 
              My work focuses on applying machine learning and AI to practical use cases, 
              from document intelligence to conversational systems.
            </p>
            <p>
              Currently, I specialize in developing end-to-end machine learning pipelines,
              from data collection and preprocessing to model deployment and monitoring.
              I&apos;ve worked on projects ranging from natural language processing to
              computer vision and predictive analytics.
            </p>
            <p>
              When I&apos;m not training models, you can find me exploring the latest
              research papers, contributing to open-source projects, or writing technical
              articles to share knowledge with the community.
            </p>

            <div className="pt-4">
              <p className="text-white font-medium mb-4">
                Technologies I work with:
              </p>

              <ul className="grid grid-cols-2 gap-2 text-sm font-mono">
                {[
                  "Python",
                  "TensorFlow",
                  "PyTorch",
                  "Scikit-learn",
                  "SQL",
                  "AWS/GCP",
                  "Docker",
                  "MLflow",
                ].map((tech) => (
                  <li key={tech} className="flex items-center gap-2 text-gray-400">
                    <span style={{ color: ACCENT_LIGHT }}>▹</span>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative group">
            <div className="relative w-full aspect-square max-w-[280px] mx-auto">
              <div
                style={{ borderColor: ACCENT }}
                className="absolute inset-0 border-2 rounded-lg translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"
              />

              <div className="relative w-full h-full bg-[#0b1117] rounded-lg overflow-hidden">
                <div
                  style={{ backgroundColor: `${ACCENT}22` }}
                  className="absolute inset-0 mix-blend-multiply transition-opacity group-hover:opacity-0"
                />

                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <div
                      style={{ backgroundColor: `${ACCENT}22` }}
                      className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center"
                    >
                      <span style={{ color: ACCENT_LIGHT }} className="text-4xl font-mono">
                        AI
                      </span>
                    </div>
                    <p className="text-sm font-mono">Your Photo</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}