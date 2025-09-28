import { Wallet, Award, Clock, TrendingUp } from 'lucide-react';
import { UserAvatar } from '../components/UserAvatar';
import { useAccount } from 'wagmi';

export function ProfilePage() {
  const { address, isConnected } = useAccount();

  const mockUserStats = {
    totalLent: 1500,
    totalBorrowed: 800,
    successfulLoans: 7,
    averageReturn: 11.2,
    reputation: 4.8
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Profile Header */}
      <div className="glass-card rounded-lg p-6 shadow-card text-center">
        <UserAvatar 
          user={{ name: isConnected ? address?.slice(0, 6) || 'User' : 'Guest' }} 
          size="large" 
        />
        <h2 className="text-xl font-bold text-text mt-3">
          {isConnected ? `${address?.slice(0, 6)}...${address?.slice(-4)}` : 'Connect Wallet'}
        </h2>
        <p className="text-text/60">NicheLend Community Member</p>
        
        {isConnected && (
          <div className="flex items-center justify-center space-x-1 mt-2">
            <Award size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">
              {mockUserStats.reputation}★ Reputation
            </span>
          </div>
        )}
      </div>

      {isConnected ? (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card rounded-lg p-4 text-center">
              <TrendingUp size={24} className="mx-auto text-primary mb-2" />
              <p className="text-lg font-bold text-text">${mockUserStats.totalLent}</p>
              <p className="text-xs text-text/60">Total Lent</p>
            </div>
            <div className="glass-card rounded-lg p-4 text-center">
              <Wallet size={24} className="mx-auto text-accent mb-2" />
              <p className="text-lg font-bold text-text">${mockUserStats.totalBorrowed}</p>
              <p className="text-xs text-text/60">Total Borrowed</p>
            </div>
            <div className="glass-card rounded-lg p-4 text-center">
              <Clock size={24} className="mx-auto text-green-500 mb-2" />
              <p className="text-lg font-bold text-text">{mockUserStats.successfulLoans}</p>
              <p className="text-xs text-text/60">Successful Loans</p>
            </div>
            <div className="glass-card rounded-lg p-4 text-center">
              <Award size={24} className="mx-auto text-purple-500 mb-2" />
              <p className="text-lg font-bold text-text">{mockUserStats.averageReturn}%</p>
              <p className="text-xs text-text/60">Avg. Return</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-card rounded-lg p-4 shadow-card">
            <h3 className="font-semibold text-text mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-primary/10 rounded-md">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text">Funded loan for Premium Keyboard</p>
                  <p className="text-xs text-text/60">2 days ago • $100</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-accent/10 rounded-md">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text">Received payment with interest</p>
                  <p className="text-xs text-text/60">5 days ago • $108</p>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="glass-card rounded-lg p-6 shadow-card text-center">
          <Wallet size={48} className="mx-auto text-text/40 mb-4" />
          <h3 className="text-lg font-semibold text-text mb-2">Connect Your Wallet</h3>
          <p className="text-text/60 mb-4">
            Connect your wallet to view your profile, track loans, and participate in the NicheLend community.
          </p>
        </div>
      )}
    </div>
  );
}