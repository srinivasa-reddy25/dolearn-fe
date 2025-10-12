'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getLearningPathOverview, getAllDays, LearningPathOverview, Day } from '@/lib/api';

export default function LearningPathOverviewPage() {
  const [overview, setOverview] = useState<LearningPathOverview | null>(null);
  const [days, setDays] = useState<Day[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline'>('overview');
  const [selectedDay, setSelectedDay] = useState<Day | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const router = useRouter();
  const params = useParams();
  const pathId = params.pathId as string;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [overviewResponse, daysResponse] = await Promise.all([
          getLearningPathOverview(pathId),
          getAllDays(pathId)
        ]);
        setOverview(overviewResponse.data ?? null);
        setDays(daysResponse.data?.days ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch learning path data');
      } finally {
        setLoading(false);
      }
    };

    if (pathId) {
      fetchData();
    }

    // Check URL for query parameters
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const tabParam = urlParams.get('tab');
      const completedParam = urlParams.get('completed');

      if (tabParam === 'timeline') {
        setActiveTab('timeline');
      }

      if (completedParam === 'true') {
        setShowSuccessMessage(true);
        // Hide message after 5 seconds
        setTimeout(() => setShowSuccessMessage(false), 5000);
        // Clean URL
        window.history.replaceState({}, '', `/roadmap/${pathId}`);
      }
    }
  }, [pathId]);

  const handleDayClick = (day: Day) => {
    // Prevent navigation to locked days
    if (day.isLocked) {
      return;
    }
    router.push(`/roadmap/${pathId}/day/${day.weekNumber}/${day.dayInWeek}`);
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
          <p className="font-orbitron text-xl text-black">Loading learning path...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !overview) {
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
          <h2 className="font-orbitron text-2xl font-bold text-black mb-2">Error Loading Path</h2>
          <p className="font-orbitron text-gray-600 mb-6">{error || 'Learning path not found'}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/roadmap')}
            className="px-6 py-3 bg-black text-white rounded-lg font-orbitron font-semibold hover:bg-gray-800 transition-colors"
          >
            Back to Paths
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Success Message */}
      <AnimatePresence>
        {showSuccessMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white px-8 py-4 rounded-xl border-4 border-black shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">✅</span>
              <div>
                <h3 className="font-orbitron font-bold text-lg">Day Completed!</h3>
                <p className="font-orbitron text-sm">Great job! Keep up the momentum!</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="bg-[#c4c4c4] border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/roadmap')}
                className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
              >
                ←
              </motion.button>
              <div className="flex-1">
                <h1 className="font-orbitron text-4xl font-extrabold text-black mb-2">
                  {overview.title}
                </h1>
                <p className="font-orbitron text-lg text-gray-600">
                  {overview.description}
                </p>
              </div>
            </div>

            {/* Progress Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-black text-white p-6 rounded-2xl border-4 border-black">
                <div className="text-center">
                  <div className="font-orbitron text-3xl font-bold mb-2">
                    {overview.progress.completionPercent}%
                  </div>
                  <div className="font-orbitron text-sm">Complete</div>
                </div>
              </div>
              <div className="bg-[#c4c4c4] text-black p-6 rounded-2xl border-4 border-black">
                <div className="text-center">
                  <div className="font-orbitron text-3xl font-bold mb-2">
                    {overview.progress.completedDays}
                  </div>
                  <div className="font-orbitron text-sm">Days Done</div>
                </div>
              </div>
              <div className="bg-[#c4c4c4] text-black p-6 rounded-2xl border-4 border-black">
                <div className="text-center">
                  <div className="font-orbitron text-3xl font-bold mb-2">
                    {overview.progress.totalDays - overview.progress.completedDays}
                  </div>
                  <div className="font-orbitron text-sm">Days Left</div>
                </div>
              </div>
              <div className="bg-[#c4c4c4] text-black p-6 rounded-2xl border-4 border-black">
                <div className="text-center">
                  <div className="font-orbitron text-3xl font-bold mb-2">
                    {overview.schedule.totalWeeks}
                  </div>
                  <div className="font-orbitron text-sm">Weeks</div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="w-full h-4 bg-gray-300 rounded-full overflow-hidden border-2 border-black">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${overview.progress.completionPercent}%` }}
                  transition={{ duration: 1.5 }}
                  className="h-full bg-gradient-to-r from-gray-600 to-black"
                />
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-3 rounded-lg font-orbitron font-semibold border-2 transition-all ${activeTab === 'overview'
                  ? 'bg-black text-white border-black'
                  : 'bg-[#c4c4c4] text-black border-black hover:bg-gray-300'
                  }`}
              >
                📊 Overview
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('timeline')}
                className={`px-6 py-3 rounded-lg font-orbitron font-semibold border-2 transition-all ${activeTab === 'timeline'
                  ? 'bg-black text-white border-black'
                  : 'bg-[#c4c4c4] text-black border-black hover:bg-gray-300'
                  }`}
              >
                📅 Timeline
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Goals */}
              <div className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8">
                <h2 className="font-orbitron text-2xl font-bold text-black mb-6">🎯 Learning Goals</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {overview.goals.map((goal, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 bg-[#c4c4c4] text-black border-2 border-black p-4 rounded-lg"
                    >
                      <span className="text-lg">🎯</span>
                      <span className="font-orbitron">{goal}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8">
                <h2 className="font-orbitron text-2xl font-bold text-black mb-6">🛠️ Skills You&apos;ll Learn</h2>
                <div className="flex flex-wrap gap-3">
                  {overview.skills.map((skill, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="px-4 py-2 bg-[#c4c4c4] text-black border-2 border-black rounded-full font-orbitron font-semibold"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Schedule */}
              <div className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8">
                <h2 className="font-orbitron text-2xl font-bold text-black mb-6">📅 Schedule</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="font-orbitron text-3xl font-bold text-black mb-2">
                      {overview.schedule.hoursPerDay}h
                    </div>
                    <div className="font-orbitron text-gray-600">Hours per Day</div>
                  </div>
                  <div className="text-center">
                    <div className="font-orbitron text-3xl font-bold text-black mb-2">
                      {overview.schedule.daysPerWeek}
                    </div>
                    <div className="font-orbitron text-gray-600">Days per Week</div>
                  </div>
                  <div className="text-center">
                    <div className="font-orbitron text-3xl font-bold text-black mb-2">
                      {overview.schedule.totalWeeks}
                    </div>
                    <div className="font-orbitron text-gray-600">Total Weeks</div>
                  </div>
                </div>
              </div>

              {/* Weeks */}
              <div className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8">
                <h2 className="font-orbitron text-2xl font-bold text-black mb-6">📚 Weekly Breakdown</h2>
                <div className="space-y-4">
                  {overview.weeks.map((week, index) => (
                    <motion.div
                      key={week.number}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-black text-white p-6 rounded-lg"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-orbitron text-xl font-bold">
                          Week {week.number}: {week.title}
                        </h3>
                        <div className="text-sm font-orbitron">
                          {week.daysCompleted}/{week.numberOfDays} days completed
                        </div>
                      </div>
                      <p className="font-orbitron text-gray-300 mb-4">{week.description}</p>
                      <div className="w-full h-2 bg-gray-600 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(week.daysCompleted / week.numberOfDays) * 100}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="h-full bg-white"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'timeline' && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="relative"
            >
              {/* Sound Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="fixed top-24 right-8 z-50 w-14 h-14 bg-black text-white rounded-full flex items-center justify-center border-4 border-[#c4c4c4] shadow-xl hover:bg-gray-800 transition-colors"
                title={soundEnabled ? "Mute Sound" : "Enable Sound"}
              >
                <span className="text-2xl">{soundEnabled ? '🔊' : '🔇'}</span>
              </motion.button>

              {/* Background Pattern */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute bg-black"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      width: '2px',
                      height: `${50 + Math.random() * 100}px`,
                      transform: `rotate(${Math.random() * 360}deg)`
                    }}
                  />
                ))}
              </div>

              {/* Timeline Container */}
              <div className="relative py-12">
                {/* Vertical Line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-black -translate-x-1/2"></div>

                {/* Level Markers */}
                <div className="relative space-y-24 max-w-6xl mx-auto px-4">
                  {days.map((day, index) => {
                    const isOnRight = index % 2 === 0;

                    return (
                      <motion.div
                        key={day.serialDay}
                        initial={{ opacity: 0, x: isOnRight ? 50 : -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: index * 0.05, duration: 0.5 }}
                        className="relative"
                      >
                        <div className={`flex items-center gap-8 ${isOnRight ? 'flex-row' : 'flex-row-reverse'}`}>
                          {/* Info Card */}
                          <motion.div
                            whileHover={!day.isLocked ? { scale: 1.05, x: isOnRight ? -10 : 10 } : {}}
                            className={`flex-1 border-4 border-black rounded-xl p-6 shadow-lg ${day.isLocked
                              ? 'bg-gray-300 opacity-60 cursor-not-allowed'
                              : 'bg-[#c4c4c4] cursor-pointer'
                              }`}
                            onClick={() => handleDayClick(day)}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-orbitron font-bold text-black text-lg">
                                Level {day.serialDay}
                              </h3>
                              {day.isLocked && (
                                <span className="text-xl">🔒</span>
                              )}
                            </div>
                            <h4 className="font-orbitron text-black text-sm mb-3 font-semibold">
                              Topic – {day.title}
                            </h4>
                            <p className="font-orbitron text-xs text-gray-700 mb-3">
                              {day.description.substring(0, 100)}...
                            </p>
                            <div className="flex items-center gap-3 text-xs font-orbitron text-gray-600">
                              <span>📚 Week {day.weekNumber}</span>
                              <span>•</span>
                              <span>📅 Day {day.dayInWeek}</span>
                            </div>
                            {day.isLocked && (
                              <div className="mt-3 pt-3 border-t border-gray-400">
                                <p className="font-orbitron text-xs text-gray-600 italic">
                                  Complete previous days to unlock
                                </p>
                              </div>
                            )}
                          </motion.div>

                          {/* Pin Marker */}
                          <motion.div
                            whileHover={!day.isLocked ? { scale: 1.2 } : {}}
                            whileTap={!day.isLocked ? { scale: 0.9 } : {}}
                            onClick={() => !day.isLocked && setSelectedDay(day)}
                            className={`relative flex-shrink-0 ${day.isLocked ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                            animate={day.status === 'in-progress' && !day.isLocked ? {
                              boxShadow: [
                                '0 0 20px rgba(0,0,0,0.3)',
                                '0 0 40px rgba(0,0,0,0.6)',
                                '0 0 20px rgba(0,0,0,0.3)'
                              ]
                            } : {}}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            {/* Pin Base */}
                            <div className={`w-20 h-20 rounded-full border-4 border-black flex items-center justify-center font-orbitron font-bold text-2xl shadow-xl ${day.isLocked
                              ? 'bg-gradient-to-br from-gray-500 to-gray-600 text-gray-300'
                              : day.status === 'completed'
                                ? 'bg-gradient-to-br from-gray-600 to-black text-white'
                                : day.status === 'in-progress'
                                  ? 'bg-gradient-to-br from-gray-100 to-white text-black'
                                  : 'bg-gradient-to-br from-gray-400 to-gray-500 text-gray-700'
                              }`}>
                              {day.isLocked ? '🔒' : day.status === 'completed' ? '✓' : day.status === 'in-progress' ? '⏳' : '○'}
                            </div>
                            {/* Pin Pointer Triangle */}
                            <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent ${day.isLocked ? 'border-t-gray-600' :
                              day.status === 'completed' ? 'border-t-black' :
                                day.status === 'in-progress' ? 'border-t-white' :
                                  'border-t-gray-500'
                              }`} />
                          </motion.div>

                          {/* Empty space for balance */}
                          <div className="flex-1"></div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Detail Modal */}
              <AnimatePresence>
                {selectedDay && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                    onClick={() => setSelectedDay(null)}
                  >
                    <motion.div
                      initial={{ scale: 0.8, y: 50 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.8, y: 50 }}
                      className="bg-[#c4c4c4] border-4 border-black rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="bg-black text-white p-6 border-b-4 border-black">
                        <h2 className="font-orbitron text-2xl font-bold mb-2">
                          Level {selectedDay.serialDay}: {selectedDay.title}
                        </h2>
                        <p className="font-orbitron text-sm opacity-90">
                          Week {selectedDay.weekNumber}, Day {selectedDay.dayInWeek}
                        </p>
                      </div>
                      <div className="p-6 space-y-4">
                        <div>
                          <h3 className="font-orbitron font-bold text-black mb-2">Description</h3>
                          <p className="font-orbitron text-gray-700 text-sm">
                            {selectedDay.description}
                          </p>
                        </div>
                        {selectedDay.isLocked && (
                          <div className="bg-yellow-100 border-2 border-yellow-600 rounded-lg p-4">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🔒</span>
                              <div>
                                <h4 className="font-orbitron font-bold text-black">This day is locked</h4>
                                <p className="font-orbitron text-sm text-gray-700">
                                  Complete previous days to unlock this content
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                        <div className="flex gap-3">
                          <motion.button
                            whileHover={!selectedDay.isLocked ? { scale: 1.05 } : {}}
                            whileTap={!selectedDay.isLocked ? { scale: 0.95 } : {}}
                            onClick={() => {
                              if (!selectedDay.isLocked) {
                                handleDayClick(selectedDay);
                                setSelectedDay(null);
                              }
                            }}
                            disabled={selectedDay.isLocked}
                            className={`flex-1 px-6 py-3 rounded-lg font-orbitron font-bold transition-colors ${selectedDay.isLocked
                              ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                              : 'bg-black text-white hover:bg-gray-800'
                              }`}
                          >
                            {selectedDay.isLocked ? '🔒 Locked' : 'View Full Details →'}
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedDay(null)}
                            className="px-6 py-3 bg-[#c4c4c4] border-2 border-black text-black rounded-lg font-orbitron font-semibold hover:bg-gray-300 transition-colors"
                          >
                            Close
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
