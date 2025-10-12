'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getDetailedDay, DetailedDay, updateDayStatus } from '@/lib/api';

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
  const [activeTab, setActiveTab] = useState<'content' | 'assignment' | 'assessment' | 'quiz'>('content');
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
        if (response && response.data) {
          setDayData(response.data);
        }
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

  const handleMarkComplete = async () => {
    try {
      // Update UI optimistically
      if (dayData) {
        const previousStatus = dayData.day.status;
        setDayData({
          ...dayData,
          day: {
            ...dayData.day,
            status: 'completed'
          }
        });

        try {
          // Call backend API to persist the change
          await updateDayStatus(pathId, weekNumber, dayNumber, 'completed');
          
          console.log('Day marked as complete');
          
          // Show success message and navigate back after a short delay
          setTimeout(() => {
            router.push(`/roadmap/${pathId}?tab=timeline&completed=true`);
          }, 1000);
        } catch (apiError) {
          // Revert on API error
          console.error('Failed to save completion status:', apiError);
          setDayData({
            ...dayData,
            day: {
              ...dayData.day,
              status: previousStatus
            }
          });
          alert('Failed to mark as complete. Please try again.');
        }
      }
    } catch (error) {
      console.error('Failed to mark day as complete:', error);
    }
  };

  const handleNextDay = () => {
    // TODO: Navigate to next day
    console.log('Navigate to next day');
  };

  const handlePreviousDay = () => {
    // TODO: Navigate to previous day
    console.log('Navigate to previous day');
  };

  // Helper function to parse and format content as bullet points
  const formatContent = (content: string, asBulletPoints: boolean = false) => {
    if (!content) return '';
    
    let formatted = content;
    
    // Format code blocks FIRST (before other processing)
    formatted = formatted.replace(
      /```(\w+)?\n([\s\S]*?)```/g,
      (match, lang, code) => {
        return `<div class="my-4 bg-gray-900 text-green-400 p-4 rounded-lg border-2 border-black overflow-x-auto">
          <div class="text-xs text-gray-400 mb-2 font-mono">${lang || 'code'}</div>
          <pre class="font-mono text-sm"><code>${code.trim()}</code></pre>
        </div>`;
      }
    );
    
    // Convert to bullet points if requested
    if (asBulletPoints) {
      // Split by double newlines for paragraphs or by existing list markers
      const lines = formatted.split('\n').filter(line => line.trim());
      const bulletPoints: string[] = [];
      
      for (let line of lines) {
        const trimmed = line.trim();
        // Skip if it's a code block marker
        if (trimmed.includes('<div class="my-4 bg-gray-900')) {
          bulletPoints.push(line);
          continue;
        }
        // If already a list item, keep it
        if (trimmed.match(/^[-*•]\s/) || trimmed.match(/^\d+\.\s/)) {
          bulletPoints.push(trimmed);
        }
        // Convert sentences/paragraphs to bullet points
        else if (trimmed.length > 0 && !trimmed.startsWith('<')) {
          // Split long paragraphs by sentence endings
          const sentences = trimmed.split(/(?<=[.!?])\s+/);
          sentences.forEach(sentence => {
            if (sentence.trim().length > 15) { // Only meaningful sentences
              bulletPoints.push('• ' + sentence.trim());
            }
          });
        } else if (trimmed.startsWith('<')) {
          bulletPoints.push(line); // Keep HTML as is
        }
      }
      
      formatted = bulletPoints.join('\n');
    }
    
    // Make URLs clickable
    formatted = formatted.replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 underline font-semibold break-all">$1</a>'
    );
    
    // Format inline code with `
    formatted = formatted.replace(
      /`([^`]+)`/g,
      '<code class="bg-gray-200 text-red-600 px-2 py-1 rounded font-mono text-sm">$1</code>'
    );
    
    // Bold text with **
    formatted = formatted.replace(
      /\*\*([^*]+)\*\*/g,
      '<strong class="font-bold text-black">$1</strong>'
    );
    
    // Italic text with *
    formatted = formatted.replace(
      /\*([^*]+)\*/g,
      '<em class="italic">$1</em>'
    );
    
    // Convert bullet points to HTML list items with styling
    formatted = formatted.replace(
      /^[•-]\s+(.+)$/gm,
      '<div class="flex gap-3 mb-3"><span class="text-black font-bold flex-shrink-0">•</span><span class="flex-1">$1</span></div>'
    );
    
    // Convert numbered lists
    formatted = formatted.replace(
      /^(\d+)\.\s+(.+)$/gm,
      '<div class="flex gap-3 mb-3"><span class="text-black font-bold flex-shrink-0">$1.</span><span class="flex-1">$2</span></div>'
    );
    
    return formatted;
  };

  // Parse content into sections (assignments, tasks, etc.)
  const parseContentSections = (content: string) => {
    const sections: Array<{type: string; title: string; content: string}> = [];
    
    // Split by common section markers
    const lines = content.split('\n');
    let currentSection = { type: 'content', title: 'Learning Content', content: '' };
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      const lowerLine = line.toLowerCase();
      
      // Detect assignment sections
      if (lowerLine.includes('assignment') || lowerLine.includes('exercise')) {
        if (currentSection.content) {
          sections.push({...currentSection});
        }
        currentSection = { 
          type: 'assignment', 
          title: line.replace(/^#+\s*/, '') || 'Assignment',
          content: '' 
        };
      }
      // Detect code task/answer patterns
      else if (lowerLine.includes('task:') || lowerLine.includes('problem:')) {
        if (currentSection.content) {
          sections.push({...currentSection});
        }
        currentSection = { 
          type: 'task', 
          title: line.replace(/^#+\s*/, ''),
          content: '' 
        };
      }
      else if (lowerLine.includes('solution:') || lowerLine.includes('answer:')) {
        if (currentSection.content) {
          sections.push({...currentSection});
        }
        currentSection = { 
          type: 'solution', 
          title: line.replace(/^#+\s*/, ''),
          content: '' 
        };
      }
      else {
        currentSection.content += line + '\n';
      }
    }
    
    if (currentSection.content) {
      sections.push(currentSection);
    }
    
    return sections.length > 0 ? sections : [{ type: 'content', title: 'Learning Content', content }];
  };

  // Check if content has assignments
  const hasAssignments = (content: string) => {
    const sections = parseContentSections(content);
    return sections.some(section => section.type === 'assignment');
  };

  // Get only assignment sections
  const getAssignmentSections = (content: string) => {
    const sections = parseContentSections(content);
    return sections.filter(section => section.type === 'assignment');
  };

  // Get non-assignment sections
  const getNonAssignmentSections = (content: string) => {
    const sections = parseContentSections(content);
    return sections.filter(section => section.type !== 'assignment');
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
            <div className="flex gap-2 flex-wrap">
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
              {hasAssignments(day.mainContent) && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab('assignment')}
                  className={`px-6 py-3 rounded-lg font-orbitron font-semibold border-2 transition-all ${
                    activeTab === 'assignment'
                      ? 'bg-black text-white border-black'
                      : 'bg-[#c4c4c4] text-black border-black hover:bg-gray-300'
                  }`}
                >
                  📝 Assignment
                </motion.button>
              )}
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

              {/* Main Content - Excluding Assignments */}
              {getNonAssignmentSections(day.mainContent).map((section, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`border-4 border-black rounded-2xl p-8 ${
                    section.type === 'task' ? 'bg-gray-200' :
                    section.type === 'solution' ? 'bg-gray-200' :
                    'bg-[#c4c4c4]'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    {section.type === 'task' && <span className="text-3xl">🎯</span>}
                    {section.type === 'solution' && <span className="text-3xl">✅</span>}
                    {section.type === 'content' && <span className="text-3xl">📚</span>}
                    <h2 className="font-orbitron text-2xl font-bold text-black">
                      {section.type === 'task' ? '🎯 Task' :
                       section.type === 'solution' ? '✅ Solution' :
                       section.title}
                    </h2>
                  </div>
                  
                  <div className="prose prose-lg max-w-none">
                    <div 
                      className="font-orbitron text-gray-700 leading-relaxed text-lg"
                      dangerouslySetInnerHTML={{ 
                        __html: formatContent(section.content, true)
                      }}
                    />
                  </div>

                  {section.type === 'solution' && (
                    <div className="mt-4 p-4 bg-white border-2 border-black rounded-lg">
                      <div className="flex items-center gap-2 text-black font-orbitron font-semibold">
                        <span>💡</span>
                        <span>Solution provided above</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'assignment' && hasAssignments(day.mainContent) && (
            <motion.div
              key="assignment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {getAssignmentSections(day.mainContent).map((section, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-[#c4c4c4] border-4 border-black rounded-2xl p-8"
                >
                  <div className="flex items-center gap-4 mb-6 pb-4 border-b-2 border-black">
                    <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center text-3xl text-[#c4c4c4]">
                      📝
                    </div>
                    <div>
                      <h2 className="font-orbitron text-3xl font-bold text-black">
                        Assignment
                      </h2>
                      <p className="font-orbitron text-sm text-gray-700">
                        Complete this to master the concepts
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white border-2 border-black rounded-xl p-6">
                      <h3 className="font-orbitron text-xl font-bold text-black mb-4 flex items-center gap-2">
                        <span className="text-2xl">🎯</span>
                        What You Need To Do
                      </h3>
                      <div 
                        className="font-orbitron text-gray-800 leading-relaxed text-lg"
                        dangerouslySetInnerHTML={{ 
                          __html: formatContent(section.content, true)
                        }}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white border-2 border-black rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xl">⏱️</span>
                          <h4 className="font-orbitron font-bold text-black">Estimated Time</h4>
                        </div>
                        <p className="font-orbitron text-gray-700">30-45 minutes</p>
                      </div>
                      <div className="bg-white border-2 border-black rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xl">📊</span>
                          <h4 className="font-orbitron font-bold text-black">Difficulty</h4>
                        </div>
                        <p className="font-orbitron text-gray-700">Intermediate</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 px-6 py-4 bg-black text-white rounded-xl font-orbitron font-bold text-lg hover:bg-gray-800 transition-colors"
                      >
                        Start Assignment
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-4 bg-[#c4c4c4] border-2 border-black text-black rounded-xl font-orbitron font-semibold hover:bg-gray-300 transition-colors"
                      >
                        View Instructions
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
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
              {parseContentSections(day.assessment).map((section, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`border-4 border-black rounded-2xl p-8 ${
                    section.type === 'assignment' ? 'bg-yellow-50' :
                    section.type === 'task' ? 'bg-blue-50' :
                    section.type === 'solution' ? 'bg-green-50' :
                    'bg-[#c4c4c4]'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    {section.type === 'assignment' && <span className="text-3xl">📝</span>}
                    {section.type === 'task' && <span className="text-3xl">🎯</span>}
                    {section.type === 'solution' && <span className="text-3xl">✅</span>}
                    <h2 className="font-orbitron text-2xl font-bold text-black">
                      {section.type === 'assignment' ? '📝 Assignment' :
                       section.type === 'task' ? '🎯 Task' :
                       section.type === 'solution' ? '✅ Solution' :
                       '🎯 Assessment'}
                    </h2>
                  </div>
                  
                  <div className="prose prose-lg max-w-none">
                    <div 
                      className="font-orbitron text-gray-700 leading-relaxed text-lg"
                      dangerouslySetInnerHTML={{ 
                        __html: formatContent(section.content, true)
                      }}
                    />
                  </div>
                </motion.div>
              ))}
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
