'use client';

import { motion } from 'framer-motion';

export default function SkillExchangePage() {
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
                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                    </svg>
                </div>
                <h1 className="font-orbitron text-4xl font-bold text-gray-900 mb-4">
                    Skill Exchange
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

