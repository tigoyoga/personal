"use client";
import React from "react";
import { TextHoverEffect } from "../ui/text-hover-effect";
import { FadeInItem, FadeInStagger } from "../ui/fade-in";
import { cn } from "@/lib/utils";

const stack = [
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "Tailwind CSS", category: "Design" },
    { name: "Vue JS", category: "Frontend" },
    { name: "Zustand", category: "State Management" },
    { name: "TanStack Query", category: "Data Fetching" },
    { name: "Node.js", category: "Backend" },
    { name: "Go", category: "Backend" },
    { name: "Laravel", category: "Backend" },
    { name: "GCP", category: "Cloud" },
    { name: "Docker", category: "DevOps" },
];

export function Stack() {
    return (
        <section id="stack" className="py-20 bg-black text-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="h-[5rem] md:h-[10rem] flex items-center justify-center mb-12">
                    <TextHoverEffect text="STACK" />
                </div>
                <FadeInStagger className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {stack.map((item, index) => (
                        <FadeInItem
                            key={index}
                            className={cn(
                                "group relative border border-neutral-800 bg-neutral-900/50 p-6 rounded-xl overflow-hidden hover:border-neutral-600 transition-colors"
                            )}
                        >
                            <div className="relative z-10">
                                <h3 className="font-bold text-lg text-neutral-200 group-hover:text-white transition-colors">
                                    {item.name}
                                </h3>
                                <p className="text-xs text-neutral-500 mt-1 uppercase tracking-wider">
                                    {item.category}
                                </p>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-transparent opacity-0 group-hover:opacity-20 transition-opacity" />
                        </FadeInItem>
                    ))}
                </FadeInStagger>
            </div>
        </section>
    );
}
