"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

interface Props {
    children: React.ReactNode;
    width?: "fit-content" | "100%";
    delay?: number;
    yOffset?: number;
    xOffset?: number;
    variant?: "slide-up" | "slide-down" | "slide-left" | "slide-right" | "scale" | "fade";
}

export const Reveal = ({
    children,
    width = "100%",
    delay = 0.2,
    yOffset = 50,
    xOffset = 50,
    variant = "slide-up"
}: Props) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    const mainControls = useAnimation();

    useEffect(() => {
        if (isInView) {
            mainControls.start("visible");
        }
    }, [isInView, mainControls]);

    const variants = {
        hidden: {
            opacity: 0,
            y: variant === "slide-up" ? yOffset : variant === "slide-down" ? -yOffset : 0,
            x: variant === "slide-left" ? xOffset : variant === "slide-right" ? -xOffset : 0,
            scale: variant === "scale" ? 0.8 : 1,
        },
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
        },
    };

    return (
        <div
            ref={ref}
            style={{
                position: "relative",
                width,
                overflow: variant === "scale" || variant === "fade" ? "visible" : "hidden"
            }}
        >
            <motion.div
                variants={variants}
                initial="hidden"
                animate={mainControls}
                transition={{
                    duration: 0.5,
                    delay: delay,
                    ease: variant === "scale" ? [0.34, 1.56, 0.64, 1] : "easeOut"
                }}
            >
                {children}
            </motion.div>
        </div>
    );
};
