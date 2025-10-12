'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/authProvider';
import { useEffect } from 'react';

export default function Home() {
  const router = useRouter();
  const { user, loading } = useAuth();

  // Redirect to dashboard if user is logged in
  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#c4c4c4] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#000000] border-t-transparent"></div>
      </div>
    );
  }

  // Show landing page only if user is not logged in
  if (user) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen bg-[#c4c4c4] text-[#000000]" style={{ fontFamily: 'var(--font-orbitron)' }}>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Navigation */}
        <nav className="relative z-10 bg-[#cacaca] border-b-2 border-[#000000]">
          <div className="container mx-auto px-6 py-6 flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-[#000000] border-2 border-[#000000] flex items-center justify-center">
                <span className="font-bold text-[0.9rem] text-[#c4c4c4]">PA</span>
              </div>
              <span className="font-bold text-[0.9rem] text-[#000000]" style={{ fontWeight: 700 }}>
                Pathly AI
              </span>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => router.push('/signin')}
              className="px-6 py-2 bg-[#c4c4c4] text-[#000000] border-2 border-[#000000] hover:bg-[#000000] hover:text-[#c4c4c4] transition-all duration-200"
              style={{ fontWeight: 600, fontSize: '1.1rem' }}
            >
              Sign In
            </motion.button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[3.5rem] lg:text-[4rem] text-[#000000] mb-6"
              style={{ fontWeight: 800, lineHeight: 1.2 }}
            >
              Your Personalized Learning Journey
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl lg:text-2xl text-[#000000] mb-10"
              style={{ fontWeight: 500 }}
            >
              AI-powered custom learning paths tailored to your goals, skills, and pace
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button
                onClick={() => router.push('/signin')}
                className="px-8 py-4 bg-[#c4c4c4] text-[#000000] border-2 border-[#000000] hover:bg-[#000000] hover:text-[#c4c4c4] transition-all duration-200"
                style={{ fontWeight: 600, fontSize: '1.1rem' }}
              >
                Get Started Free
              </button>
              <button
                onClick={() => {
                  const featuresSection = document.getElementById('features');
                  featuresSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-[#c4c4c4] text-[#000000] border-2 border-[#000000] hover:bg-[#000000] hover:text-[#c4c4c4] transition-all duration-200"
                style={{ fontWeight: 600, fontSize: '1.1rem' }}
              >
                Learn More
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="relative z-10 container mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[3.5rem] text-[#000000] text-center mb-16"
          style={{ fontWeight: 800 }}
        >
          Why Choose Pathly AI?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: (
                <svg className="w-8 h-8 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              ),
              title: 'AI-Powered Roadmaps',
              description: 'Get personalized learning paths generated by advanced AI based on your goals and current skills'
            },
            {
              icon: (
                <svg className="w-8 h-8 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              ),
              title: 'Track Your Progress',
              description: 'Monitor your learning journey with detailed analytics and milestone tracking'
            },
            {
              icon: (
                <svg className="w-8 h-8 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: 'Flexible Learning',
              description: 'Learn at your own pace with adaptive content that adjusts to your schedule'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-[#c4c4c4] border-2 border-[#000000] p-8 hover:bg-[#000000] hover:text-[#c4c4c4] transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-[#c4c4c4] group-hover:bg-[#c4c4c4] border-2 border-[#000000] flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl text-[#000000] group-hover:text-[#c4c4c4] mb-4" style={{ fontWeight: 700 }}>
                {feature.title}
              </h3>
              <p className="text-[#000000] group-hover:text-[#a0a0a0]" style={{ fontWeight: 500 }}>
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#c4c4c4] border-2 border-[#000000] p-12 text-center"
        >
          <h2 className="text-[3.5rem] text-[#000000] mb-6" style={{ fontWeight: 800 }}>
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-[#000000] mb-8" style={{ fontWeight: 500 }}>
            Join thousands of learners achieving their goals with Pathly AI
          </p>
          <button
            onClick={() => router.push('/signin')}
            className="px-10 py-4 bg-[#c4c4c4] text-[#000000] border-2 border-[#000000] hover:bg-[#000000] hover:text-[#c4c4c4] transition-all duration-200"
            style={{ fontWeight: 600, fontSize: '1.1rem' }}
          >
            Get Started Now
          </button>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 bg-[#000000] border-t-2 border-[#000000] mt-20">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="text-[#c4c4c4] mb-4" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                Pathly AI
              </h3>
              <p className="text-[#a0a0a0]" style={{ fontWeight: 600 }}>
                Personalized learning paths powered by AI
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-[#c4c4c4] mb-4" style={{ fontWeight: 700 }}>Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#features" className="text-[#a0a0a0] hover:text-[#000000] transition-colors" style={{ fontWeight: 600 }}>
                    Features
                  </a>
                </li>
                <li>
                  <button onClick={() => router.push('/signin')} className="text-[#a0a0a0] hover:text-[#000000] transition-colors" style={{ fontWeight: 600 }}>
                    Sign In
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[#c4c4c4] mb-4" style={{ fontWeight: 700 }}>Connect</h4>
              <p className="text-[#a0a0a0]" style={{ fontWeight: 600 }}>
                Start your learning journey today
              </p>
            </div>
          </div>

          <div className="border-t border-[#a0a0a0] pt-6">
            <p className="text-center text-[#c4c4c4]" style={{ fontWeight: 600 }}>
              © 2025 Pathly AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
