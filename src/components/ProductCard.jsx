import { Star, DollarSign } from 'lucide-react';
import { UserAvatar } from './UserAvatar';

export function ProductCard({ product, variant = 'withImage', onRequestLoan, onViewDetails }) {
  return (
    <div className="glass-card rounded-lg p-4 shadow-card">
      {variant === 'withImage' && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-32 object-cover rounded-md mb-3"
        />
      )}
      
      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-text">{product.name}</h3>
          <span className="text-sm text-primary font-medium">${product.averagePrice}</span>
        </div>
        
        <p className="text-sm text-text/70 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star size={14} className="text-accent fill-current" />
            <span className="text-sm text-text">{product.rating}</span>
          </div>
          <span className="text-xs text-text/50">•</span>
          <span className="text-xs text-text/70">{product.nicheCategory}</span>
        </div>
        
        <div className="flex space-x-2 pt-2">
          <button
            onClick={() => onViewDetails(product)}
            className="flex-1 px-3 py-2 text-sm border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors"
          >
            View Details
          </button>
          <button
            onClick={() => onRequestLoan(product)}
            className="flex-1 px-3 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center justify-center space-x-1"
          >
            <DollarSign size={14} />
            <span>Request Loan</span>
          </button>
        </div>
      </div>
    </div>
  );
}