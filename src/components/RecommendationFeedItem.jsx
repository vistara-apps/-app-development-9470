import { TrendingUp, Users } from 'lucide-react';
import { ProductCard } from './ProductCard';

export function RecommendationFeedItem({ recommendation, onRequestLoan, onViewDetails }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        <TrendingUp size={16} className="text-accent" />
        <span className="text-sm font-medium text-text">
          Recommended for you
        </span>
        <div className="flex items-center space-x-1 text-xs text-text/60">
          <Users size={12} />
          <span>{recommendation.communityScore}% community match</span>
        </div>
      </div>
      
      <ProductCard
        product={recommendation.product}
        onRequestLoan={onRequestLoan}
        onViewDetails={onViewDetails}
      />
    </div>
  );
}