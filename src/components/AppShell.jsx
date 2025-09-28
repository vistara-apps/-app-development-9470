import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Home, Search, DollarSign, User } from 'lucide-react';

export function AppShell({ children, activeTab, onTabChange }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'discover', label: 'Discover', icon: Search },
    { id: 'lending', label: 'Lending', icon: DollarSign },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-blue-800">
      <div className="max-w-container mx-auto bg-surface/10 min-h-screen">
        {/* Header */}
        <header className="glass-card rounded-none border-x-0 border-t-0 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-primary">NicheLend</h1>
              <p className="text-sm text-text/70">Discover, Fund, and Own</p>
            </div>
            <ConnectButton />
          </div>
        </header>

        {/* Main Content */}
        <main className="px-4 py-6">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-container glass-card rounded-none border-x-0 border-b-0 p-4">
          <div className="flex justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex flex-col items-center space-y-1 p-2 rounded-md transition-colors ${
                    activeTab === tab.id
                      ? 'text-primary bg-primary/10'
                      : 'text-text/60 hover:text-text'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-xs">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}