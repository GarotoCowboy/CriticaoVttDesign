import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { AuthPage } from "./components/AuthPage";
import { Dashboard } from "./components/Dashboard";

type Page = 'landing' | 'login' | 'register' | 'dashboard';

interface User {
  name: string;
  email: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [user, setUser] = useState<User | null>(null);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'login':
      case 'register':
        return <AuthPage onNavigate={handleNavigate} onLogin={handleLogin} />;
      case 'dashboard':
        return user ? (
          <Dashboard user={user} onNavigate={handleNavigate} onLogout={handleLogout} />
        ) : (
          <LandingPage onNavigate={handleNavigate} />
        );
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="size-full">
      {renderPage()}
    </div>
  );
}