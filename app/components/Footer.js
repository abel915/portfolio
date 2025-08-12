"use client"

import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-800 text-white py-8">
            <div className="container mx-auto px-6 text-center">
                <div className="flex justify-center gap-6 mb-4">
                    <a href="#" className="text-slate-400 hover:text-sky-400"><Github size={24} /></a>
                    <a href="#" className="text-slate-400 hover:text-sky-400"><Linkedin size={24} /></a>
                    <a href="#" className="text-slate-400 hover:text-sky-400"><Twitter size={24} /></a>
                </div>
                <p className="text-slate-400">&copy; {new Date().getFullYear()} Showcase. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;