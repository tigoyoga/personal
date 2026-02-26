"use client";

import { motion } from "framer-motion";
import { Ripple } from "../ui/ripple";
import { BackgroundRippleEffect } from "../ui/ripple-effect";
import { GridBackground } from "../ui/grid-background";
import { FadeIn } from "../ui/fade-in";
import { cn } from "@/lib/utils";

export function Hero() {
    const words = "Tigo Yoga".split(" ");

    return (
        <GridBackground className="h-screen w-full overflow-hidden rounded-md relative flex items-center justify-center">
            {/* <div className="absolute inset-0 z-0 flex items-center justify-center"> */}
            <div className="absolute z-10 flex flex-col items-center justify-center w-full h-full pointer-events-none">
                <div className="relative flex items-center justify-center">
                    <div className="absolute hidden md:block top-[80%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vh] -z-10 pointer-events-auto">
                        <BackgroundRippleEffect rows={12} cols={30} cellSize={40} />
                    </div>
                    <div className="absolute block md:hidden top-[90%] left-1/2 -translate-x-1/2 rotate-0 -translate-y-[40%] w-[90vw] h-[90vh] -z-10 pointer-events-auto">
                        <BackgroundRippleEffect rows={30} cols={18} cellSize={20} />
                    </div>
                    <h1 className="md:text-7xl text-3xl lg:text-9xl font-bold text-center text-white relative z-20 flex gap-4 pointer-events-auto">
                        {words.map((word, i) => (
                            <motion.span
                                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                transition={{
                                    delay: 0.2 + i * 0.1,
                                    duration: 0.8,
                                    ease: "easeOut",
                                }}
                                key={i}
                                className="inline-block"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-neutral-400 max-w-lg mx-auto my-2 text-sm text-center relative z-10 px-4 mt-8 pointer-events-auto"
                >
                    Building scalable & performant web applications with Next.js, React, and TypeScript.
                </motion.p>

                <div className="flex gap-4 mt-8 relative z-10 flex-col sm:flex-row">
                    <a href="#projects" className="px-8 py-2 rounded-full bg-white text-black font-medium transition duration-200 hover:bg-neutral-200 text-center pointer-events-auto">
                        View Work
                    </a>
                    <a href="#contact" className="px-8 py-2 rounded-full border border-neutral-700 text-white font-medium transition duration-200 hover:bg-neutral-900 text-center pointer-events-auto">
                        Contact Me
                    </a>
                </div>
            </div>
        </GridBackground>
    );
}
