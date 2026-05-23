// components/shared/NotFoundMotion.tsx
"use client"

import { motion } from "motion/react"

type NotFoundMotionProps = {
    readonly children: React.ReactNode
}

export function NotFoundMotion({
                                   children,
                               }: NotFoundMotionProps): React.ReactElement {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    )
}
