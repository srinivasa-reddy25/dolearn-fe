/**
 * API utility functions for backend communication
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const AUTH_BASE = `${API_BASE_URL}/api/v1/auth`;

interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

interface UserData {
  data: {
  uid: string;
  email: string;
  name?: string;
  userType?: 'student' | 'admin';
  timezone?: string;
  profile?: Record<string, unknown>;
  preferences?: Record<string, unknown>;
  createdAt?: string;
  updatedAt?: string;
  };
  message: string;
}

/**
 * Helper function to get auth token from Firebase user
 */
const getAuthToken = async (): Promise<string> => {
  const { auth } = await import('./firebase');
  const user = auth.currentUser;
  if (!user) {
    throw new Error('No authenticated user');
  }
  return await user.getIdToken();
};

/**
 * POST /api/v1/auth/register
 * Register a new user with email/password
 */
export const registerUser = async (
  token: string,
  userData: { name?: string; userType?: 'student' | 'admin' }
): Promise<ApiResponse<UserData>> => {
  const response = await fetch(`${AUTH_BASE}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(userData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Registration failed');
  }

  return result;
};

/**
 * POST /api/v1/auth/login
 * Login existing user with email/password
 */
export const loginUser = async (token: string): Promise<ApiResponse<UserData>> => {
  const response = await fetch(`${AUTH_BASE}/login`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Login failed');
  }

  return result;
};

/**
 * POST /api/v1/auth/google
 * Google authentication (creates new user or logs in existing)
 */
export const googleAuth = async (
  token: string,
  userData: { name?: string }
): Promise<ApiResponse<UserData & { isNewUser: boolean }>> => {
  const response = await fetch(`${AUTH_BASE}/google`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(userData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Google authentication failed');
  }

  return result;
};

/**
 * GET /api/v1/auth/user
 * Get current user data
 */
export const getUser = async (token?: string): Promise<ApiResponse<UserData>> => {
  const authToken = token || await getAuthToken();

  const response = await fetch(`${AUTH_BASE}/user`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to fetch user data');
  }

  return result;
};

/**
 * PATCH /api/v1/auth/user
 * Update user data
 */
export const updateUser = async (
  userData: {
    name?: string;
    timezone?: string;
    profile?: Record<string, unknown>;
    preferences?: Record<string, unknown>;
  },
  token?: string
): Promise<ApiResponse<UserData>> => {
  const authToken = token || await getAuthToken();

  const response = await fetch(`${AUTH_BASE}/user`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify(userData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to update user');
  }

  return result;
};

/**
 * DELETE /api/v1/auth/user
 * Delete user account (NOT IMPLEMENTED YET)
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const deleteUser = async (_token?: string): Promise<ApiResponse> => {
  throw new Error('Delete user endpoint not implemented yet');

  // Uncomment when ready to implement:
  /*
  const authToken = _token || await getAuthToken();
  
  const response = await fetch(`${AUTH_BASE}/user`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to delete user');
  }

  return result;
  */
};

// Learning Path Types
export interface LearningPath {
  pathId: string;
  title: string;
  description: string;
  goals: string[];
  skills: string[];
  schedule: {
    totalWeeks: number;
    daysPerWeek: number;
    hoursPerDay: number;
    startDate: string;
    timezone: string;
  };
  progress: {
    completionPercent: number;
    lastActivityId: string | null;
    totalDays: number;
    completedDays: number;
    inProgressDays: number;
    notStartedDays: number;
  };
  generationInput: {
    currentSkillLevel: string;
    learningDepth: string;
    language: string;
  };
  createdAt: string;
  updatedAt: string;
  version: number;
}

export interface Day {
  serialDay: number;
  weekNumber: number;
  dayInWeek: number;
  title: string;
  description: string;
  status: 'not-started' | 'in-progress' | 'completed';
  isLocked?: boolean;
  dateISO?: string;
}

export interface QuizQuestion {
  question: string;
  options: {
    optionId: string;
    text: string;
  }[];
  correctOptionIds: string[];
  explanationMarkdown: string;
  difficulty: string;
  skills: string[];
}

export interface DetailedDay {
  day: number;
  title: string;
  description?: string;
  status: 'not-started' | 'in-progress' | 'completed';
  mainContent: string;
  assessment?: string;
  quiz?: QuizQuestion[];
  capacityMinutes?: number;
  dateISO?: string;
}

export interface Week {
  number: number;
  title: string;
  description: string;
  numberOfDays: number;
  daysCompleted: number;
}

export interface LearningPathOverview {
  pathId: string;
  title: string;
  description: string;
  goals: string[];
  skills: string[];
  schedule: {
    totalWeeks: number;
    daysPerWeek: number;
    hoursPerDay: number;
    startDate: string;
    timezone: string;
  };
  progress: {
    completionPercent: number;
    lastActivityId: string | null;
    totalDays: number;
    completedDays: number;
  };
  weeks: Week[];
  createdAt: string;
  updatedAt: string;
}

/**
 * POST /api/v1/learning-paths/generate
 * Generate a personalized learning path
 */
export const generateLearningPath = async (
  learningPathData: {
    prompt: string;
    currentSkillLevel: string;
    learningDepth: string;
    language: string;
    resourcePreferences: string[];
    constraints: string;
    totalWeeks: number;
    hoursPerDay: number;
    daysPerWeek: number;
  },
  token?: string
): Promise<ApiResponse<LearningPath>> => {
  const authToken = token || await getAuthToken();

  const response = await fetch(`${API_BASE_URL}/api/v1/learning-paths/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify(learningPathData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to generate learning path');
  }

  return result;
};

/**
 * GET /api/v1/learning-paths
 * Get all learning paths for the authenticated user
 */
export const getAllLearningPaths = async (token?: string): Promise<ApiResponse<{ count: number; learningPaths: LearningPath[] }>> => {
  const authToken = token || await getAuthToken();

  const response = await fetch(`${API_BASE_URL}/api/v1/learning-paths`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to fetch learning paths');
  }

  return result;
};

/**
 * GET /api/v1/learning-paths/:pathId/days
 * Get all days from a learning path in serial order
 */
export const getAllDays = async (pathId: string, token?: string): Promise<ApiResponse<{ pathId: string; pathTitle: string; totalDays: number; days: Day[] }>> => {
  const authToken = token || await getAuthToken();

  const response = await fetch(`${API_BASE_URL}/api/v1/learning-paths/${pathId}/days`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to fetch days');
  }

  return result;
};

/**
 * GET /api/v1/learning-paths/:pathId/days/:weekNumber/:dayNumber
 * Get detailed information for a specific day
 */
export const getDetailedDay = async (
  pathId: string,
  weekNumber: number,
  dayNumber: number,
  token?: string
): Promise<ApiResponse<{
  pathId: string;
  pathTitle: string;
  weekNumber: number;
  weekTitle: string;
  weekDescription: string;
  serialDay: number;
  day: DetailedDay;
}>> => {
  const authToken = token || await getAuthToken();

  const response = await fetch(`${API_BASE_URL}/api/v1/learning-paths/${pathId}/days/${weekNumber}/${dayNumber}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to fetch day details');
  }

  return result;
};

/**
 * GET /api/v1/learning-paths/:pathId/overview
 * Get learning path overview with weeks and progress
 */
export const getLearningPathOverview = async (pathId: string, token?: string): Promise<ApiResponse<LearningPathOverview>> => {
  const authToken = token || await getAuthToken();

  const response = await fetch(`${API_BASE_URL}/api/v1/learning-paths/${pathId}/overview`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to fetch learning path overview');
  }

  return result;
};

/**
 * PATCH /api/v1/learning-paths/:pathId/days/:weekNumber/:dayNumber/status
 * Update day completion status
 */
export const updateDayStatus = async (
  pathId: string,
  weekNumber: number,
  dayNumber: number,
  status: 'not-started' | 'in-progress' | 'completed',
  token?: string
): Promise<ApiResponse> => {
  const authToken = token || await getAuthToken();

  const response = await fetch(`${API_BASE_URL}/api/v1/learning-paths/${pathId}/days/${weekNumber}/${dayNumber}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify({ status }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to update day status');
  }

  return result;
};

// Featured Learning Paths Types
export interface FeaturedPath {
  _id: string;
  title: string;
  description: string;
  goals: string[];
  skills: string[];
  schedule: {
    totalWeeks: number;
    daysPerWeek: number;
    hoursPerDay: number;
  };
  isAdded: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * GET /api/v1/learning-paths/featured
 * Get all featured learning paths
 */
export const getFeaturedPaths = async (token?: string): Promise<ApiResponse<{ featuredPaths: FeaturedPath[]; totalCount: number }>> => {
  const authToken = token || await getAuthToken();

  const response = await fetch(`${API_BASE_URL}/api/v1/learning-paths/featured`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to fetch featured paths');
  }

  return result;
};

/**
 * POST /api/v1/learning-paths/featured/:pathId/add
 * Add a featured learning path to user's collection
 */
export const addFeaturedPath = async (
  pathId: string,
  token?: string
): Promise<ApiResponse<{
  pathId: string;
  title: string;
  description: string;
  originalPathId: string;
}>> => {
  const authToken = token || await getAuthToken();

  const response = await fetch(`${API_BASE_URL}/api/v1/learning-paths/featured/${pathId}/add`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || result.message || 'Failed to add featured path');
  }

  return result;
};

export type { ApiResponse, UserData };

