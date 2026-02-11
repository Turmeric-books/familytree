
import React, { useState } from 'react';
import { Tab } from './types';
import TreeView from './components/TreeView';
import DiscoveryView from './components/DiscoveryView';
import ArchiveView from './components/ArchiveView';
import ProfileView from './components/ProfileView';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('tree');

  const renderContent = () => {
    switch (activeTab) {
      case 'tree':
        return <TreeView />;
      case 'search':
        return <DiscoveryView />;
      case 'vault':
        return <ArchiveView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <TreeView />;
    }
  };

  return (
    <div className="h-screen w-full flex flex-col bg-background-dark overflow-hidden relative">
      {/* Dynamic Content */}
      <div className="flex-1 relative overflow-hidden">
        {renderContent()}
      </div>

      {/* Persistent Bottom Nav */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* FAB - Global Add (Visible on most screens) */}
      {activeTab !== 'profile' && (
        <button className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-transform z-50">
          <span className="material-icons-round text-3xl">add</span>
        </button>
      )}
    </div>
  );
};

export default App;
