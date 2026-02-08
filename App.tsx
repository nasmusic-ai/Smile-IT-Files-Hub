
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import FileHub from './components/FileHub';
import Docs from './components/Docs';
import ReadmePreview from './components/ReadmePreview';
import Login from './components/Login';
import { ViewType } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.DASHBOARD);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 antialiased">
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        onLogout={() => setIsAuthenticated(false)}
      />
      
      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-12 overflow-y-auto w-full">
        <div className="max-w-7xl mx-auto">
          {currentView === ViewType.DASHBOARD && <FileHub />}
          {currentView === ViewType.GUIDE && <Docs />}
          {currentView === ViewType.README && <ReadmePreview />}
        </div>
      </main>
    </div>
  );
};

export default App;
