import { useState, useEffect } from 'react';
import { authService, userService } from '@/lib/services';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authService.isAuthenticated()) {
      const currentUser = authService.getUser();
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const refreshUser = async () => {
    try {
      if (!user?.id) return;
      
      const updatedUser = await userService.getUser({ id: user.id });
      setUser(updatedUser);
      
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (error) {
      console.error('Error to update user data:', error);
    }
  };

  return {
    user,
    loading,
    isAuthenticated: !!user,
    logout,
    refreshUser,
  };
}