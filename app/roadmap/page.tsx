'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getAllLearningPaths, LearningPath } from '@/lib/api';

export default function RoadmapListPage() {
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchLearningPaths = async () => {
      try {
        setLoading(true);
        const response = await getAllLearningPaths();
        setLearningPaths(response.data.learningPaths);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch learning paths');
      } finally {
        setLoading(false);
      }
    };

    fetchLearningPaths();
  }, []);

  const handlePathClick = (pathId: string) => {
    router.push(`/roadmap/${pathId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in-progress': return 'In Progress';
      default: return 'Not Started';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="font-orbitron text-xl text-black">Loading your learning paths...</p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto p-8"
        >
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="font-orbitron text-2xl font-bold text-black mb-2">Error Loading Paths</h2>
          <p className="font-orbitron text-gray-600 mb-6">{error}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-black text-white rounded-lg font-orbitron font-semibold hover:bg-gray-800 transition-colors"
          >
            Try Again
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-[#c4c4c4] border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="font-orbitron text-5xl font-extrabold text-black mb-4">
              Your Learning Paths
            </h1>
            <p className="font-orbitron text-xl text-black">
              Continue your journey or start a new adventure
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {learningPaths.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">📚</span>
            </div>
            <h2 className="font-orbitron text-3xl font-bold text-black mb-4">
              No Learning Paths Yet
            </h2>
            <p className="font-orbitron text-lg text-gray-600 mb-8">
              Create your first personalized learning path to get started
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/requirements')}
              className="px-8 py-4 bg-black text-white rounded-lg font-orbitron font-bold text-lg hover:bg-gray-800 transition-colors"
            >
              Create Learning Path
            </motion.button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {learningPaths.map((path, index) => (
                <motion.div
                  key={path.pathId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-[#c4c4c4] border-4 border-black rounded-2xl overflow-hidden shadow-xl cursor-pointer group"
                  onClick={() => handlePathClick(path.pathId)}
                >
                  {/* Card Header */}
                  <div className="p-6 border-b-4 border-black">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-orbitron text-2xl font-bold text-black mb-2 group-hover:text-gray-700 transition-colors">
                          {path.title}
                        </h3>
                        <p className="font-orbitron text-gray-600 text-sm leading-relaxed">
                          {path.description}
                        </p>
                      </div>
                      <div className="ml-4">
                        <div className={`w-4 h-4 rounded-full ${getStatusColor(
                          path.progress.completedDays > 0 ? 'in-progress' : 'not-started'
                        )}`}></div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-orbitron text-sm font-semibold text-black">
                          Progress
                        </span>
                        <span className="font-orbitron text-sm font-bold text-black">
                          {path.progress.completionPercent}%
                        </span>
                      </div>
                      <div className="w-full h-3 bg-gray-300 rounded-full overflow-hidden border-2 border-black">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${path.progress.completionPercent}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="h-full bg-gradient-to-r from-gray-600 to-black"
                        />
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="bg-black text-white p-3 rounded-lg">
                        <div className="font-orbitron text-lg font-bold">{path.progress.totalDays}</div>
                        <div className="font-orbitron text-xs">Total Days</div>
                      </div>
                      <div className="bg-gray-200 text-black p-3 rounded-lg">
                        <div className="font-orbitron text-lg font-bold">{path.progress.completedDays}</div>
                        <div className="font-orbitron text-xs">Completed</div>
                      </div>
                      <div className="bg-gray-200 text-black p-3 rounded-lg">
                        <div className="font-orbitron text-lg font-bold">{path.schedule.totalWeeks}</div>
                        <div className="font-orbitron text-xs">Weeks</div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-6">
                    {/* Skills Tags */}
                    <div className="mb-4">
                      <h4 className="font-orbitron text-sm font-bold text-black mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {path.skills.slice(0, 4).map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="px-3 py-1 bg-black text-white text-xs font-orbitron rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                        {path.skills.length > 4 && (
                          <span className="px-3 py-1 bg-gray-300 text-black text-xs font-orbitron rounded-full">
                            +{path.skills.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Schedule Info */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-orbitron text-gray-600">⏱️</span>
                        <span className="font-orbitron text-gray-600">
                          {path.schedule.hoursPerDay}h/day, {path.schedule.daysPerWeek} days/week
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-orbitron text-gray-600">📅</span>
                        <span className="font-orbitron text-gray-600">
                          {new Date(path.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="mt-4"
                    >
                      <div className="w-full py-3 bg-black text-white rounded-lg font-orbitron font-bold text-center group-hover:bg-gray-800 transition-colors">
                        {path.progress.completedDays > 0 ? 'Continue Learning' : 'Start Learning'}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Create New Path Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/requirements')}
            className="px-8 py-4 bg-[#c4c4c4] border-4 border-black rounded-lg font-orbitron font-bold text-lg text-black hover:bg-gray-300 transition-colors"
          >
            + Create New Learning Path
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
