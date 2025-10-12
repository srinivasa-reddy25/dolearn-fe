'use client';

import {
  createContext,
  useEffect,
  useState,
  useContext,
  ReactNode,
} from 'react';

import { useRouter } from 'next/navigation';

import { auth, provider } from './firebase';

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (displayName: string, email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  getUserProfile: () => Promise<unknown>;
  updateUserProfile: (userData: {
    name?: string;
    timezone?: string;
    profile?: Record<string, unknown>;
    preferences?: Record<string, unknown>;
  }) => Promise<unknown>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

interface AuthProviderProps {
  children: ReactNode;
}

// Util: store auth token in cookie
const storeAuthCookie = (token: string) => {
  document.cookie = `auth=${token}; path=/; max-age=3600; SameSite=Strict; Secure`;
};

const clearAuthCookie = () => {
  document.cookie = 'auth=; path=/; max-age=0; SameSite=Strict; Secure';
};

function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const syncWithBackend = async (firebaseUser: User, endpoint: 'login' | 'register') => {
    console.log('second step, syncing with backend : ', firebaseUser);
    const token = await firebaseUser.getIdToken();

    const metadata = {
      name: firebaseUser.displayName,
    };

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(metadata),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error(`Backend ${endpoint} error:`, result);
        throw new Error(result.error || result.message || 'Failed to sync with backend');
      }

      console.log(`Backend ${endpoint} success:`, result);

      return result;
    } catch (err) {
      console.error(`Backend ${endpoint} error:`, err);
      throw err;
    }
  };

  const loginWithGoogle = async (): Promise<void> => {
    try {
      console.log('Starting Google sign-in process');
      const result = await signInWithPopup(auth, provider);
      console.log('Google sign-in successful:', result.user.email);

      const token = await result.user.getIdToken();

      const userData = {
        name: result.user.displayName,
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/google`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error('Google auth backend error:', data);
        throw new Error(data.error || data.message || 'Failed to authenticate with Google');
      }

      storeAuthCookie(token);

      router.push('/dashboard');
    } catch (error) {
      console.error('Google login error:', error);
      throw error;
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        try {
          const token = await firebaseUser.getIdToken();
          storeAuthCookie(token);
        } catch (error) {
          console.error('Error getting token:', error);
        }
      } else {
        clearAuthCookie();
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const token = await userCredential.user.getIdToken();
      storeAuthCookie(token);
      await syncWithBackend(userCredential.user, 'login');
      router.push('/dashboard');
    } catch (error) {
      console.log('Login error:', error);
      throw error;
    }
  };

  const register = async (displayName: string, email: string, password: string): Promise<void> => {
    if (!/\S+@\S+\.\S+/.test(email)) {
      throw new Error('Invalid email format');
    }

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log('first step done, user created: ', userCredential);

    await updateProfile(userCredential.user, { displayName });

    const token = await userCredential.user.getIdToken();
    storeAuthCookie(token);

    await syncWithBackend(userCredential.user, 'register');

    router.push('/dashboard');
  };

  const logout = (): void => {
    console.log('Logging out user:', user?.email);
    try {
      clearAuthCookie();
      signOut(auth);
      console.log('User logged out successfully');
      router.push('/signin');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const getUserProfile = async () => {
    if (!user) {
      throw new Error('No user logged in');
    }

    try {
      const token = await user.getIdToken();
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/user`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('Get user profile error:', result);
        throw new Error(result.error || result.message || 'Failed to fetch user profile');
      }

      console.log('User profile fetched:', result);
      return result;
    } catch (err) {
      console.error('Get user profile error:', err);
      throw err;
    }
  };

  const updateUserProfile = async (userData: {
    name?: string;
    timezone?: string;
    profile?: Record<string, unknown>;
    preferences?: Record<string, unknown>;
  }) => {
    if (!user) {
      throw new Error('No user logged in');
    }

    try {
      const token = await user.getIdToken();
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/user`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(userData),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('Update user profile error:', result);
        throw new Error(result.error || result.message || 'Failed to update user profile');
      }

      console.log('User profile updated:', result);
      return result;
    } catch (err) {
      console.error('Update user profile error:', err);
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        loginWithGoogle,
        logout,
        getUserProfile,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider };

// Custom hook to use the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

