import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Boards } from './pages/Boards';
import { BoardView } from './pages/BoardView';
import { Landing } from './pages/Landing';
import { DashboardLayout } from './components/layout/DashboardLayout';

function AppContent() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/boards" element={
        <DashboardLayout>
          <Boards />
        </DashboardLayout>
      } />

      <Route path="/boards/:boardId" element={
        <DashboardLayout>
          <BoardView />
        </DashboardLayout>
      } />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
