import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  pin?: string;
  enrolledCourses: number[]; // Array of Course IDs
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (userData: User) => void;
  logout: () => void;
  enrollInCourse: (courseId: number) => void;
  isAuthenticated: boolean;
  checkEnrollment: (courseId: number) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize auth state from local storage on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('ria_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user data from storage", error);
      localStorage.removeItem('ria_user');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('ria_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ria_user');
    // Optional: Clear any other session data
  };

  const enrollInCourse = (courseId: number) => {
    if (user) {
      // Prevent duplicate enrollment logic
      if (user.enrolledCourses.includes(courseId)) return;

      const updatedUser = {
        ...user,
        enrolledCourses: [...user.enrolledCourses, courseId]
      };
      setUser(updatedUser);
      localStorage.setItem('ria_user', JSON.stringify(updatedUser));
    }
  };

  const checkEnrollment = (courseId: number): boolean => {
    return user?.enrolledCourses.includes(courseId) || false;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      login, 
      logout, 
      enrollInCourse, 
      isAuthenticated: !!user,
      checkEnrollment
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};