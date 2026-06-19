'use client';

import {
    FacebookIcon,
    LinkedinIcon,
    InstagramIcon,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
    return (
        <motion.footer
            className="flex flex-col items-center px-4 md:px-16 lg:px-24 justify-center w-full pt-16 mt-40 glass border-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            
            <div className="flex flex-col items-center">
                <span className="text-3xl font-bold tracking-wide text-white">
                    Kamran Ahmed
                </span>

                <span className="text-xs text-white tracking-[0.3em] mt-1">
                    PORTFOLIO
                </span>
            </div>

            <div className="flex items-center gap-6 py-8">
                <a
                    href="#"
                    className="hover:-translate-y-1 text-gray-200 transition-all duration-300"
                >
                    <FacebookIcon />
                </a>

                <a
                    href="https://www.linkedin.com/in/kamran-ahmed-190691227/" target="_blank"
                    className="hover:-translate-y-1 text-gray-200 transition-all duration-300"
                >
                    <LinkedinIcon />
                </a>

                <a
                    href="#"
                    className="hover:-translate-y-1 text-gray-200 transition-all duration-300"
                >
                    <InstagramIcon />
                </a>
            </div>

            <hr className="w-full border-white/20 mt-4" />

            <div className="flex flex-col md:flex-row items-center justify-center w-full gap-4 py-6">
                <p className="text-gray-300 text-center">
                    • Software Engineer 
                </p>

                <p className="text-gray-400 text-center">
                    © 2026 Kamran Ahmed. All Rights Reserved.
                </p>
            </div>
        </motion.footer>
    );
}