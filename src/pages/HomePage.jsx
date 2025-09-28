import { RecommendationFeedItem } from '../components/RecommendationFeedItem';
import { LoanRequestCard } from '../components/LoanRequestCard';
import { mockRecommendations, mockLoans } from '../data/mockData';

export function HomePage({ onRequestLoan, onViewDetails, onFundLoan }) {
  const activeLoans = mockLoans.filter(loan => loan.status === 'active').slice(0, 2);

  return (
    <div className="space-y-6 pb-24">
      {/* Welcome Section */}
      <div className="glass-card rounded-lg p-6 shadow-card text-center">
        <h2 className="text-2xl font-bold text-text mb-2">
          Welcome to NicheLend
        </h2>
        <p className="text-text/70">
          Discover niche products your community loves and get funded by peers who believe in your passion.
        </p>
      </div>

      {/* Recommendations Section */}
      <section>
        <h3 className="text-lg font-semibold text-white mb-4">
          🎯 Recommended for You
        </h3>
        <div className="space-y-4">
          {mockRecommendations.map((rec) => (
            <RecommendationFeedItem
              key={rec.recommendationId}
              recommendation={rec}
              onRequestLoan={onRequestLoan}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </section>

      {/* Trending Loans Section */}
      <section>
        <h3 className="text-lg font-semibold text-white mb-4">
          🔥 Trending Loan Requests
        </h3>
        <div className="space-y-4">
          {activeLoans.map((loan) => (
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