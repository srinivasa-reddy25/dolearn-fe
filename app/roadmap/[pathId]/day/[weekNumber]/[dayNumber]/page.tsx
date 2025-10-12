'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getDetailedDay, DetailedDay } from '@/lib/api';

export default function DayDetailPage() {
  const [dayData, setDayData] = useState<{
    pathId: string;
    pathTitle: string;
    weekNumber: number;
    weekTitle: string;
    weekDescription: string;
    serialDay: number;
    day: DetailedDay;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'content' | 'assessment' | 'quiz'>('content');
  const router = useRouter();
  const params = useParams();
  const pathId = params.pathId as string;
  const weekNumber = parseInt(params.weekNumber as string);
  const dayNumber = parseInt(params.dayNumber as string);

  useEffect(() => {
    const fetchDayData = async () => {
      try {
        setLoading(true);
        const response = await getDetailedDay(pathId, weekNumber, dayNumber);
        setDayData(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch day details');
      } finally {
        setLoading(false);
      }
    };

    if (pathId && weekNumber && dayNumber) {
      fetchDayData();
    }
  }, [pathId, weekNumber, dayNumber]);

  const handleMarkComplete = () => {
    // TODO: Implement mark complete API call
    console.log('Mark day as complete');
  };

  const handleNextDay = () => {
    // TODO: Navigate to next day
    console.log('Navigate to next day');
  };

  const handlePreviousDay = () => {
    // TODO: Navigate to previous day
    console.log('Navigate to previous day');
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
          <p className="font-orbitron text-xl text-black">Loading day content...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !dayData) {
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
          <h2 className="font-orbitron text-2xl font-bold text-black mb-2">Error Loading Day</h2>
          <p className="font-orbitron text-gray-600 mb-6">{error || 'Day not found'}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push(`/roadmap/${pathId}`)}
            className="px-6 py-3 bg-black text-white rounded-lg font-orbitron font-semibold hover:bg-gray-800 transition-colors"
          >
            Back to Overview
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const { day } = dayData;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-[#c4c4c4] border-b-4 border-black sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push(`/roadmap/${pathId}`)}
                className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
              >
                ←
              </motion.button>
              <div className="flex-1">
                <h1 className="font-orbitron text-3xl font-extrabold text-black mb-2">
                  {day.title}
                </h1>
                <p className="font-orbitron text-lg text-gray-600">
                  {dayData.weekTitle} • Day {day.day}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePreviousDay}
                  className="w-10 h-10 bg-[#c4c4c4] border-2 border-black rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  ←
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNextDay}
                  className="w-10 h-10 bg-[#c4c4c4] border-2 border-black rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  →
                </motion.button>
              </div>
            </div>

            {/* Status and Progress */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`px-4 py-2 rounded-lg font-orbitron font-semibold ${
                  day.status === 'completed' ? 'bg-green-500 text-white' :
                  day.status === 'in-progress' ? 'bg-yellow-500 text-black' :
                  'bg-gray-400 text-black'
                }`}>
                  {day.status === 'completed' ? '✓ Completed' :
                   day.status === 'in-progress' ? '⏳ In Progress' : '○ Not Started'}
                </div>
                {day.capacityMinutes && (
                  <div className="px-4 py-2 bg-black text-white rounded-lg font-orbitron font-semibold">
                    ⏱️ {day.capacityMinutes} minutes
                  </div>
                )}
              </div>
              <div className="text-right">
                <div className="font-orbitron text-sm text-gray-600">
                  {day.dateISO ? new Date(day.dateISO).toLocaleDateString() : 'TBD'}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('content')}
                className={`px-6 py-3 rounded-lg font-orbitron font-semibold border-2 transition-all ${
                  activeTab === 'content'
                    ? 'bg-black text-white border-black'
                    : 'bg-[#c4c4c4] text-black border-black hover:bg-gray-300'
                }`}
              >
                📖 Content
              </motion.button>
              {day.assessment && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab('assessment')}
                  className={`px-6 py-3 rounded-lg font-orbitron font-semibold border-2 transition-all ${
                    activeTab === 'assessment'
                      ? 'bg-black text-white border-black'
                      : 'bg-[#c4c4c4] text-black border-black hover:bg-gray-300'
                  }`}
                >
                  🎯 Assessment
                </motion.button>
              )}
              {day.quiz && day.quiz.length > 0 && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab('quiz')}
                  className={`px-6 py-3 rounded-lg font-orbitron font-semibold border-2 transition-all ${
                    activeTab === 'quiz'
                      ? 'bg-black text-white border-black'
                      : 'bg-[#c4c4c4] text-black border-black hover:bg-gray-300'
                  }`}
                >
                  🧠 Quiz ({day.quiz.length})
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'content' && (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Description */}
              {day.description && (
                <div className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8">
                  <h2 className="font-orbitron text-2xl font-bold text-black mb-4">📝 Description</h2>
                  <p className="font-orbitron text-lg text-gray-700 leading-relaxed">
                    {day.description}
                  </p>
                </div>
              )}

              {/* Main Content */}
              <div className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8">
                <h2 className="font-orbitron text-2xl font-bold text-black mb-6">📚 Learning Content</h2>
                <div className="prose prose-lg max-w-none">
                  <div 
                    className="font-orbitron text-gray-700 leading-relaxed whitespace-pre-wrap"
                    dangerouslySetInnerHTML={{ 
                      __html: day.mainContent.replace(/\n/g, '<br/>') 
                    }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'assessment' && day.assessment && (
            <motion.div
              key="assessment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8">
                <h2 className="font-orbitron text-2xl font-bold text-black mb-6">🎯 Assessment</h2>
                <div className="prose prose-lg max-w-none">
                  <div 
                    className="font-orbitron text-gray-700 leading-relaxed whitespace-pre-wrap"
                    dangerouslySetInnerHTML={{ 
                      __html: day.assessment.replace(/\n/g, '<br/>') 
                    }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'quiz' && day.quiz && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8">
                <h2 className="font-orbitron text-2xl font-bold text-black mb-6">🧠 Quiz Questions</h2>
                <div className="space-y-8">
                  {day.quiz.map((question, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white border-2 border-black rounded-lg p-6"
                    >
                      <h3 className="font-orbitron text-lg font-bold text-black mb-4">
                        Question {index + 1}: {question.question}
                      </h3>
                      
                      <div className="space-y-3 mb-6">
                        {question.options.map((option) => (
                          <label key={option.optionId} className="flex items-center gap-3 cursor-pointer">
                            <input
                              type="radio"
                              name={`question-${index}`}
                              value={option.optionId}
                              className="w-4 h-4 border-2 border-black"
                            />
                            <span className="font-orbitron text-gray-700">
                              {option.optionId}. {option.text}
                            </span>
                          </label>
                        ))}
                      </div>

                      <div className="bg-gray-100 border-2 border-gray-300 rounded-lg p-4">
                        <h4 className="font-orbitron font-bold text-black mb-2">💡 Explanation</h4>
                        <p className="font-orbitron text-gray-700">
                          {question.explanationMarkdown}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center gap-4">
                        <div className="px-3 py-1 bg-black text-white rounded-full text-sm font-orbitron">
                          Difficulty: {question.difficulty}
                        </div>
                        <div className="flex gap-2">
                          {question.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-2 py-1 bg-gray-200 text-black rounded-full text-xs font-orbitron"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex gap-4 justify-center"
        >
          {day.status === 'completed' ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-green-500 text-white rounded-lg font-orbitron font-bold text-lg"
            >
              ✓ Completed
            </motion.button>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleMarkComplete}
                className="px-8 py-4 bg-black text-white rounded-lg font-orbitron font-bold text-lg hover:bg-gray-800 transition-colors"
              >
                Mark Complete
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNextDay}
                className="px-8 py-4 bg-[#c4c4c4] border-2 border-black text-black rounded-lg font-orbitron font-bold text-lg hover:bg-gray-300 transition-colors"
              >
                Next Day →
              </motion.button>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
