import SectionTitle from "@/components/section-title";
import { motion } from "framer-motion";

export default function AboutMe() {
    return (
        <section className="mt-32 px-6" id="about">
            <SectionTitle
                title="About Me"
                description="Get to know more about my journey as a Software Engineer."
            />

            <motion.div
                className="glass rounded-3xl p-8 md:p-12 mt-10 max-w-6xl mx-auto"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="grid md:grid-cols-2 gap-10 items-center">
                    <div>
                        <h3 className="text-3xl font-semibold mb-4">
                            Software Engineer
                        </h3>

                        <p className="text-gray-300 leading-8">
                            I am a Software Engineer with experience in React, Next.js, .NET, and SQL Server. My focus is on building modern, scalable applications that deliver practical value and a great user experience. I enjoy working across both front-end and back-end development to transform ideas into effective digital solutions.
                        </p>

                        <p className="text-gray-300 leading-8 mt-4">
                            From responsive front-end interfaces to 
                            backend systems, I enjoy transforming ideas into
                            high-quality digital products.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass rounded-2xl p-6 text-center">
                            <h4 className="text-4xl font-bold">3+</h4>
                            <p className="text-gray-300 mt-2">
                                Years Experience
                            </p>
                        </div>

                        <div className="glass rounded-2xl p-6 text-center">
                            <h4 className="text-4xl font-bold">20+</h4>
                            <p className="text-gray-300 mt-2">
                                Projects
                            </p>
                        </div>

                        <div className="glass rounded-2xl p-6 text-center">
                            <h4 className="text-4xl font-bold">10+</h4>
                            <p className="text-gray-300 mt-2">
                                Technologies
                            </p>
                        </div>

                        <div className="glass rounded-2xl p-6 text-center">
                            <h4 className="text-4xl font-bold">100%</h4>
                            <p className="text-gray-300 mt-2">
                                Dedication
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}