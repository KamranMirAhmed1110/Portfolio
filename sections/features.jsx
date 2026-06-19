'use client';

import SectionTitle from "@/components/section-title";
import { motion } from "framer-motion";
import { useRef } from "react";

import {
    FaHtml5,
    FaCss3Alt,
    FaReact,
    FaNodeJs,
    FaAngular
} from "react-icons/fa";

import {
    SiNextdotjs,
    SiDotnet,
} from "react-icons/si";

export default function Skills() {
    const refs = useRef([]);

    const skillsData = [
        {
            icon: FaHtml5,
            title: "HTML5",
            description: "Semantic and accessible web markup.",
        },
        {
            icon: FaAngular,
            title: "Angular-js",
            description: "Developing scalable enterprise web applications.",
        },
        {
            icon: FaReact,
            title: "React-js",
            description: "Building dynamic and interactive user interfaces.",
        },
        {
            icon: SiNextdotjs,
            title: "Next.js",
            description: "Server-side rendering and modern React applications.",
        },
        {
            icon: FaNodeJs,
            title: "Node.js",
            description: "Developing scalable backend services and APIs.",
        },
        {
            icon: SiDotnet,
            title: ".NET",
            description: "Building enterprise-grade web applications and services.",
        },
    ];

    return (
        <section className="mt-32" id="skills">
            <SectionTitle
                title="Technical Skills"
                description="Technologies and tools I use to build modern, scalable, and high-performance applications."
            />

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-10 px-6 max-w-5xl mx-auto">
                {skillsData.map((skill, index) => (
                    <motion.div
                        key={index}
                        ref={(el) => (refs.current[index] = el)}
                        className="glass rounded-xl p-6 flex flex-col items-center text-center gap-4 hover:-translate-y-1"
                        initial={{ y: 100, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.1,
                            type: "spring",
                            stiffness: 320,
                            damping: 70,
                            mass: 1,
                        }}
                        onAnimationComplete={() => {
                            const card = refs.current[index];
                            if (card) {
                                card.classList.add("transition", "duration-300");
                            }
                        }}
                    >
                        <skill.icon className="text-5xl" />

                        <h3 className="text-lg font-semibold text-white">
                            {skill.title}
                        </h3>

                        <p className="text-sm text-gray-300">
                            {skill.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}