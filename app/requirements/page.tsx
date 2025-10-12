'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { generateLearningPath } from '@/lib/api';

type FormData = {
  prompt: string;
  currentSkillLevel: string;
  learningDepth: string;
  language: string;
  totalWeeks: number;
  hoursPerDay: number;
  daysPerWeek: number;
  resourcePreferences: string[];
  constraints: string;
};

export default function RequirementsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const router = useRouter();

  const [formData, setFormData] = useState<FormData>({
    prompt: '',
    currentSkillLevel: '',
    learningDepth: '',
    language: '',
    totalWeeks: 0,
    hoursPerDay: 0,
    daysPerWeek: 0,
    resourcePreferences: [],
    constraints: '',
  });

  const tabs = [
    { id: 0, name: 'General Info', icon: '💡' },
    { id: 1, name: 'Schedule', icon: '⏱️' },
    { id: 2, name: 'Resources', icon: '📚' },
  ];

  const handleInputChange = (field: keyof FormData, value: string | string[]) => {
    let processedValue: string | string[] | number = value;
    
    // Convert string values to numbers for numeric fields
    if (field === 'totalWeeks' || field === 'hoursPerDay' || field === 'daysPerWeek') {
      processedValue = value === '' ? 0 : Number(value);
    }
    
    setFormData((prev) => ({ ...prev, [field]: processedValue }));
    // Clear errors when user starts typing
    setErrors([]);
  };

  const validateTab = (tabIndex: number) => {
    const newErrors: string[] = [];

    switch (tabIndex) {
      case 0:
        if (!formData.prompt) newErrors.push('prompt');
        if (!formData.currentSkillLevel) newErrors.push('currentSkillLevel');
        if (!formData.learningDepth) newErrors.push('learningDepth');
        if (!formData.language) newErrors.push('language');
        break;
      case 1:
        if (!formData.totalWeeks || formData.totalWeeks <= 0) newErrors.push('totalWeeks');
        if (!formData.hoursPerDay || formData.hoursPerDay <= 0) newErrors.push('hoursPerDay');
        if (!formData.daysPerWeek || formData.daysPerWeek <= 0) newErrors.push('daysPerWeek');
        break;
      case 2:
        if (formData.resourcePreferences.length === 0) newErrors.push('resourcePreferences');
        break;
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleNext = () => {
    if (validateTab(activeTab)) {
      setActiveTab((prev) => Math.min(prev + 1, 2));
    }
  };

  const handlePrevious = () => {
    setActiveTab((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = async () => {
    // Validate all tabs
    let allValid = true;
    for (let i = 0; i < 3; i++) {
      if (!validateTab(i)) {
        allValid = false;
        setActiveTab(i);
        break;
      }
    }

    if (!allValid) return;

    setLoading(true);
    
    try {
      // Call the learning paths API
      const response = await generateLearningPath({
        prompt: formData.prompt,
        currentSkillLevel: formData.currentSkillLevel,
        learningDepth: formData.learningDepth,
        language: formData.language,
        resourcePreferences: formData.resourcePreferences,
        constraints: formData.constraints,
        totalWeeks: formData.totalWeeks,
        hoursPerDay: formData.hoursPerDay,
        daysPerWeek: formData.daysPerWeek,
      });

      // Store the generated learning path data (you might want to use a context or state management)
      // Navigate to the roadmap list page
      console.log('Learning path generated:', response.data);
      router.push('/roadmap');
    } catch (error: any) {
      console.error('Failed to generate learning path:', error);
      
      // Check if it's a network error (backend not available)
      const errorMessage = error.message?.includes('fetch') || error.message?.includes('Failed to fetch')
        ? 'Backend server is not available. Please ensure the backend server is running at ' + (process.env.NEXT_PUBLIC_API_URL || 'the configured URL')
        : error.message || 'Failed to generate learning path. Please try again.';
      
      alert(errorMessage);
      setErrors([errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleResourceToggle = (resource: string) => {
    setFormData((prev) => {
      const current = prev.resourcePreferences;
      if (current.includes(resource)) {
        return { ...prev, resourcePreferences: current.filter((r) => r !== resource) };
      }
      return { ...prev, resourcePreferences: [...current, resource] };
    });
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-orbitron text-5xl font-extrabold text-black mb-4">
            Build Your Learning Path
          </h1>
          <p className="font-orbitron text-lg text-black">
            Answer a few questions to create your personalized roadmap
          </p>
        </motion.div>

        {/* Error Display */}
        {errors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-100 border-2 border-red-600 rounded-lg"
          >
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div className="font-orbitron text-red-800">
                {errors.map((error, index) => (
                  <div key={index}>{error}</div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Tabs */}
        <div className="bg-[#c4c4c4] border-2 border-black rounded-xl overflow-hidden">
          <div className="flex border-b-2 border-black">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  if (validateTab(activeTab)) {
                    setActiveTab(tab.id);
                  }
                }}
                className={`flex-1 px-6 py-4 font-orbitron font-semibold text-sm transition-all relative ${
                  activeTab === tab.id
                    ? 'text-black bg-[#c4c4c4]'
                    : 'text-black bg-[#c4c4c4] hover:bg-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-black"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Tab 0: General Info */}
                {activeTab === 0 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block font-orbitron font-semibold text-black mb-2">
                        Learning Prompt *
                      </label>
                      <textarea
                        value={formData.prompt}
                        onChange={(e) => handleInputChange('prompt', e.target.value)}
                        rows={4}
                        className={`w-full px-4 py-3 bg-[#c4c4c4] border-2 rounded-lg font-orbitron text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-black transition-all hover:border-black/80 ${
                          errors.includes('prompt') ? 'border-red-600 animate-shake' : 'border-black/60'
                        }`}
                        placeholder="Describe what you want to learn in detail..."
                      />
                    </div>

                    <div>
                      <label className="block font-orbitron font-semibold text-black mb-2">
                        Current Skill Level *
                      </label>
                      <select
                        value={formData.currentSkillLevel}
                        onChange={(e) => handleInputChange('currentSkillLevel', e.target.value)}
                        className={`w-full px-4 py-3 bg-[#c4c4c4] border-2 rounded-lg font-orbitron text-black focus:outline-none focus:ring-2 focus:ring-black transition-all hover:border-black/80 ${
                          errors.includes('currentSkillLevel') ? 'border-red-600 animate-shake' : 'border-black/60'
                        }`}
                      >
                        <option value="">Select level</option>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-orbitron font-semibold text-black mb-2">
                        Learning Depth *
                      </label>
                      <select
                        value={formData.learningDepth}
                        onChange={(e) => handleInputChange('learningDepth', e.target.value)}
                        className={`w-full px-4 py-3 bg-[#c4c4c4] border-2 rounded-lg font-orbitron text-black focus:outline-none focus:ring-2 focus:ring-black transition-all hover:border-black/80 ${
                          errors.includes('learningDepth') ? 'border-red-600 animate-shake' : 'border-black/60'
                        }`}
                      >
                        <option value="">Select depth</option>
                        <option value="surface">Surface Level</option>
                        <option value="moderate">Moderate Understanding</option>
                        <option value="deep">Deep Dive</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-orbitron font-semibold text-black mb-2">
                        Preferred Language *
                      </label>
                      <select
                        value={formData.language}
                        onChange={(e) => handleInputChange('language', e.target.value)}
                        className={`w-full px-4 py-3 bg-[#c4c4c4] border-2 rounded-lg font-orbitron text-black focus:outline-none focus:ring-2 focus:ring-black transition-all hover:border-black/80 ${
                          errors.includes('language') ? 'border-red-600 animate-shake' : 'border-black/60'
                        }`}
                      >
                        <option value="">Select language</option>
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Tab 1: Schedule */}
                {activeTab === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block font-orbitron font-semibold text-black mb-2">
                        Total Weeks *
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="104"
                        value={formData.totalWeeks || ''}
                        onChange={(e) => handleInputChange('totalWeeks', e.target.value)}
                        className={`w-full px-4 py-3 bg-[#c4c4c4] border-2 rounded-lg font-orbitron text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-black transition-all hover:border-black/80 ${
                          errors.includes('totalWeeks') ? 'border-red-600 animate-shake' : 'border-black/60'
                        }`}
                        placeholder="e.g., 24"
                      />
                    </div>

                    <div>
                      <label className="block font-orbitron font-semibold text-black mb-2">
                        Hours per Day *
                      </label>
                      <input
                        type="number"
                        min="0.5"
                        max="24"
                        step="0.5"
                        value={formData.hoursPerDay || ''}
                        onChange={(e) => handleInputChange('hoursPerDay', e.target.value)}
                        className={`w-full px-4 py-3 bg-[#c4c4c4] border-2 rounded-lg font-orbitron text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-black transition-all hover:border-black/80 ${
                          errors.includes('hoursPerDay') ? 'border-red-600 animate-shake' : 'border-black/60'
                        }`}
                        placeholder="e.g., 2"
                      />
                    </div>

                    <div>
                      <label className="block font-orbitron font-semibold text-black mb-2">
                        Days per Week *
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="7"
                        value={formData.daysPerWeek || ''}
                        onChange={(e) => handleInputChange('daysPerWeek', e.target.value)}
                        className={`w-full px-4 py-3 bg-[#c4c4c4] border-2 rounded-lg font-orbitron text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-black transition-all hover:border-black/80 ${
                          errors.includes('daysPerWeek') ? 'border-red-600 animate-shake' : 'border-black/60'
                        }`}
                        placeholder="e.g., 5"
                      />
                    </div>
                  </div>
                )}

                {/* Tab 2: Resources */}
                {activeTab === 2 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block font-orbitron font-semibold text-black mb-3">
                        Resource Preferences * (Select all that apply)
                      </label>
                      <div className={`space-y-3 ${errors.includes('resourcePreferences') ? 'animate-shake' : ''}`}>
                        {[
                          { value: 'video', label: 'Video Tutorials' },
                          { value: 'article', label: 'Articles' },
                          { value: 'tutorial', label: 'Tutorials' },
                          { value: 'documentation', label: 'Documentation' },
                          { value: 'course', label: 'Online Courses' },
                          { value: 'book', label: 'Books' },
                          { value: 'podcast', label: 'Podcasts' },
                          { value: 'interactive', label: 'Interactive Content' },
                          { value: 'other', label: 'Other' },
                        ].map((resource) => (
                          <label
                            key={resource.value}
                            className="flex items-center cursor-pointer group"
                          >
                            <input
                              type="checkbox"
                              checked={formData.resourcePreferences.includes(resource.value)}
                              onChange={() => handleResourceToggle(resource.value)}
                              className="w-5 h-5 border-2 border-black rounded bg-[#c4c4c4] checked:bg-black checked:border-black focus:ring-2 focus:ring-black cursor-pointer"
                            />
                            <span className="ml-3 font-orbitron text-black group-hover:font-semibold transition-all">
                              {resource.label}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block font-orbitron font-semibold text-black mb-2">
                        Constraints (Optional)
                      </label>
                      <textarea
                        value={formData.constraints}
                        onChange={(e) => handleInputChange('constraints', e.target.value)}
                        rows={4}
                        className="w-full px-4 py-3 bg-[#c4c4c4] border-2 border-black/60 rounded-lg font-orbitron text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-black transition-all hover:border-black/80"
                        placeholder="Any time constraints, budget limitations, or specific requirements..."
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t-2 border-black">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePrevious}
                disabled={activeTab === 0}
                className="px-6 py-3 bg-[#c4c4c4] border-2 border-black rounded-lg font-orbitron font-semibold text-black hover:bg-black hover:text-[#c4c4c4] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#c4c4c4] disabled:hover:text-black"
              >
                ← Previous
              </motion.button>

              {activeTab < 2 ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNext}
                  className="px-6 py-3 bg-black border-2 border-black rounded-lg font-orbitron font-semibold text-[#c4c4c4] hover:bg-[#c4c4c4] hover:text-black transition-all"
                >
                  Next →
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSubmit}
                  disabled={loading}
                  className="px-8 py-3 bg-black border-2 border-black rounded-lg font-orbitron font-bold text-[#c4c4c4] hover:bg-[#c4c4c4] hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Generating...
                    </span>
                  ) : (
                    'Generate Roadmap ✨'
                  )}
                </motion.button>
              )}
            </div>
          </div>
        </div>

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 flex justify-center gap-2"
        >
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`h-2 rounded-full transition-all duration-300 ${
                tab.id === activeTab
                  ? 'w-12 bg-black'
                  : tab.id < activeTab
                  ? 'w-8 bg-gray-700'
                  : 'w-8 bg-gray-400'
              }`}
            />
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s;
        }
      `}</style>
    </div>
  );
}

