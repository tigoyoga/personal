"use client";
import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ProjectDetails {
    title: string;
    description: string;
    fullDescription: string;
    tags: string[];
    link?: string;
    github?: string;
    image?: string; // Placeholder for image URL
}

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: ProjectDetails | null;
}

export function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);
    const [showToast, setShowToast] = useState(false);

    // Close on click outside
    const handleBackdropClick = (e: React.MouseEvent) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            onClose();
        }
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && project && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                        onClick={handleBackdropClick}
                    >
                        <motion.div
                            ref={modalRef}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.3, type: "spring", bounce: 0.3 }}
                            className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-neutral-800 text-white transition-colors z-10"
                            >
                                <X className="w-5 h-5" />
                            </button>


                            <div className="p-6 md:p-8">
                                <h2 className="text-3xl font-bold text-white mb-2">
                                    {project.title}
                                </h2>
                                <p className="text-neutral-400 text-lg mb-6">
                                    {project.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 rounded-full bg-neutral-800 text-neutral-300 text-sm font-medium border border-neutral-700"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="prose prose-invert max-w-none mb-8">
                                    <p className="text-neutral-300 leading-relaxed whitespace-pre-line">
                                        {project.fullDescription}
                                    </p>
                                </div>

                                <div className="flex gap-4 pt-4 border-t border-neutral-800">
                                    {project.link && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-6 py-2 rounded-lg bg-white text-black font-semibold hover:bg-neutral-200 transition-colors"
                                        >
                                            Visit Live
                                        </a>
                                    )}
                                    {project.github && project.github !== "private" && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-6 py-2 rounded-lg bg-neutral-800 text-white font-semibold hover:bg-neutral-700 transition-colors border border-neutral-700"
                                        >
                                            View Code
                                        </a>
                                    )}
                                    {project.github === "private" && (
                                        <button
                                            onClick={() => {
                                                setShowToast(true);
                                                setTimeout(() => setShowToast(false), 3000);
                                            }}
                                            className="px-6 py-2 rounded-lg bg-neutral-800 text-white font-semibold hover:bg-neutral-700 transition-colors border border-neutral-700 relative"
                                        >
                                            View Code
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Global Toast within the modal hierarchy or outside, placing outside ensures it shows on top */}
            <AnimatePresence>
                {showToast && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] px-6 py-3 bg-neutral-800 text-white rounded-lg shadow-xl border border-neutral-700 flex items-center gap-2"
                    >
                        <span>This project repository is private.</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
