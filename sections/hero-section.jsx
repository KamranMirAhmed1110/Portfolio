import { motion } from "framer-motion";
import Image from "next/image";
import { DownloadIcon } from "lucide-react";

export default function HeroSection() {

    return (
        <>
            <motion.div className="fixed inset-0 overflow-hidden -z-20 pointer-events-none"
                initial={{ opacity: 0.4 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="absolute rounded-full top-80 left-2/5 -translate-x-1/2 size-130 bg-[#D10A8A] blur-[100px]" />
                <div className="absolute rounded-full top-80 right-0 -translate-x-1/2 size-130 bg-[#2E08CF] blur-[100px]" />
                <div className="absolute rounded-full top-0 left-1/2 -translate-x-1/2 size-130 bg-[#F26A06] blur-[100px]" />
            </motion.div>
            <motion.section className="flex flex-col items-center">
                
                <motion.div className="flex items-center gap-3 mt-12"
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    <p>Code That Solves Problems</p>
                    <button className="btn glass py-1 px-3 text-xs">
                        Design. Develop. Deliver.
                    </button>
                </motion.div>
                
                <motion.div
                    className="mt-8 flex flex-col md:flex-row items-center gap-6"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                        <Image
                            src="/assets/Media.jfif"
                            alt="Kamran Ahmed"
                            width={200}
                            height={200}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="text-center md:text-left">
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Kamran Ahmed
                        </h2>
                        <p className="text-lg text-gray-300 mt-2">
                            Software Engineer
                        </p>
                    </div>
                </motion.div>
                <motion.h1 className="text-center text-3xl md:text-6xl mt-4 font-semibold tracking-tight max-w-3xl"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                >
                   Crafting Software That Makes an Impact.
                </motion.h1>
       
                <motion.div
                    className="mt-8"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                <a
                    href="/Resume.pdf"
                    download
                    className="btn glass px-8 py-3 inline-flex items-center gap-2"
                >
                    <DownloadIcon className="size-4" />
                    Download CV
                </a>
                </motion.div>
            </motion.section>
        </>
    );
}