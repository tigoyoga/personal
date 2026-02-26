"use client";
import React from "react";
import { TextHoverEffect } from "../ui/text-hover-effect";
import { FadeInItem, FadeInStagger } from "../ui/fade-in";

export function Education() {
    const education = [
        {
            school: "Institut Teknologi Sepuluh Nopember (ITS)",
            degree: "Bachelor of Informatics",
            period: "2021 – 2025",
            description: "GPA: 3.66 / 4.00",
        },
        {
            school: "SMA Negeri 3 Malang",
            degree: "Natural Science",
            period: "2018 – 2021",
            description: "",
        },
    ];

    return (
        <section id="education" className="py-20 bg-black text-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="h-[4rem] md:h-[10rem] flex items-center justify-center mb-12">
                    <TextHoverEffect text="EDUCATION" />
                </div>
                <FadeInStagger className="max-w-3xl mx-auto relative border-l border-neutral-800 ml-4 md:ml-8 space-y-12">
                    {education.map((edu, index) => (
                        <FadeInItem
                            key={index}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Dot */}
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-neutral-400 border border-black" />

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                <h3 className="text-xl font-bold text-neutral-200">
                                    {edu.school}
                                </h3>
                                <span className="text-sm text-neutral-500 font-mono">
                                    {edu.period}
                                </span>
                            </div>
                            <div className="text-lg text-neutral-400 mb-2">{edu.degree}</div>
                            {edu.description && (
                                <p className="text-neutral-500 font-mono text-sm">
                                    {edu.description}
                                </p>
                            )}
                        </FadeInItem>
                    ))}
                </FadeInStagger>
            </div>
        </section>
    );
}
