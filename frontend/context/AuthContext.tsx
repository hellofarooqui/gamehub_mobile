import { ReactNode, useEffect } from "react";
import { createContext, useContext, useState } from "react";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

import type { AuthContextType } from "@/types/authContext";

const server = "https://tournament-tracker-jku4.onrender.com";




export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AuthProvider = ({ children } : {children : ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Check for token in AsyncStorage on first mount
  const getTokenFromStorage = async () => {
    try {
      const storedToken = await AsyncStorage.getItem("token");
      if (storedToken) {
        setToken(storedToken);
        await fetchUserData(storedToken);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Error retrieving token from storage:", error);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    getTokenFromStorage();
    
    // Return cleanup function (even if empty) to avoid the destroy error
    return () => {
      // Cleanup if needed
    };
  }, []);

  // Remove the second useEffect that calls fetchUserData when token changes
  // since getTokenFromStorage already calls it

  const fetchUserData = async (authToken : string) => {
    setAuthLoading(true);
    try {
      const response = await axios.get(`${server}/api/auth`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });
      const data = response.data;
      setUser(data);
    } catch (error : any) {
      console.error("Error fetching user data:", error?.response?.status);
      
      // Check if error response exists before accessing status
      if (error.response?.status === 400 || error.response?.status === 401) {
        // Use AsyncStorage instead of localStorage
        await AsyncStorage.removeItem("token");
        setToken(null);
        setUser(null);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const login = async (newToken : string) => {
    try {
      setToken(newToken);
      // Use AsyncStorage instead of localStorage
      await AsyncStorage.setItem("token", newToken);
      await fetchUserData(newToken);
    } catch (error) {
      console.error("Error during login:", error);
    }
  };

  const logout = async () => {
    try {
      setToken(null);
      setUser(null);
      // Use AsyncStorage instead of localStorage
      await AsyncStorage.removeItem("token");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  const value = {
    login,
    logout,
    token,
    user,
    authLoading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthProvider;