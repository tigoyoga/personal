"use client";
import React from "react";
import { TextHoverEffect } from "../ui/text-hover-effect";
import { FadeInItem, FadeInStagger } from "../ui/fade-in";

export function Experience() {
    const experiences = [
        {
            title: "Frontend Developer",
            company: "Involuntir",
            period: "Sep 2024 – Jan 2025",
            description:
                "Built bulk messaging UI for 1000+ contacts with dynamic variables and real-time admin dashboard using React & Tailwind CSS. Implemented TanStack Query for caching and optimistic updates.",
        },
        {
            title: "Cloud Computing Cohort",
            company: "Bangkit Academy 2024",
            period: "Feb – Jul 2024",
            description:
                "Top 10% Graduate (Score 93.88). Built Sales Forecasting Dashboard with 50+ hours of hands-on GCP experience (Cloud Run, Cloud Functions, Kubernetes). Received Best Team Award for Company Track Capstone.",
        },
        {
            title: "Frontend Developer",
            company: "PT Gawegawe Solusi Teknologi",
            period: "Oct 2023 – Apr 2024",
            description:
                "Developed 5+ client projects including landing pages & dashboards using Next.js & Tailwind CSS. Implemented pixel-perfect designs from Figma and collaborated via Git workflow.",
        },
        {
            title: "Frontend Developer",
            company: "Starter Academy",
            period: "Sep 2023 – Apr 2024",
            description:
                "Built an online learning platform with Next.js 13, serving 30+ paying customers. Integrated Midtrans Payment Gateway and DigitalOcean Spaces for file storage.",
        },
    ];

    return (
        <section id="experience" className="py-20 bg-black text-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="h-[4rem] md:h-[10rem] flex items-center justify-center mb-12">
                    <TextHoverEffect text="EXPERIENCE" />
                </div>
                <FadeInStagger className="relative border-l border-neutral-800 ml-4 md:ml-8 space-y-12">
                    {experiences.map((exp, index) => (
                        <FadeInItem
                            key={index}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Dot */}
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-neutral-400 border border-black" />

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                <h3 className="text-xl font-bold text-neutral-200">
                                    {exp.title}
                                </h3>
                                <span className="text-sm text-neutral-500 font-mono">
                                    {exp.period}
                                </span>
                            </div>
                            <div className="text-lg text-neutral-400 mb-2">{exp.company}</div>
                            <p className="text-neutral-500 leading-relaxed">
                                {exp.description}
                            </p>
                        </FadeInItem>
                    ))}
                </FadeInStagger>
            </div>
        </section>
    );
}
