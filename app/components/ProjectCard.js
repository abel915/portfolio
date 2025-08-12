"use client"

import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, onCardClick }) => {
    return (
        <motion.div
            layoutId={`card-container-${project.id}`}
            onClick={() => onCardClick(project)}
            className="bg-slate-800 rounded-lg overflow-hidden cursor-pointer group"
        >
            <div className="overflow-hidden">
                <motion.img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/ef4444/ffffff?text=Image+Error'; }}
                />
            </div>
            <div className="p-6">
                <motion.h3 className="text-xl font-bold text-white mb-2">{project.title}</motion.h3>
                <motion.p className="text-slate-400 text-sm">{project.description.substring(0, 100)}...</motion.p>
            </div>
        </motion.div>
    );
};

export default ProjectCard;