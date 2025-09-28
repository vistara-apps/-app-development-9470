export const mockProducts = [
  {
    productId: '1',
    name: 'Premium Mechanical Keyboard',
    description: 'High-end mechanical keyboard perfect for coding enthusiasts with custom switches.',
    imageUrl: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop',
    nicheCategory: 'Tech Enthusiast',
    averagePrice: 299,
    rating: 4.8
  },
  {
    productId: '2',
    name: 'Artisan Coffee Roaster',
    description: 'Small-batch coffee roaster for the ultimate home brewing experience.',
    imageUrl: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=300&fit=crop',
    nicheCategory: 'Coffee Enthusiast',
    averagePrice: 1299,
    rating: 4.9
  },
  {
    productId: '3',
    name: 'Vintage Film Camera',
    description: 'Classic 35mm film camera for photography purists and collectors.',
    imageUrl: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop',
    nicheCategory: 'Photography',
    averagePrice: 899,
    rating: 4.7
  }
];

export const mockUsers = [
  { userId: '1', name: 'Alex Chen', farcasterId: 'alex.eth' },
  { userId: '2', name: 'Sarah Kim', farcasterId: 'sarah.dev' },
  { userId: '3', name: 'Mike Johnson', farcasterId: 'mike.crypto' }
];

export const mockRecommendations = [
  {
    recommendationId: '1',
    product: mockProducts[0],
    communityScore: 94,
    score: 0.94,
    timestamp: new Date()
  },
  {
    recommendationId: '2',
    product: mockProducts[1],
    communityScore: 87,
    score: 0.87,
    timestamp: new Date()
  }
];

export const mockLoans = [
  {
    loanId: '1',
    borrower: mockUsers[0],
    product: mockProducts[0],
    amount: 299,
    fundedAmount: 180,
    interestRate: 8.5,
    daysLeft: 12,
    hasCollateral: true,
    description: 'Need this keyboard for my new remote work setup. Will use my current setup as collateral.',
    status: 'active'
  },
  {
    loanId: '2',
    borrower: mockUsers[1],
    product: mockProducts[1],
    amount: 1299,
    fundedAmount: 450,
    interestRate: 12.0,
    daysLeft: 8,
    hasCollateral: false,
    description: 'Starting a small coffee business and need professional roasting equipment.',
    status: 'active'
  },
  {
    loanId: '3',
    borrower: mockUsers[2],
    product: mockProducts[2],
    amount: 899,
    fundedAmount: 899,
    interestRate: 10.0,
    daysLeft: 0,
    hasCollateral: true,
    description: 'Collector looking to add this classic camera to my vintage collection.',
    status: 'funded'
  }
];