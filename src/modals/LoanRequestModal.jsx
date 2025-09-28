import { useState } from 'react';
import { X, DollarSign, Shield, Calendar } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function LoanRequestModal({ product, isOpen, onClose, onSubmit }) {
  const [loanAmount, setLoanAmount] = useState(product?.averagePrice || 0);
  const [interestRate, setInterestRate] = useState(10);
  const [duration, setDuration] = useState(30);
  const [hasCollateral, setHasCollateral] = useState(false);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { createSession, isConnected } = usePaymentContext();

  if (!isOpen || !product) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate payment for loan request fee
      await createSession('$0.001');
      
      const loanRequest = {
        productId: product.productId,
        amount: loanAmount,
        interestRate,
        duration,
        hasCollateral,
        description,
        timestamp: new Date()
      };
      
      onSubmit(loanRequest);
      onClose();
    } catch (error) {
      console.error('Failed to create loan request:', error);
      alert('Failed to create loan request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="glass-card rounded-lg max-w-md w-full max-h-screen overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-text">Request Loan</h2>
            <button onClick={onClose} className="text-text/60 hover:text-text">
              <X size={24} />
            </button>
          </div>

          {/* Product Info */}
          <div className="flex items-center space-x-3 mb-6 p-3 bg-text/5 rounded-md">
            <img 
              src={product.imageUrl} 
              alt={product.name}
              className="w-12 h-12 object-cover rounded-md"
            />
            <div>
              <h3 className="font-medium text-text">{product.name}</h3>
              <p className="text-sm text-text/60">${product.averagePrice}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Loan Amount */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                <DollarSign size={16} className="inline mr-1" />
                Loan Amount
              </label>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                max={product.averagePrice}
                min={1}
                className="w-full px-3 py-2 border border-text/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            {/* Interest Rate */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Interest Rate (% APR)
              </label>
              <input
                type="number"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                min={1}
                max={50}
                step={0.1}
                className="w-full px-3 py-2 border border-text/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                <Calendar size={16} className="inline mr-1" />
                Duration (days)
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full px-3 py-2 border border-text/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value={7}>7 days</option>
                <option value={14}>14 days</option>
                <option value={30}>30 days</option>
                <option value={60}>60 days</option>
                <option value={90}>90 days</option>
              </select>
            </div>

            {/* Collateral */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="collateral"
                checked={hasCollateral}
                onChange={(e) => setHasCollateral(e.target.checked)}
                className="rounded border-text/20 text-primary focus:ring-primary"
              />
              <label htmlFor="collateral" className="text-sm text-text flex items-center">
                <Shield size={16} className="mr-1 text-accent" />
                Offer collateral to secure loan
              </label>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Why do you need this loan?
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Describe why you need this product and how you plan to repay..."
                className="w-full px-3 py-2 border border-text/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                required
              />
            </div>

            {/* Submit */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-text/20 text-text rounded-md hover:bg-text/5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !isConnected}
                className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? 'Creating...' : 'Request Loan'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}