import React, { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';

interface User {
  email: string;
  id: string;
}

interface AuthContextType {
  currentUser: User | null;
  isAdmin: boolean;
  signup: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Static admin credentials
  const ADMIN_EMAIL = 'admin@shopverse.com';
  const isAdmin = currentUser?.email === ADMIN_EMAIL;

  // Get users from localStorage
  const getStoredUsers = () => {
    const users = localStorage.getItem('shopverse_users');
    return users ? JSON.parse(users) : [];
  };

  // Store users in localStorage
  const storeUsers = (users: any[]) => {
    localStorage.setItem('shopverse_users', JSON.stringify(users));
  };

  const signup = async (email: string, password: string) => {
    try {
      const users = getStoredUsers();
      const existingUser = users.find((user: any) => user.email === email);
      
      if (existingUser) {
        throw new Error('User already exists');
      }

      const newUser = {
        id: Date.now().toString(),
        email,
        password
      };

      users.push(newUser);
      storeUsers(users);
      
      toast.success('Account created successfully!');
    } catch (error: any) {
      toast.error(error.message);
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const users = getStoredUsers();
      const user = users.find((u: any) => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Invalid email or password');
      }

      const currentUser = { email: user.email, id: user.id };
      setCurrentUser(currentUser);
      localStorage.setItem('shopverse_current_user', JSON.stringify(currentUser));
      
      toast.success('Logged in successfully!');
    } catch (error: any) {
      toast.error(error.message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      setCurrentUser(null);
      localStorage.removeItem('shopverse_current_user');
      toast.success('Logged out successfully!');
    } catch (error: any) {
      toast.error(error.message);
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      const users = getStoredUsers();
      const user = users.find((u: any) => u.email === email);
      
      if (!user) {
        throw new Error('User not found');
      }

      // In a real app, this would send an actual email
      toast.success('Password reset email sent! (This is a demo - check console)');
      console.log(`Password reset link for ${email}: This would be sent via email in a real application`);
    } catch (error: any) {
      toast.error(error.message);
      throw error;
    }
  };

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('shopverse_current_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const value = {
    currentUser,
    isAdmin,
    signup,
    login,
    logout,
    resetPassword,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
