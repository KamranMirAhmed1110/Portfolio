'use client';

import SectionTitle from "@/components/section-title";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Experience() {
    const experiences = [
        {
            company: "Aga Khan University Hospital",
            role: "Programmer Analyst",
            duration: "Nov 2025 - Present",
            location: "Karachi, Pakistan",
            logo: "/assets/AKU_logo.gif",
            tech: [
                "AngularJS",
                ".NET / .NET Core",
                "SharePoint",
                "REST APIs",
            ]
        },
        {
            company: "iLink Professionals",
            role: "Full Stack Developer",
            duration: "Mar 2025 - Oct 2025",
            location: "Karachi, Pakistan",
            logo: "/assets/iLinkLogo.png",
            tech: [
                "React",
                "Tailwind CSS",
                "C#",
                "REST APIs",
                "POS Systems"
            ]
        },
        {
            company: "uExel",
            role: "Junior Backend Developer",
            duration: "Jul 2024 - Feb 2025",
            location: "Islamabad, Pakistan",
            logo: "/assets/mainlogo.webp",
            tech: [
                "NestJS",
                "REST APIs",
                "Authentication",
                "Tourism Platform",
                "Backend Services"
            ]
        }
    ];

    return (
        <section id="experience" className="mt-32 px-6">
            <SectionTitle
                title="Experience"
                description=""
            />

            <div className="max-w-6xl mx-auto mt-12 space-y-8">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={index}
                        className="glass rounded-3xl overflow-hidden hover:-translate-y-1 transition duration-300"
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.15,
                            duration: 0.5
                        }}
                    >
                        <div className="flex items-center gap-2 px-5 py-4 border-b border-white/10 bg-white/5">
                            <div className="w-3.5 h-3.5 rounded-full bg-red-500"></div>
                            <div className="w-3.5 h-3.5 rounded-full bg-yellow-500"></div>
                            <div className="w-3.5 h-3.5 rounded-full bg-green-500"></div>

                            <span className="text-sm text-gray-400 ml-4">
                                {exp.company}
                            </span>
                        </div>

                        <div className="p-8">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="bg-white rounded-2xl p-3 w-24 h-24 flex items-center justify-center shrink-0">
                                    <Image
                                        src={exp.logo}
                                        alt={exp.company}
                                        width={70}
                                        height={70}
                                        className="object-contain max-w-full max-h-full"
                                    />
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-2xl md:text-3xl font-bold text-white">
                                        {exp.role}
                                    </h3>

                                    <p className="text-lg text-gray-300 mt-2">
                                        {exp.company}
                                    </p>

                                    <p className="text-sm text-gray-400 mt-1">
                                        {exp.location}
                                    </p>

                                    <p className="text-sm text-gray-400 mt-1">
                                        {exp.duration}
                                    </p>

                                    <div className="mt-6">
                                        <h4 className="text-lg uppercase tracking-[0.2em] text-White mb-4">
                                            Tech-Stack
                                        </h4>

                                        <div className="flex flex-wrap gap-3">
                                            {exp.tech.map((item, idx) => (
                                                <span
                                                    key={idx}
                                                    className="glass px-4 py-2 rounded-full text-sm text-white"
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}