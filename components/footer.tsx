"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const ACCENT_LIGHT = "#67e8f9";
const ACCENT = "#22d3ee";

const socialLinks = [
  { icon: Github, href: "https://github.com/danycywiak", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/yourusername", label: "Twitter" },
  { icon: Mail, href: "mailto:your.email@example.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-6">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 transition-colors"
                whileHover={{ scale: 1.1, y: -2, color: ACCENT_LIGHT }}
                whileTap={{ scale: 0.9 }}
                aria-label={social.label}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-400 text-sm font-mono">
              Designed & Built by{" "}
              <span style={{ color: ACCENT }}>Daniela Cywiak</span>
            </p>
            <p className="text-gray-600 text-xs mt-2">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}