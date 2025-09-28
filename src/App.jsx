import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { HomePage } from './pages/HomePage';
import { DiscoverPage } from './pages/DiscoverPage';
import { LendingPage } from './pages/LendingPage';
import { ProfilePage } from './pages/ProfilePage';
import { LoanRequestModal } from './modals/LoanRequestModal';
import { FundLoanModal } from './modals/FundLoanModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [showLoanRequestModal, setShowLoanRequestModal] = useState(false);
  const [showFundLoanModal, setShowFundLoanModal] = useState(false);

  const handleRequestLoan = (product) => {
    setSelectedProduct(product);
    setShowLoanRequestModal(true);
  };

  const handleViewDetails = (product) => {
    // In a real app, this would navigate to a product details page
    console.log('Viewing product details:', product);
    alert(`Product Details:\n\n${product.name}\n${product.description}\n\nPrice: $${product.averagePrice}\nCategory: ${product.nicheCategory}`);
  };

  const handleFundLoan = (loan) => {
    setSelectedLoan(loan);
    setShowFundLoanModal(true);
  };

  const handleLoanRequestSubmit = (loanRequest) => {
    console.log('Loan request submitted:', loanRequest);
    alert('Loan request submitted successfully! Your request will be visible to potential lenders.');
  };

  const handleFundSubmit = (loan, amount) => {
    console.log('Funding loan:', loan, 'Amount:', amount);
    alert(`Successfully funded $${amount} for ${loan.product.name}!`);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomePage
            onRequestLoan={handleRequestLoan}
            onViewDetails={handleViewDetails}
            onFundLoan={handleFundLoan}
          />
        );
      case 'discover':
        return (
          <DiscoverPage
            onRequestLoan={handleRequestLoan}
            onViewDetails={handleViewDetails}
          />
        );
      case 'lending':
        return <LendingPage onFundLoan={handleFundLoan} />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage onRequestLoan={handleRequestLoan} onViewDetails={handleViewDetails} onFundLoan={handleFundLoan} />;
    }
  };

  return (
    <>
      <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
        {renderContent()}
      </AppShell>

      <LoanRequestModal
        product={selectedProduct}
        isOpen={showLoanRequestModal}
        onClose={() => setShowLoanRequestModal(false)}
        onSubmit={handleLoanRequestSubmit}
      />

      <FundLoanModal
        loan={selectedLoan}
        isOpen={showFundLoanModal}
        onClose={() => setShowFundLoanModal(false)}
        onFund={handleFundSubmit}
      />
    </>
  );
}