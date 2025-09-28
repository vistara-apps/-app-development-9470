import { DollarSign, TrendingUp, Shield } from 'lucide-react';
import { LoanRequestCard } from '../components/LoanRequestCard';
import { mockLoans } from '../data/mockData';
import { useState } from 'react';

export function LendingPage({ onFundLoan }) {
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Loans', count: mockLoans.length },
    { id: 'active', label: 'Active', count: mockLoans.filter(l => l.status === 'active').length },
    { id: 'secured', label: 'Secured', count: mockLoans.filter(l => l.hasCollateral).length }
  ];

  const filteredLoans = mockLoans.filter(loan => {
    if (filter === 'all') return true;
    if (filter === 'active') return loan.status === 'active';
    if (filter === 'secured') return loan.hasCollateral;
    return true;
  });

  return (
    <div className="space-y-6 pb-24">
      {/* Stats Section */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card rounded-lg p-4 text-center">
          <DollarSign size={24} className="mx-auto text-accent mb-2" />
          <p className="text-lg font-bold text-text">$2.4k</p>
          <p className="text-xs text-text/60">Total Funded</p>
        </div>
        <div className="glass-card rounded-lg p-4 text-center">
          <TrendingUp size={24} className="mx-auto text-primary mb-2" />
          <p className="text-lg font-bold text-text">12.5%</p>
          <p className="text-xs text-text/60">Avg. Return</p>
        </div>
        <div className="glass-card rounded-lg p-4 text-center">
          <Shield size={24} className="mx-auto text-green-500 mb-2" />
          <p className="text-lg font-bold text-text">98%</p>
          <p className="text-xs text-text/60">Success Rate</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="glass-card rounded-lg p-4 shadow-card">
        <div className="flex space-x-2 overflow-x-auto">
          {filters.map((filterOption) => (
            <button
              key={filterOption.id}
              onClick={() => setFilter(filterOption.id)}
              className={`flex-shrink-0 px-4 py-2 text-sm rounded-full transition-colors ${
                filter === filterOption.id
                  ? 'bg-primary text-white'
                  : 'bg-text/10 text-text hover:bg-text/20'
              }`}
            >
              {filterOption.label} ({filterOption.count})
            </button>
          ))}
        </div>
      </div>

      {/* Loan Requests */}
      <section>
        <h3 className="text-lg font-semibold text-white mb-4">
          💰 Loan Opportunities
        </h3>
        <div className="space-y-4">
          {filteredLoans.map((loan) => (
            <LoanRequestCard
              key={loan.loanId}
              loan={loan}
              onFundLoan={onFundLoan}
            />
          ))}
        </div>
      </section>
    </div>
  );
}