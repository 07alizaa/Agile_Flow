import { Sidebar } from '../Dashboard/Sidebar';
import { useAuth } from '../../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../../api/axios';

export const DashboardLayout = ({ children }) => {
  const { user, loading } = useAuth();
  const [boards, setBoards] = useState([]);

  useEffect(() => {
    if (user) {
      fetchBoards();
    }
  }, [user]);

  const fetchBoards = async () => {
    try {
      const response = await API.get('/boards');
      setBoards(response.data.data);
    } catch (error) {
      console.error('Failed to fetch boards for sidebar', error);
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-white">
      <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!user) return <Navigate to="/login" />;

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar boards={boards} onCreateBoard={null} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};
