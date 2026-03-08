
import React, { useState, useEffect } from 'react';
import { AppView, User, UserRole } from './types';
import LandingPage from './views/LandingPage';
import AuthPage from './views/AuthPage';
import ChatInterface from './views/ChatInterface';
import AdminDashboard from './views/AdminDashboard';
import SettingsPage from './views/SettingsPage';
import VoiceView from './views/VoiceView';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [user, setUser] = useState<User | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  // Auto-login simulator for development if needed
  useEffect(() => {
    const savedUser = localStorage.getItem('nova_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('nova_user');
    setUser(null);
    setCurrentView(AppView.LANDING);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.LANDING:
        return <LandingPage onStart={() => setCurrentView(user ? AppView.CHAT : AppView.AUTH)} />;
      case AppView.AUTH:
        return <AuthPage onAuthSuccess={(userData) => {
          setUser(userData);
          localStorage.setItem('nova_user', JSON.stringify(userData));
          setCurrentView(AppView.CHAT);
        }} />;
      case AppView.CHAT:
        return <ChatInterface />;
      case AppView.ADMIN:
        return <AdminDashboard />;
      case AppView.SETTINGS:
        return <SettingsPage onLogout={handleLogout} />;
      case AppView.VOICE:
        return <VoiceView />;
      default:
        return <LandingPage onStart={() => setCurrentView(AppView.AUTH)} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {user && currentView !== AppView.LANDING && (
        <Sidebar 
          currentView={currentView} 
          setView={setCurrentView} 
          user={user} 
          isOpen={isSidebarOpen}
          setIsOpen={setSidebarOpen}
        />
      )}
      
      <main className={`flex-1 flex flex-col transition-all duration-300 ${user && currentView !== AppView.LANDING ? (isSidebarOpen ? 'md:ml-0' : '') : ''}`}>
        {renderView()}
      </main>
    </div>
  );
};

export default App;
