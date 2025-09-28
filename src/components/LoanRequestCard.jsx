import { Clock, Shield, User } from 'lucide-react';
import { UserAvatar } from './UserAvatar';

export function LoanRequestCard({ loan, onFundLoan }) {
  const progressPercentage = (loan.fundedAmount / loan.amount) * 100;

  return (
    <div className="glass-card rounded-lg p-4 shadow-card">
      <div className="flex items-start space-x-3">
        <UserAvatar user={loan.borrower} size="small" />
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-semibold text-text">{loan.product.name}</h3>
              <p className="text-sm text-text/70">{loan.borrower.name}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-primary">${loan.amount}</p>
              <p className="text-xs text-text/60">{loan.interestRate}% APR</p>
            </div>
          </div>
          
          <p className="text-sm text-text/80 mb-3">{loan.description}</p>
          
          {/* Progress Bar */}
          <div className="mb-3">
            <div className="flex justify-between text-xs text-text/70 mb-1">
              <span>Funded: ${loan.fundedAmount}</span>
              <span>{Math.round(progressPercentage)}%</span>
            </div>
            <div className="w-full bg-text/10 rounded-full h-2">
              <div 
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-xs text-text/60">
                <Clock size={12} />
                <span>{loan.daysLeft} days left</span>
              </div>
              {loan.hasCollateral && (
                <div className="flex items-center space-x-1 text-xs text-accent">
                  <Shield size={12} />
                  <span>Secured</span>
                </div>
              )}
            </div>
            
            <button
              onClick={() => onFundLoan(loan)}
              disabled={progressPercentage >= 100}
              className="px-4 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Fund Loan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}