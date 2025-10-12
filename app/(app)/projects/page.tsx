'use client';

import { motion } from 'framer-motion';

export default function ProjectsPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
            >
                <div className="w-16 h-16 mx-auto mb-6 rounded-xl flex items-center justify-center bg-gray-100">
                    <svg
                        className="w-12 h-12 text-gray-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                        />
                    </svg>
                </div>
                <h1 className="font-orbitron text-4xl font-bold text-gray-900 mb-4">
                    Projects
                </h1>
                <p className="font-orbitron text-xl text-gray-600 mb-2">
                    Coming Soon
                </p>
                <p className="font-orbitron text-sm text-gray-500 max-w-md mx-auto">
                    We&apos;re working on something amazing. Stay tuned!
                </p>
            </motion.div>
        </div>
    );
}

