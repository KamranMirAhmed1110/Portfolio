'use client';

import SectionTitle from "@/components/section-title";
import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="mt-32 px-6">
            <SectionTitle
                title="Contact Me"
                description="Have a project in mind or want to discuss an opportunity? Feel free to reach out."
            />

            <motion.div
                className="glass max-w-3xl mx-auto mt-10 rounded-2xl p-8"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                }}
            >

                <div className="grid md:grid-cols-2 gap-6 mb-8 max-w-2xl mx-auto">
    <div className="glass rounded-xl p-5 text-center">
        <h3 className="font-semibold mb-2">Email</h3>
        <p className="text-gray-300 break-all">
            kakakhailkamran321@gmail.com
        </p>
    </div>

    <div className="glass rounded-xl p-5 text-center">
        <h3 className="font-semibold mb-2">Location</h3>
        <p className="text-gray-300">
            Karachi, Pakistan
        </p>
    </div>
</div>
                <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block mb-2 text-sm text-gray-300">
                                Full Name
                            </label>
                            <input
                                type="text"
                                placeholder="Kamran Ahmed"
                                className="w-full glass rounded-lg px-4 py-3 outline-none border border-white/10 focus:border-white/30"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm text-gray-300">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="kamran@example.com"
                                className="w-full glass rounded-lg px-4 py-3 outline-none border border-white/10 focus:border-white/30"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 text-sm text-gray-300">
                            Subject
                        </label>
                        <input
                            type="text"
                            placeholder="Project Inquiry"
                            className="w-full glass rounded-lg px-4 py-3 outline-none border border-white/10 focus:border-white/30"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm text-gray-300">
                            Message
                        </label>
                        <textarea
                            rows={6}
                            placeholder="Tell me about your project..."
                            className="w-full glass rounded-lg px-4 py-3 outline-none border border-white/10 focus:border-white/30 resize-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn glass px-8 py-3 w-full md:w-auto"
                    >
                        Send Message
                    </button>
                </form>
            </motion.div>
        </section>
    );
}