"use client";

import { SectionWrapper } from "./section-wrapper";
import { motion } from "framer-motion";
import { Brain, Database, Code2, LineChart, Cloud, Cpu } from "lucide-react";

const ACCENT_LIGHT = "#67e8f9";
const ACCENT = "#22d3ee";

const skillCategories = [
  {
    icon: Brain,
    title: "Machine Learning",
    skills: ["Deep Learning", "Neural Networks", "NLP", "Computer Vision", "Reinforcement Learning"],
  },
  {
    icon: Database,
    title: "Data Engineering",
    skills: ["ETL Pipelines", "Data Warehousing", "Apache Spark", "Airflow", "Data Modeling"],
  },
  {
    icon: Code2,
    title: "Programming",
    skills: ["Python", "R", "SQL", "JavaScript", "Scala"],
  },
  {
    icon: LineChart,
    title: "Analytics",
    skills: ["Statistical Analysis", "A/B Testing", "Visualization", "Dashboards", "Business Intelligence"],
  },
  {
    icon: Cloud,
    title: "Cloud & MLOps",
    skills: ["AWS", "GCP", "Docker", "Kubernetes", "MLflow", "CI/CD"],
  },
  {
    icon: Cpu,
    title: "Frameworks",
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "Hugging Face", "LangChain"],
  },
];

export function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="py-24 px-6 bg-[#020607]/40">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span style={{ color: ACCENT }} className="font-mono text-xl">
            02.
          </span>
          Skills & Expertise
          <span className="flex-1 h-px bg-gray-800 ml-4" />
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{
                borderColor: index === 1 ? `${ACCENT}88` : "rgba(31,41,55,0.9)",
              }}
              className="group p-6 bg-[#05080d]/80 border rounded-lg transition-all duration-300 hover:border-[#67e8f9]/70 hover:shadow-[0_0_25px_rgba(103,232,249,0.12)]"
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  style={{ backgroundColor: `${ACCENT}18` }}
                  className="p-3 rounded-lg transition-colors group-hover:bg-[#67e8f9]/20"
                >
                  <category.icon style={{ color: ACCENT }} className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-gray-400 text-sm flex items-center gap-2"
                  >
                    <span
                      style={{ backgroundColor: ACCENT }}
                      className="w-1.5 h-1.5 rounded-full"
                    />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}