import React, { useState } from 'react';
import { ClubProvider } from './context/ClubContext';
import { Navbar } from './components/layout/Navbar';
import { HomeView } from './components/views/HomeView';
import { MembersView } from './components/views/MembersView';
import { EventsView } from './components/views/EventsView';
import { CommunityView } from './components/views/CommunityView';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'members':
        return <MembersView />;
      case 'events':
        return <EventsView />;
      case 'community':
        return <CommunityView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <ClubProvider>
      <div className="min-h-screen bg-bg">
        <Navbar currentView={currentView} onViewChange={setCurrentView} />
        <main className="container-custom py-8">
          {renderCurrentView()}
        </main>
      </div>
    </ClubProvider>
  );
}

export default App;