"use client"

import React from 'react';

const Header = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className="bg-slate-900 bg-opacity-80 backdrop-blur-sm text-white p-4 fixed top-0 left-0 right-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-2xl font-bold">Showcase</h1>
                <nav className="hidden md:flex space-x-6">
                    <button onClick={() => scrollToSection('projects')} className="hover:text-sky-400 transition-colors">Projects</button>
                    <button onClick={() => scrollToSection('about')} className="hover:text-sky-400 transition-colors">About</button>
                    <button onClick={() => scrollToSection('contact')} className="hover:text-sky-400 transition-colors">Contact</button>
                </nav>
            </div>
        </header>
    );
};

export default Header;