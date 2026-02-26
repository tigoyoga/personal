"use client";
import { useState } from "react";
import { TextHoverEffect } from "../ui/text-hover-effect";

// import { BentoGrid, BentoGridItem } from "../ui/bento-grid";
import { FileCode2, Github, Globe, LayoutTemplate } from "lucide-react";
import { ProjectModal } from "../ui/ProjectModal";
import { CardSpotlight } from "../ui/card-spotlight";
import { FadeInStagger, FadeInItem } from "../ui/fade-in";

export function Projects() {
    const [selectedProject, setSelectedProject] = useState<typeof items[0] | null>(
        null
    );

    return (
        <section id="projects" className="py-20 bg-black">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="h-[4.5rem] md:h-[10rem] flex items-center justify-center mb-12">
                    <TextHoverEffect text="PROJECTS" />
                </div>
                <FadeInStagger className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto relative z-10">
                    {items.map((item, i) => (
                        <FadeInItem key={i} className="h-full">
                            <CardSpotlight
                                className="cursor-pointer flex flex-col justify-between h-full min-h-[300px]"
                                onClick={() => setSelectedProject(item)}
                            >
                                <div className="relative z-20">
                                    <div className="mb-4 text-neutral-200">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-neutral-400 text-sm leading-relaxed mb-4">
                                        {item.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {item.tags.slice(0, 3).map((tag, idx) => (
                                            <span key={idx} className="text-xs text-neutral-500 bg-neutral-900 border border-neutral-800 px-2 py-1 rounded">
                                                {tag}
                                            </span>
                                        ))}
                                        {item.tags.length > 3 && (
                                            <span className="text-xs text-neutral-500 px-2 py-1">
                                                +{item.tags.length - 3}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </CardSpotlight>
                        </FadeInItem>
                    ))}
                </FadeInStagger>
            </div>

            <ProjectModal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                project={selectedProject}
            />
        </section>
    );
}

const Skeleton = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 animate-pulse"></div>
);

const items = [
    {
        title: "Chernival 2026",
        description:
            "Festival event management platform with registration workflows, auth, and role-based admin control.",
        fullDescription:
            "Designed and developed a comprehensive event management platform for Chernival 2025 using Next.js, React, and Zustand. The system handles user registration, email verification, and role-based access control for admins. It features a responsive UI built with Tailwind CSS and utilizes Server-Side Rendering (SSR) and Static Generation for optimal performance.",
        tags: ["Next.js", "React", "TypeScript", "Zustand", "Tailwind CSS"],
        header: <Skeleton />,
        icon: <LayoutTemplate className="h-4 w-4 text-neutral-500" />,
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
        github: "private",
        link: "https://chernival.id",
    },
    {
        title: "SyncWaves",
        description:
            "Event management CRUD system with NextAuth.js, Google Calendar, and Mapbox integration.",
        fullDescription:
            "A full-stack event management system allowing users to create, update, and delete events. Integrated NextAuth.js for secure authentication, Google Calendar API for scheduling, and Mapbox for location services. Changes are reflected in real-time with responsive UI design.",
        tags: ["Next.js", "NextAuth.js", "Mapbox", "Google Calendar API"],
        header: <Skeleton />,
        icon: <Globe className="h-4 w-4 text-neutral-500" />,
        image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1925&auto=format&fit=crop",
        github: "private",
    },
    {
        title: "Sortify: Rapid Desktop Media Organizer",
        description:
            "A desktop utility application for rapid image sorting and file management using keyboard shortcuts.",
        fullDescription:
            "A high-performance desktop application built to streamline the process of organizing large collections of images. It allows users to quickly assign, move, and copy images into multiple target directories using single-key shortcuts. The app features a fluid UI with smooth animations, custom file system handling via IPC (Inter-Process Communication), and both focused and gallery viewing modes for maximum efficiency.",
        tags: ["Electron", "React", "TypeScript", "Tailwind CSS"],
        header: <Skeleton />,
        icon: <FileCode2 className="h-4 w-4 text-neutral-500" />,
        image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=2088&auto=format&fit=crop",
        github: "https://github.com/tigoyoga/sortify",
    },
    {
        title: "Online Learning Platform",
        description:
            "Educational platform with course management, file uploads, and payment gateway integration.",
        fullDescription:
            "A robust online learning platform supporting course creation, multimedia file uploads via DigitalOcean Spaces, and secure payments using Midtrans. The platform currently serves 30+ paying customers with a seamless and responsive user experience.",
        tags: ["Next.js", "Midtrans", "DigitalOcean Spaces", "Payment Gateway"],
        header: <Skeleton />,
        icon: <Github className="h-4 w-4 text-neutral-500" />,
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1974&auto=format&fit=crop",
        github: "private",
    },
];
