"use client"
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Github, X } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
    const [currentImage, setCurrentImage] = useState(0);

    if (!project) return null;

    const nextImage = (e) => {
        e.stopPropagation();
        setCurrentImage((prev) => (prev + 1) % project.gallery.length);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        setCurrentImage((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <motion.div
                layoutId={`card-container-${project.id}`}
                className="bg-slate-800 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={currentImage}
                            src={project.gallery[currentImage]}
                            alt={`${project.title} gallery image ${currentImage + 1}`}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                            className="w-full h-64 md:h-96 object-cover rounded-t-lg"
                            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/ef4444/ffffff?text=Image+Error'; }}
                        />
                    </AnimatePresence>
                    {project.gallery.length > 1 && (
                        <>
                            <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full">‹</button>
                            <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full">›</button>
                        </>
                    )}
                    <button onClick={onClose} className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75">
                        <X size={24} />
                    </button>
                </div>
                <div className="p-8">
                    <motion.h2 className="text-3xl font-bold text-white mb-4">{project.title}</motion.h2>
                    <motion.p className="text-slate-300 mb-6">{project.description}</motion.p>

                    <h4 className="text-xl font-semibold text-white mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map(tech => (
                            <span key={tech} className="bg-slate-700 text-sky-300 text-sm font-medium px-3 py-1 rounded-full">{tech}</span>
                        ))}
                    </div>

                    <div className="flex gap-4">
                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2">
                            Live Project <ArrowRight size={18} />
                        </a>
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2">
                            Source Code <Github size={18} />
                        </a>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ProjectModal;