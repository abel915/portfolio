"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
const skills = [
    "JavaScript (ES6+)", "React", "Node.js", "Python", "HTML5 & CSS3",
    "Tailwind CSS", "Figma", "Git & GitHub", "REST APIs", "SQL & NoSQL"
];

const About = () => {
    return (
        <section id="about" className="py-20 bg-slate-800 text-white">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-4">About Me</h2>
                        <p className="text-slate-300 mb-4">
                            Hello! Im a passionate and creative developer with a knack for building elegant and effective solutions. With a background in both design and development, I bridge the gap between aesthetics and functionality.
                        </p>
                        <p className="text-slate-300 mb-6">
                            My journey in tech began with a curiosity for how things work, which quickly evolved into a love for coding. Im driven by the challenge of solving complex problems and the joy of creating intuitive, user-friendly experiences. When Im not coding, you can find me exploring new technologies, contributing to open-source projects, or hiking in the mountains.
                        </p>
                        <a href="/resume.pdf" download className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-lg transition-colors inline-flex items-center gap-2">
                            Download Resume <Download size={20} />
                        </a>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">My Skills</h3>
                        <div className="flex flex-wrap gap-3">
                            {skills.map(skill => (
                                <motion.div
                                    key={skill}
                                    whileHover={{ scale: 1.1, rotate: 3 }}
                                    className="bg-slate-700 text-white px-4 py-2 rounded-lg"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;