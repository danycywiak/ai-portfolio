"use client";

import { SectionWrapper } from "./section-wrapper";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";

const ACCENT_LIGHT = "#67e8f9";
const ACCENT = "#22d3ee";

export function ContactSection() {
  return (
    <SectionWrapper id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ color: ACCENT }}
          className="font-mono text-sm mb-4"
        >
          04. What&apos;s Next?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white mb-6"
        >
          Get In Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-lg leading-relaxed mb-12"
        >
          I&apos;m currently open to new opportunities and collaborations.
          Whether you have a project in mind, want to discuss AI/ML solutions,
          or just want to say hi, my inbox is always open.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="mailto:your.email@example.com"
            style={{
              backgroundColor: ACCENT_LIGHT,
              boxShadow: "0 0 25px rgba(103,232,249,0.28)",
            }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-black font-medium rounded-md hover:bg-[#22d3ee] transition-all group"
          >
            <Mail size={20} />
            Say Hello
            <ArrowUpRight
              size={18}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </a>

          <a
            href="https://calendly.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            style={{ borderColor: ACCENT, color: ACCENT }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border font-medium rounded-md hover:bg-[#67e8f9]/10 transition-all"
          >
            Schedule a Call
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}