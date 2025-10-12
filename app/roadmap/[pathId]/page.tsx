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
        setOverview(overviewResponse.data);
        setDays(daysResponse.data.days);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch learning path data');
      } finally {
        setLoading(false);
      }
    };

    if (pathId) {
      fetchData();
    }
  }, [pathId]);

  const handleDayClick = (day: Day) => {
    router.push(`/roadmap/${pathId}/day/${day.weekNumber}/${day.dayInWeek}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✓';
      case 'in-progress': return '⏳';
      default: return '○';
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
                className={`px-6 py-3 rounded-lg font-orbitron font-semibold border-2 transition-all ${
                  activeTab === 'overview'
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
                className={`px-6 py-3 rounded-lg font-orbitron font-semibold border-2 transition-all ${
                  activeTab === 'timeline'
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
                      className="flex items-start gap-3 bg-black text-white p-4 rounded-lg"
                    >
                      <span className="text-lg">🎯</span>
                      <span className="font-orbitron">{goal}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8">
                <h2 className="font-orbitron text-2xl font-bold text-black mb-6">🛠️ Skills You'll Learn</h2>
                <div className="flex flex-wrap gap-3">
                  {overview.skills.map((skill, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="px-4 py-2 bg-black text-white rounded-full font-orbitron font-semibold"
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
              className="space-y-6"
            >
              <div className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8">
                <h2 className="font-orbitron text-2xl font-bold text-black mb-6">📅 Learning Timeline</h2>
                <div className="space-y-4">
                  {days.map((day, index) => (
                    <motion.div
                      key={day.serialDay}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleDayClick(day)}
                      className="flex items-center gap-4 p-4 bg-white rounded-lg border-2 border-black cursor-pointer hover:bg-gray-100 transition-colors group"
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-orbitron font-bold text-lg ${
                        day.status === 'completed' ? 'bg-green-500 text-white' :
                        day.status === 'in-progress' ? 'bg-yellow-500 text-black' :
                        'bg-gray-400 text-black'
                      }`}>
                        {getStatusIcon(day.status)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-orbitron font-bold text-black group-hover:text-gray-700 transition-colors">
                          {day.title}
                        </h3>
                        <p className="font-orbitron text-sm text-gray-600">
                          Week {day.weekNumber}, Day {day.dayInWeek} • {day.description}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-orbitron text-sm text-gray-600">
                          {day.dateISO ? new Date(day.dateISO).toLocaleDateString() : 'TBD'}
                        </div>
                        <div className={`font-orbitron text-xs px-2 py-1 rounded-full ${
                          day.status === 'completed' ? 'bg-green-100 text-green-800' :
                          day.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {day.status === 'completed' ? 'Completed' :
                           day.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
