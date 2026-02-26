"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Ripple } from "../ui/ripple";
import { FadeIn } from "../ui/fade-in";

export function Contact() {
    return (
        <section id="contact" className="py-20 relative overflow-hidden bg-black mb-20 md:mb-36 mt-16">
            <div className="absolute inset-0 w-full h-full z-0 opacity-50 [mask-image:radial-gradient(50%_50%_at_center,white,transparent)]">
                <Ripple />
            </div>
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10 py-8">
                <FadeIn>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Let's work together
                    </h2>
                </FadeIn>
                <FadeIn delay={0.2}>
                    <p className="text-neutral-400 text-lg mb-8 max-w-2xl mx-auto">
                        I'm always looking for new challenges and opportunities. Whether you
                        have a question or just want to say hi, I'll try my best to get back
                        to you!
                    </p>
                </FadeIn>
                <FadeIn delay={0.4}>
                    <a
                        href="mailto:tigo.yoga@gmail.com"
                        className="inline-block px-8 py-3 rounded-md bg-white text-black font-semibold hover:bg-neutral-200 transition-colors"
                    >
                        Say Hello
                    </a>
                </FadeIn>
            </div>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="py-8 bg-black border-t border-neutral-900 relative z-10">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-neutral-500 text-sm">
                    © {new Date().getFullYear()} Portfolio. All rights reserved.
                </div>

                <div className="flex gap-6">
                    <Link
                        href="https://github.com/tigoyoga"
                        target="_blank"
                        className="text-neutral-500 hover:text-white transition-colors"
                    >
                        <Github className="w-5 h-5" />
                    </Link>
                    {/* <Link
                        href="#"
                        className="text-neutral-500 hover:text-white transition-colors"
                    >
                        <Twitter className="w-5 h-5" />
                    </Link> */}
                    <Link
                        href="https://linkedin.com/in/tigoyoga"
                        target="_blank"
                        className="text-neutral-500 hover:text-white transition-colors"
                    >
                        <Linkedin className="w-5 h-5" />
                    </Link>
                    <Link
                        href="mailto:tigo.yoga@gmail.com"
                        className="text-neutral-500 hover:text-white transition-colors"
                    >
                        <Mail className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
