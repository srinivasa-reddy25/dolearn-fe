'use client';

import { useAuth } from '@/lib/authProvider';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#c4c4c4] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="font-orbitron text-xl text-black">Loading...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#c4c4c4] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full"
      >
        <div className="bg-white rounded-2xl shadow-2xl p-8 border-4 border-black">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <svg
                className="w-12 h-12 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>
            <h1 className="font-orbitron text-4xl font-extrabold text-black mb-2">
              Authentication Success!
            </h1>
            <p className="font-orbitron text-lg text-gray-600">
              Welcome to Custom Path AI
            </p>
          </div>

          {/* User Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-50 rounded-xl p-6 mb-6 border-2 border-black"
          >
            <h2 className="font-orbitron text-xl font-bold text-black mb-4">
              User Information
            </h2>
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="font-orbitron font-semibold text-black min-w-[100px]">
                  Name:
                </span>
                <span className="font-orbitron text-gray-700">
                  {user.displayName || 'Not provided'}
                </span>
              </div>
              <div className="flex items-start">
                <span className="font-orbitron font-semibold text-black min-w-[100px]">
                  Email:
                </span>
                <span className="font-orbitron text-gray-700 break-all">
                  {user.email}
                </span>
              </div>
              <div className="flex items-start">
                <span className="font-orbitron font-semibold text-black min-w-[100px]">
                  User ID:
                </span>
                <span className="font-orbitron text-gray-700 text-sm break-all">
                  {user.uid}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-3"
          >
            <button
              onClick={() => router.push('/requirements')}
              className="w-full bg-black text-white font-orbitron font-bold py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors duration-200 border-2 border-black"
            >
              Go to Requirements
            </button>
            <button
              onClick={() => router.push('/roadmap')}
              className="w-full bg-white text-black font-orbitron font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors duration-200 border-2 border-black"
            >
              Go to Roadmap
            </button>
            <button
              onClick={logout}
              className="w-full bg-red-500 text-white font-orbitron font-bold py-3 px-6 rounded-lg hover:bg-red-600 transition-colors duration-200 border-2 border-black"
            >
              Sign Out
            </button>
          </motion.div>
        </div>

        {/* Footer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-6 font-orbitron text-sm text-black"
        >
          ✅ Authentication is working correctly!
        </motion.p>
      </motion.div>
    </div>
  );
}
