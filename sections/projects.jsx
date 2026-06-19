'use client';

import { motion } from "framer-motion";
import SectionTitle from "@/components/section-title";
import { ExternalLinkIcon } from "lucide-react";

const projects = [
    {
        title: "eTech Expertz",
        description:
            "A custom website for an e-commerce solutions provider offering marketplace management, automation, and business growth services. Built to present services clearly and attract potential clients.",
        link: "https://etechexpertz.com/",
        image: "/assets/project-1.png",
    },
    {
        title: "Keith Isham Landscaping",
        description:
            "A custom website for a landscaping company showcasing residential and commercial outdoor services. Designed to highlight expertise, services, and customer trust.",
        link: "https://keithishamlandscapingllc.com/",
        image: "/assets/project-2.png",
    },
    {
        title: "QuickPicConvert",
        description:
            "A browser-based image conversion and optimization tool supporting JPG, PNG, WebP, and GIF formats. Built with React, it delivers fast, secure, and responsive image processing directly in the browser.",
        link: "https://quickpicconvert.com/",
        image: "/assets/project-3.png",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="mt-32 relative">
            <SectionTitle
                title="Featured Projects"
                description="A selection of projects showcasing my expertise in web development, user experience, and modern software engineering."
            />

            <motion.div
                className="relative space-y-20 md:space-y-28 mt-20"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="hidden md:flex flex-col items-center absolute left-1/2 -translate-x-1/2">
                    <p className="flex items-center justify-center font-medium my-10 aspect-square bg-black/15 p-2 rounded-full">
                        01
                    </p>

                    <div className="h-72 w-0.5 bg-gradient-to-b from-transparent via-white to-transparent" />

                    <p className="flex items-center justify-center font-medium my-10 aspect-square bg-black/15 p-2 rounded-full">
                        02
                    </p>

                    <div className="h-72 w-0.5 bg-gradient-to-b from-transparent via-white to-transparent" />

                    <p className="flex items-center justify-center font-medium my-10 aspect-square bg-black/15 p-2 rounded-full">
                        03
                    </p>
                </div>

                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        className={`flex items-center justify-center gap-8 md:gap-20 ${
                            index % 2 !== 0
                                ? "flex-col md:flex-row-reverse"
                                : "flex-col md:flex-row"
                        }`}
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.15,
                            type: "spring",
                            stiffness: 320,
                            damping: 70,
                            mass: 1,
                        }}
                    >
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full max-w-md rounded-2xl border border-white/10 shadow-2xl"
                        />

                        <div className="flex-1 flex flex-col gap-6 md:px-6 max-w-md">
                            <h3 className="text-2xl font-semibold text-white">
                                {project.title}
                            </h3>

                            <p className="text-gray-100 text-sm leading-7">
                                {project.description}
                            </p>

                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 w-fit hover:text-gray-300 transition"
                            >
                                Visit Site
                                <ExternalLinkIcon className="size-4" />
                            </a>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}