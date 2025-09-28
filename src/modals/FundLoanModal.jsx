import { useState } from 'react';
import { X, DollarSign, Calculator } from 'lucide-react';
import { UserAvatar } from '../components/UserAvatar';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function FundLoanModal({ loan, isOpen, onClose, onFund }) {
  const [fundAmount, setFundAmount] = useState(50);
  const [isFunding, setIsFunding] = useState(false);

  const { createSession, isConnected } = usePaymentContext();

  if (!isOpen || !loan) return null;

  const remainingAmount = loan.amount - loan.fundedAmount;
  const maxFundAmount = Math.min(remainingAmount, 1000); // Cap at $1000 per fund
  const estimatedReturn = fundAmount * (1 + loan.interestRate / 100);

  const handleFund = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsFunding(true);
    
    try {
      // Execute payment
      await createSession(`$${fundAmount.toFixed(2)}`);
      
      onFund(loan, fundAmount);
      onClose();
    } catch (error) {
      console.error('Failed to fund loan:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsFunding(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="glass-card rounded-lg max-w-md w-full">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-text">Fund Loan</h2>
            <button onClick={onClose} className="text-text/60 hover:text-text">
              <X size={24} />
            </button>
          </div>

          {/* Loan Info */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center space-x-3">
              <UserAvatar user={loan.borrower} size="small" />
              <div>
                <h3 className="font-medium text-text">{loan.borrower.name}</h3>
                <p className="text-sm text-text/60">wants to buy {loan.product.name}</p>
              </div>
            </div>

            <div className="p-3 bg-text/5 rounded-md">
              <div className="flex justify-between items-center text-sm">
                <span className="text-text/60">Total needed:</span>
                <span className="font-medium">${loan.amount}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-text/60">Already funded:</span>
                <span className="font-medium">${loan.fundedAmount}</span>
              </div>
              <div className="flex justify-between items-center text-sm border-t border-text/10 pt-2 mt-2">
                <span className="text-text/60">Remaining:</span>
                <span className="font-bold text-primary">${remainingAmount}</span>
              </div>
            </div>
          </div>

          {/* Fund Amount */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                <DollarSign size={16} className="inline mr-1" />
                Amount to Fund
              </label>
              <input
                type="number"
                value={fundAmount}
                onChange={(e) => setFundAmount(Number(e.target.value))}
                min={1}
                max={maxFundAmount}
                className="w-full px-3 py-2 border border-text/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p className="text-xs text-text/60 mt-1">
                Max: ${maxFundAmount}
              </p>
            </div>

            {/* Return Calculation */}
            <div className="p-3 bg-accent/10 rounded-md">
              <div className="flex items-center space-x-2 mb-2">
                <Calculator size={16} className="text-accent" />
                <span className="text-sm font-medium text-text">Expected Return</span>
              </div>
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span className="text-text/60">Your investment:</span>
                  <span>${fundAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text/60">Interest ({loan.interestRate}% APR):</span>
                  <span>${(estimatedReturn - fundAmount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-text/10 pt-1 font-medium">
                  <span>Total return:</span>
                  <span className="text-accent">${estimatedReturn.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Quick Amount Buttons */}
            <div className="grid grid-cols-3 gap-2">
              {[25, 50, 100].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setFundAmount(Math.min(amount, maxFundAmount))}
                  className="px-3 py-2 text-sm border border-text/20 rounded-md hover:bg-text/5 transition-colors"
                >
                  ${amount}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-text/20 text-text rounded-md hover:bg-text/5 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleFund}
              disabled={isFunding || !isConnected || fundAmount <= 0}
              className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isFunding ? 'Processing...' : `Fund $${fundAmount}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}