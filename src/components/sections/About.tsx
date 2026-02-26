"use client";
import React from "react";
import { TextHoverEffect } from "../ui/text-hover-effect";
import { FadeIn } from "../ui/fade-in";



export function About() {
    return (
        <section id="about" className="py-10 md:py-20 bg-black text-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
                    <div className="h-[10rem] md:h-[10rem] flex items-center justify-center">
                        <TextHoverEffect text="ABOUT" />
                    </div>
                    <FadeIn delay={0.2}>
                        <p className="text-neutral-400 text-lg leading-relaxed mb-6">
                            Frontend Developer with over 2 years of experience building scalable web applications using Next.js, React, TypeScript, and Tailwind CSS.
                            I have developed 20+ production-ready projects, specializing in building modern web architectures, robust security implementations, and high-performance enterprise solutions.
                            My focus lies in writing clean maintainable code, optimizing performance, and crafting exceptional user experiences, with additional expertise in cloud deployment using GCP.
                        </p>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
