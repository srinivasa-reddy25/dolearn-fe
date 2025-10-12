'use client';

import { useState, FormEvent } from 'react';
import { useAuth } from '@/lib/authProvider';
import { motion, AnimatePresence } from 'framer-motion';

export default function SignInPage() {
  const { login, register, loginWithGoogle } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleEmailSignIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignUp) {
        if (!name.trim()) {
          setError('Name is required for sign up');
          setLoading(false);
          return;
        }
        await register(name, email, password);
      } else {
        await login(email, password);
      }
    } catch (err: unknown) {
      console.error(`${isSignUp ? 'Registration' : 'Login'} error:`, err);
      setError(err instanceof Error ? err.message : `Failed to ${isSignUp ? 'sign up' : 'sign in'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);

    try {
      await loginWithGoogle();
    } catch (err: unknown) {
      console.error('Google login error:', err);
      setError(err instanceof Error ? err.message : 'Failed to sign in with Google');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError(''); // Clear any errors when switching modes
  };

  return (
    <div className="min-h-screen bg-[#c4c4c4] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-6xl"
      >
        <div className="bg-[#c4c4c4] border-2 border-black rounded-3xl overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row min-h-[600px]">
            {/* Form Section - Changes position based on mode */}
            <motion.div
              key={isSignUp ? 'signup-form' : 'signin-form'}
              initial={{ x: isSignUp ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isSignUp ? '-100%' : '100%' }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 30,
                duration: 0.6 
              }}
              className={`w-full md:w-1/2 bg-[#c4c4c4] p-12 flex flex-col justify-center ${
                isSignUp ? 'md:order-2' : 'md:order-1'
              }`}
            >
              <div className="max-w-md mx-auto w-full">
                {/* Logo */}
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-black rounded-lg mr-3 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-[#c4c4c4]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <h1 className="font-orbitron text-2xl font-bold text-black">
                    Custom Path AI
                  </h1>
                </div>

                {/* Animated Title */}
                <motion.h2
                  key={`title-${isSignUp}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="font-orbitron text-3xl font-extrabold text-black mb-2 text-center"
                >
                  {isSignUp ? 'Create Account' : 'Sign in to Custom Path AI'}
                </motion.h2>

                {/* Google Sign In Button */}
                <motion.div
                  key={`google-signin-${isSignUp}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  className="mb-6"
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleGoogleSignIn}
                    disabled={loading}
                    className="w-full px-6 py-4 bg-[#c4c4c4] border-2 border-black rounded-lg font-orbitron font-semibold text-black hover:bg-black hover:text-[#c4c4c4] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Google
                  </motion.button>
                </motion.div>

                {/* Animated Divider */}
                <motion.div
                  key={`divider-${isSignUp}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="relative mb-6"
                >
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-black"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-[#c4c4c4] text-black font-orbitron font-medium">
                      {isSignUp ? 'or use your email for registration:' : 'or use your email account:'}
                    </span>
                  </div>
                </motion.div>

                {/* Form */}
                <motion.form
                  key={`form-${isSignUp}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  onSubmit={handleEmailSignIn}
                  className="space-y-4"
                >
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-black text-[#c4c4c4] p-3 rounded-lg text-sm font-orbitron"
                    >
                      {error}
                    </motion.div>
                  )}

                  <AnimatePresence mode="wait">
                    {isSignUp && (
                      <motion.div
                        key="name-field"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="relative overflow-hidden"
                      >
                        <input
                          type="text"
                          placeholder="Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-12 pr-4 py-3 bg-[#c4c4c4] border-2 border-black rounded-lg font-orbitron text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-black transition-all"
                        />
                        <svg
                          className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="relative">
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="Email"
                      className="w-full pl-12 pr-4 py-3 bg-[#c4c4c4] border-2 border-black rounded-lg font-orbitron text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-black transition-all"
                    />
                    <svg
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  <div className="relative">
                    <input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="Password"
                      className="w-full pl-12 pr-4 py-3 bg-[#c4c4c4] border-2 border-black rounded-lg font-orbitron text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-black transition-all"
                    />
                    <svg
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>

                  <AnimatePresence>
                    {!isSignUp && (
                      <motion.div
                        key="forgot-password"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-left overflow-hidden"
                      >
                        <button
                          type="button"
                          className="text-black font-orbitron text-sm hover:underline"
                        >
                          Forgot your password?
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className="w-full px-6 py-4 bg-[#c4c4c4] border-2 border-black rounded-lg font-orbitron font-bold text-black hover:bg-black hover:text-[#c4c4c4] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                  >
                    {loading ? 'Loading...' : (isSignUp ? 'SIGN UP' : 'SIGN IN')}
                  </motion.button>
                </motion.form>
              </div>
            </motion.div>

            {/* Welcome Message Section - Changes position based on mode */}
            <motion.div
              key={isSignUp ? 'signin-welcome' : 'signup-welcome'}
              initial={{ x: isSignUp ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isSignUp ? '100%' : '-100%' }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 30,
                duration: 0.6 
              }}
              className={`w-full md:w-1/2 bg-black p-12 flex flex-col justify-center relative overflow-hidden ${
                isSignUp ? 'md:order-1' : 'md:order-2'
              }`}
            >
              {/* Decorative Background Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#c4c4c4] rounded-full -mr-16 -mt-16 opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#c4c4c4] rounded-full -ml-12 -mb-12 opacity-20"></div>
              <div className="absolute top-1/2 right-8 w-16 h-16 border-2 border-[#c4c4c4] rounded-full opacity-30"></div>
              
              <div className="relative z-10 text-center">
                <motion.h2
                  key={`welcome-title-${isSignUp}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="font-orbitron text-4xl font-extrabold text-[#c4c4c4] mb-6"
                >
                  {isSignUp ? 'Welcome Back!' : 'Hello, Friend!'}
                </motion.h2>
                
                <motion.p
                  key={`welcome-text-${isSignUp}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  className="font-orbitron text-lg text-[#c4c4c4] mb-8"
                >
                  {isSignUp 
                    ? 'To keep connected with us please login with your personal info'
                    : 'Enter your personal details and start journey with us'
                  }
                </motion.p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleMode}
                  className="px-8 py-4 bg-transparent border-2 border-[#c4c4c4] text-[#c4c4c4] rounded-lg font-orbitron font-bold hover:bg-[#c4c4c4] hover:text-black transition-all duration-300"
                >
                  {isSignUp ? 'SIGN IN' : 'SIGN UP'}
                </motion.button>
              </div>

              {/* Expand Icon */}
              <div className="absolute bottom-4 right-4">
                <svg
                  className="w-6 h-6 text-[#c4c4c4] opacity-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                  />
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

