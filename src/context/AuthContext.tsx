import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface AadhaarData {
  maskedNumber: string;
  dob: string;
  gender: string;
  state: string;
  pincode: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  mobile?: string;
  role: 'admin' | 'user';
  avatar?: string;
  createdAt?: string;
  isVerified?: boolean;
  aadhaarVerified?: boolean;
  aadhaarData?: AadhaarData;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (userData: User) => void;
  loginWithCredentials: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  register: (name: string, email: string, mobile: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for testing (in production, this comes from backend)
const DEMO_USERS: { [key: string]: { password: string; user: User } } = {
  'admin@jansahayak.in': {
    password: 'admin123',
    user: {
      id: 'admin-001',
      name: 'Admin User',
      email: 'admin@jansahayak.in',
      mobile: '9999999999',
      role: 'admin',
      isVerified: true,
      createdAt: new Date().toISOString()
    }
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for saved session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('jansahayak_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('jansahayak_user');
      }
    }
    setLoading(false);
  }, []);

  // Direct login with user object (for Aadhaar verification flow)
  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('jansahayak_user', JSON.stringify(userData));
  };

  // Login with email and password
  const loginWithCredentials = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    setLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check demo users first (admin)
    const demoUser = DEMO_USERS[email.toLowerCase()];
    if (demoUser && demoUser.password === password) {
      setUser(demoUser.user);
      localStorage.setItem('jansahayak_user', JSON.stringify(demoUser.user));
      setLoading(false);
      return { success: true, message: 'Login successful!' };
    }
    
    // Check localStorage for registered users
    const registeredUsers = JSON.parse(localStorage.getItem('jansahayak_registered_users') || '{}');
    const registeredUser = registeredUsers[email.toLowerCase()];
    if (registeredUser && registeredUser.password === password) {
      setUser(registeredUser.user);
      localStorage.setItem('jansahayak_user', JSON.stringify(registeredUser.user));
      setLoading(false);
      return { success: true, message: 'Login successful!' };
    }
    
    setLoading(false);
    return { success: false, message: 'Invalid email or password' };
  };

  const register = async (name: string, email: string, mobile: string, password: string): Promise<{ success: boolean; message: string }> => {
    setLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if email already exists
    if (DEMO_USERS[email.toLowerCase()]) {
      setLoading(false);
      return { success: false, message: 'Email already registered' };
    }
    
    const registeredUsers = JSON.parse(localStorage.getItem('jansahayak_registered_users') || '{}');
    if (registeredUsers[email.toLowerCase()]) {
      setLoading(false);
      return { success: false, message: 'Email already registered' };
    }
    
    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email: email.toLowerCase(),
      mobile,
      role: 'user',
      isVerified: false,
      createdAt: new Date().toISOString()
    };
    
    // Save to localStorage
    registeredUsers[email.toLowerCase()] = {
      password,
      user: newUser
    };
    localStorage.setItem('jansahayak_registered_users', JSON.stringify(registeredUsers));
    
    setLoading(false);
    return { success: true, message: 'Registration successful!' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('jansahayak_user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      login,
      loginWithCredentials,
      register,
      logout,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
