'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getFeaturedPaths, addFeaturedPath, FeaturedPath, getUser, UserData } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/lib/authProvider';

export default function DashboardPage() {
  const router = useRouter();
  const { user: firebaseUser, loading: authLoading } = useAuth();
  const [user, setUser] = useState<UserData | null>(null);
  const [userLoading, setUserLoading] = useState(true);
  const [featuredPaths, setFeaturedPaths] = useState<FeaturedPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addingPathId, setAddingPathId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    // Only fetch data when auth is ready and user is authenticated
    if (!authLoading && firebaseUser) {
      fetchUserData();
      fetchFeaturedPaths();
    } else if (!authLoading && !firebaseUser) {
      // If auth is done loading but no user, stop loading states
      setUserLoading(false);
      setLoading(false);
    }
  }, [authLoading, firebaseUser]);

  // Auto-hide toast after 5 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const fetchUserData = async () => {
    try {
      setUserLoading(true);
      const response = await getUser();
      setUser(response.data || null);
    } catch (err) {
      console.error('Failed to load user data:', err);
      // Don't show error for user data as it's not critical
    } finally {
      setUserLoading(false);
    }
  };

  const fetchFeaturedPaths = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getFeaturedPaths();
      setFeaturedPaths(response.data?.featuredPaths || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load featured paths');
    } finally {
      setLoading(false);
    }
  };

  const handleAddPath = async (pathId: string) => {
    try {
      setAddingPathId(pathId);
      const response = await addFeaturedPath(pathId);

      // Update local state to mark path as added
      setFeaturedPaths(prev =>
        prev.map(path =>
          path._id === pathId ? { ...path, isAdded: true } : path
        )
      );

      // Show success toast
      setToast({
        message: `${response.data?.title || 'Learning path'} added successfully!`,
        type: 'success'
      });

      // Optionally navigate to the new path after a short delay
      setTimeout(() => {
        if (response.data?.pathId) {
          router.push(`/roadmap/${response.data.pathId}`);
        }
      }, 1500);
    } catch (err) {
      setToast({
        message: err instanceof Error ? err.message : 'Failed to add path',
        type: 'error'
      });
    } finally {
      setAddingPathId(null);
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-8 p-4 pt-0">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-5">
          <div
            className={`px-6 py-4 rounded-lg shadow-lg ${toast.type === 'success'
              ? 'bg-green-600 text-white'
              : 'bg-red-600 text-white'
              }`}
          >
            <p className="font-medium">{toast.message}</p>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-background p-8 border">
        {userLoading ? (
          <>
            <Skeleton className="h-9 w-96 mb-2" />
            <Skeleton className="h-6 w-full max-w-2xl" />
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-2">
              {user?.data.name ? `Welcome back, ${user.data.name}!` : 'Welcome to Your Learning Dashboard'}
            </h1>
            <p className="text-muted-foreground text-lg">
              {user?.data.email ? (
                <>
                  Logged in as <span className="font-medium text-foreground">{user.data.email}</span> •
                  {user.data.userType && (
                    <span className="ml-1 capitalize">{user.data.userType} Account</span>
                  )}
                </>
              ) : (
                'Explore curated learning paths and start your journey to master new skills'
              )}
            </p>
          </>
        )}
      </div>

      {/* Featured Learning Paths Section */}
      <div>
        <div className="mb-6 flex items-center gap-3">
          <span className="text-3xl">⭐</span>
          <h2 className="text-2xl font-bold">Featured Roadmaps</h2>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border rounded-xl p-6 space-y-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-16" />
                </div>
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="border border-destructive/50 rounded-xl p-8 text-center">
            <p className="text-destructive mb-4">{error}</p>
            <Button onClick={fetchFeaturedPaths} variant="outline">
              Try Again
            </Button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && featuredPaths.length === 0 && (
          <div className="border rounded-xl p-12 text-center">
            <p className="text-muted-foreground text-lg mb-2">No featured paths available</p>
            <p className="text-sm text-muted-foreground">Check back later for new learning paths</p>
          </div>
        )}

        {/* Featured Paths Grid */}
        {!loading && !error && featuredPaths.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredPaths.map((path) => {
              // Calculate total days and determine level
              const totalDays = path.schedule.totalWeeks * path.schedule.daysPerWeek;
              const determineLevel = () => {
                if (path.schedule.totalWeeks >= 12) return 'Advanced';
                if (path.schedule.totalWeeks >= 6) return 'Intermediate';
                return 'Beginner';
              };
              const level = determineLevel();

              // Get icon based on first skill
              const getIconColor = (skill: string) => {
                const skillLower = skill.toLowerCase();
                if (skillLower.includes('react') || skillLower.includes('node')) return 'bg-purple-600';
                if (skillLower.includes('python')) return 'bg-blue-600';
                if (skillLower.includes('java')) return 'bg-red-600';
                if (skillLower.includes('data')) return 'bg-green-600';
                if (skillLower.includes('web')) return 'bg-indigo-600';
                return 'bg-gray-600';
              };

              return (
                <div
                  key={path._id}
                  className="border-2 border-black rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    {/* Header with Icon */}
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-lg ${getIconColor(path.skills[0] || '')} flex items-center justify-center flex-shrink-0`}>
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
                          {path.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground line-clamp-3 min-h-[3.6rem]">
                      {path.description}
                    </p>

                    {/* Info Boxes */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="border-2 border-black rounded-lg p-3 text-center bg-background">
                        <div className="text-xs text-muted-foreground mb-1">Duration</div>
                        <div className="font-bold text-foreground">
                          {path.schedule.totalWeeks}
                        </div>
                        <div className="text-xs text-muted-foreground">weeks</div>
                      </div>
                      <div className="border-2 border-black rounded-lg p-3 text-center bg-background">
                        <div className="text-xs text-muted-foreground mb-1">Days</div>
                        <div className="font-bold text-foreground">
                          {totalDays}
                        </div>
                      </div>
                      <div className="border-2 border-black rounded-lg p-3 text-center bg-background">
                        <div className="text-xs text-muted-foreground mb-1">Level</div>
                        <div className="font-bold text-foreground text-xs">
                          {level}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Add Button */}
                  <div className="px-6 pb-6">
                    <Button
                      onClick={() => handleAddPath(path._id)}
                      disabled={path.isAdded || addingPathId === path._id}
                      className="w-full bg-black text-white hover:bg-gray-800 disabled:bg-gray-400 disabled:text-gray-600 border-0 rounded-lg h-12 font-semibold text-sm"
                    >
                      {addingPathId === path._id ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg
                            className="animate-spin h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Adding...
                        </span>
                      ) : path.isAdded ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Already Added
                        </span>
                      ) : (
                        '+ Add to My Paths'
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
