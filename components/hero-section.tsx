"use client";

import { motion } from "framer-motion";
import { AnimatedText, TypewriterText } from "./animated-text";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";

const ACCENT_LIGHT = "#67e8f9";
const ACCENT = "#22d3ee";
const ACCENT_DARK = "#06b6d4";

const socialLinks = [
  { icon: Github, href: "https://github.com/danycywiak", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
  { icon: Mail, href: "mailto:your.email@example.com", label: "Email" },
];

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ color: ACCENT_LIGHT }}
          className="font-mono text-sm md:text-base mb-4"
        >
          Hello, I&apos;m
        </motion.p>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
          <AnimatedText text="Daniela Cywiak" delay={0.4} />
        </h1>

        <h2
          style={{ color: ACCENT }}
          className="text-2xl md:text-4xl lg:text-5xl font-semibold mb-6"
        >
          <TypewriterText text="AI Engineer & Data Scientist" delay={1} />
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          I build intelligent systems and transform data into actionable insights.
          Specializing in machine learning, deep learning, and scalable AI solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3 }}
          className="flex justify-center gap-6 mb-12"
        >
          {socialLinks.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "rgb(156 163 175)" }}
              className="transition-colors"
              whileHover={{ scale: 1.2, y: -2, color: ACCENT_LIGHT }}
              whileTap={{ scale: 0.9 }}
              aria-label={social.label}
            >
              <social.icon size={24} />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2 }}
        >
          <a
            href="#projects"
            style={{
              backgroundColor: ACCENT_LIGHT,
              boxShadow: "0 0 25px rgba(103,232,249,0.32)",
            }}
            className="inline-flex items-center gap-2 px-8 py-3 text-black font-medium rounded-md transition-all hover:opacity-90"
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = ACCENT;
              e.currentTarget.style.boxShadow = "0 0 30px rgba(103,232,249,0.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = ACCENT_LIGHT;
              e.currentTarget.style.boxShadow = "0 0 25px rgba(103,232,249,0.32)";
            }}
          >
            View My Work
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown color={ACCENT_LIGHT} size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}