import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { AuthPage } from "./components/AuthPage";
import { TableSelection } from "./components/TableSelection";
import { VTTGame } from "./components/VTTGame";

type Page = 'landing' | 'login' | 'register' | 'table-selection' | 'vtt-game';

interface User {
  name: string;
  email: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [selectedTableId, setSelectedTableId] = useState<string>('');

  const handleNavigate = (page: Page, tableId?: string) => {
    setCurrentPage(page);
    if (tableId) {
      setSelectedTableId(tableId);
    }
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
      case 'table-selection':
        return user ? (
          <TableSelection user={user} onNavigate={handleNavigate} onLogout={handleLogout} />
        ) : (
          <LandingPage onNavigate={handleNavigate} />
        );
      case 'vtt-game':
        return user && selectedTableId ? (
          <VTTGame user={user} tableId={selectedTableId} onNavigate={handleNavigate} />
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