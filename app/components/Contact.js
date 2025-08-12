// Contact.js

"use client";

import React, { useState } from 'react';

const Contact = () => {
    const [status, setStatus] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const data = new FormData(form);

        try {
            // Replace with your Formspree endpoint ID
            const response = await fetch("https://formspree.io/f/xyzplezr", {
                method: "POST",
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setStatus("Thanks for your message!");
                form.reset();
            } else {
                const responseData = await response.json();
                if (Object.hasOwn(responseData, 'errors')) {
                    setStatus(responseData["errors"].map(error => error["message"]).join(", "));
                } else {
                    setStatus("Oops! There was a problem submitting your form.");
                }
            }
        } catch (error) {
            setStatus("Oops! There was a problem submitting your form.");
        }
    };

    return (
        <section id="contact" className="py-20 bg-slate-900 text-white">
            <div className="container mx-auto px-6 max-w-2xl text-center">
                <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
                <p className="text-slate-300 mb-8">
                    Have a project in mind or just want to say hello? Feel free to send me a message.
                </p>
                <form onSubmit={handleSubmit} className="w-full">
                    <div className="flex flex-col gap-4">
                        <input type="text" name="name" placeholder="Your Name" required className="p-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500" />
                        <input type="email" name="email" placeholder="Your Email" required className="p-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500" />
                        <textarea name="message" placeholder="Your Message" rows="5" required className="p-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"></textarea>
                        <button type="submit" className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-lg transition-colors w-full">
                            Send Message
                        </button>
                    </div>
                </form>
                {status && <p className="mt-4 text-center">{status}</p>}
            </div>
        </section>
    );
};

export default Contact;