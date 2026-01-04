
import type { Transaction, Asset, BudgetCategory, Subscription, CreditScore, UpcomingBill, SavingsGoal, MarketMover, FinancialGoal, CryptoAsset, PaymentOperation, CorporateCard, CorporateTransaction, RewardPoints, Notification, RewardItem, APIStatus, CreditFactor, Counterparty, UserProfile, AccountDetails, Portfolio, SimulationResult, CorporateAnomaly, ComplianceReport, CashFlowForecast, FraudRule, WebhookSubscription, APIKey } from '../types';
import { View } from '../types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  // July
  { id: '1', type: 'expense', category: 'Dining', description: 'Coffee Shop', amount: 12.50, date: '2024-07-21', carbonFootprint: 1.2 },
  { id: '2', type: 'income', category: 'Salary', description: 'Paycheck', amount: 2500.00, date: '2024-07-20' },
  { id: '3', type: 'expense', category: 'Shopping', description: 'Online Store', amount: 89.99, date: '2024-07-19', carbonFootprint: 8.5 },
  { id: '4', type: 'expense', category: 'Utilities', description: 'Electricity Bill', amount: 75.30, date: '2024-07-18', carbonFootprint: 15.3 },
  { id: '5', type: 'expense', category: 'Transport', description: 'Gas Station', amount: 55.00, date: '2024-07-18', carbonFootprint: 25.1 },
  { id: '6', type: 'income', category: 'Freelance', description: 'Project ABC', amount: 500.00, date: '2024-07-17' },
  { id: '7', type: 'expense', category: 'Groceries', description: 'Supermarket', amount: 124.50, date: '2024-07-16', carbonFootprint: 12.8 },
  { id: '8', type: 'expense', category: 'Entertainment', description: 'Movie Tickets', amount: 30.00, date: '2024-07-15', carbonFootprint: 3.5 },
  // June
  { id: '9', type: 'income', category: 'Salary', description: 'Paycheck', amount: 2500.00, date: '2024-06-20' },
  { id: '10', type: 'expense', category: 'Rent', description: 'Monthly Rent', amount: 1200.00, date: '2024-06-01', carbonFootprint: 5.0 },
  { id: '11', type: 'expense', category: 'Shopping', description: 'New Tech Gadget', amount: 299.99, date: '2024-06-15', carbonFootprint: 14.2 },
  { id: '12', type: 'expense', category: 'Dining', description: 'Fancy Dinner', amount: 150.00, date: '2024-06-10', carbonFootprint: 8.1 },
  // May
  { id: '13', type: 'income', category: 'Salary', description: 'Paycheck', amount: 2500.00, date: '2024-05-20' },
  { id: '14', type: 'expense', category: 'Travel', description: 'Flight Tickets', amount: 450.00, date: '2024-05-12', carbonFootprint: 200.5 },
  { id: '15', type: 'expense', category: 'Rent', description: 'Monthly Rent', amount: 1200.00, date: '2024-05-01', carbonFootprint: 5.0 },
  // April
  { id: '16', type: 'income', category: 'Salary', description: 'Paycheck', amount: 2500.00, date: '2024-04-20' },
  { id: '17', type: 'expense', category: 'Rent', description: 'Monthly Rent', amount: 1200.00, date: '2024-04-01', carbonFootprint: 5.0 },
];

export const MOCK_ASSETS: Asset[] = [
  { name: 'Stocks', value: 40000, color: '#06b6d4', performanceYTD: 15.2 },
  { name: 'Bonds', value: 25000, color: '#6366f1', performanceYTD: 4.1 },
  { name: 'Crypto', value: 15000, color: '#f59e0b', performanceYTD: 45.8 },
  { name: 'Real Estate', value: 20000, color: '#10b981', performanceYTD: 8.5 },
];

export const MOCK_IMPACT_INVESTMENTS: Asset[] = [
    { name: 'TerraCycle', value: 0, color: '', esgRating: 5, description: 'Innovator in recycling and circular economy.' },
    { name: 'Patagonia Works', value: 0, color: '', esgRating: 5, description: 'Sustainable apparel and environmental activism.'},
    { name: 'Beyond Meat', value: 0, color: '', esgRating: 4, description: 'Plant-based foods to reduce climate impact.'},
    { name: 'Tesla, Inc.', value: 0, color: '', esgRating: 3, description: 'Accelerating the world\'s transition to sustainable energy.'}
];

export const MOCK_BUDGETS: BudgetCategory[] = [
  { id: 'dining', name: 'Dining', limit: 400, spent: 280, color: '#f59e0b', remaining: 120, status: 'active', alertThreshold: 80 },
  { id: 'shopping', name: 'Shopping', limit: 600, spent: 410.50, color: '#6366f1', remaining: 189.50, status: 'active', alertThreshold: 80 },
  { id: 'transport', name: 'Transport', limit: 200, spent: 95.20, color: '#10b981', remaining: 104.80, status: 'active', alertThreshold: 80 },
  { id: 'utilities', name: 'Utilities', limit: 250, spent: 185.70, color: '#06b6d4', remaining: 64.30, status: 'active', alertThreshold: 80 },
];

export const MOCK_SUBSCRIPTIONS: Subscription[] = [
    { id: 'sub1', name: 'QuantumFlix', amount: 15.99, nextPayment: '2024-08-01', iconName: 'video' },
    { id: 'sub2', name: 'SynthWave Music', amount: 9.99, nextPayment: '2024-08-05', iconName: 'music' },
    { id: 'sub3', name: 'CyberCloud Pro', amount: 24.99, nextPayment: '2024-08-10', iconName: 'cloud' },
];

export const MOCK_CREDIT_SCORE: CreditScore = {
    score: 780,
    change: 5,
    rating: 'Excellent',
};

export const MOCK_UPCOMING_BILLS: UpcomingBill[] = [
    { id: 'bill1', name: 'Credit Card', amount: 345.80, dueDate: '2024-08-15' },
    { id: 'bill2', name: 'Internet', amount: 80.00, dueDate: '2024-08-20' },
    { id: 'bill3', name: 'Car Payment', amount: 450.00, dueDate: '2024-08-25' },
];

export const MOCK_SAVINGS_GOALS: SavingsGoal[] = [
    { id: 'goal1', name: 'Cyberpunk Vacation', target: 5000, saved: 3250, iconName: 'plane' },
    { id: 'goal2', name: 'New Hoverboard', target: 2500, saved: 800, iconName: 'rocket' },
];

export const MOCK_MARKET_MOVERS: MarketMover[] = [
    { ticker: 'QNTM', name: 'Quantum Corp', price: 450.75, change: 12.55 },
    { ticker: 'CYBR', name: 'Cyberdyne Systems', price: 1024.10, change: 50.12 },
    { ticker: 'NRLNK', name: 'NeuroLink Inc.', price: 875.30, change: -5.60 },
];

export const MOCK_COUNTERPARTIES: Counterparty[] = [];

export const MOCK_FINANCIAL_GOALS: FinancialGoal[] = [
    {
        id: 'goal_house_1',
        name: 'Down Payment for a Condo',
        targetAmount: 75000,
        targetDate: '2029-12-31',
        currentAmount: 12500,
        iconName: 'home',
        plan: null,
        status: 'behind_schedule',
        progressPercentage: 16.6,
    },
    {
        id: 'goal_trip_1',
        name: 'Trip to Neo-Tokyo',
        targetAmount: 15000,
        targetDate: '2026-06-01',
        currentAmount: 8000,
        iconName: 'plane',
        status: 'on_track',
        progressPercentage: 53.3,
        plan: {
            feasibilitySummary: "Highly achievable! You are already on a great track to reach this goal ahead of schedule.",
            monthlyContribution: 450,
            steps: [
                { title: "Automate Savings", description: "Set up an automatic monthly transfer of $450 to your 'Trip to Neo-Tokyo' savings goal.", category: 'Savings' },
                { title: "Review Subscriptions", description: "Analyze your recurring subscriptions. Cancelling one or two could accelerate your goal.", category: 'Budgeting' },
                { title: "Explore Travel ETFs", description: "Consider investing a small portion of your savings in a travel and tourism focused ETF for potential growth.", category: 'Investing' }
            ]
        }
    }
];

export const MOCK_CRYPTO_ASSETS: CryptoAsset[] = [
  { ticker: 'BTC', name: 'Bitcoin', value: 34500, amount: 0.5, color: '#f7931a' },
  { ticker: 'ETH', name: 'Ethereum', value: 12000, amount: 4, color: '#627eea' },
  { ticker: 'SOL', name: 'Solana', value: 3500, amount: 25, color: '#00ffa3' },
];

export const MOCK_PAYMENT_OPERATIONS: PaymentOperation[] = [
    { id: 'po_1', description: 'Stripe On-Ramp Batch #A42', amount: 25000, status: 'Completed', type: 'ACH', date: '2024-07-22' },
    { id: 'po_2', description: 'Crypto Payout to 0x...b4A2', amount: 5000, status: 'Completed', type: 'Crypto', date: '2024-07-22' },
    { id: 'po_3', description: 'Marqeta Card Funding', amount: 10000, status: 'Processing', type: 'Wire', date: '2024-07-23' },
    { id: 'po_4', description: 'Coinbase Withdrawal', amount: 12000, status: 'Initiated', type: 'ACH', date: '2024-07-23' },
    { id: 'po_5', description: 'Manual Adjustment', amount: -500, status: 'Failed', type: 'ACH', date: '2024-07-21' },
];

export const MOCK_REWARD_POINTS: RewardPoints = {
    balance: 85250,
    lastEarned: 320,
    lastRedeemed: 5000,
    currency: 'Points',
};

export const MOCK_CORPORATE_CARDS: CorporateCard[] = [
    { id: 'corp1', holderName: 'Alex Chen (Engineer)', cardNumberMask: '8431', status: 'Active', frozen: false, controls: { atm: true, contactless: true, online: true, monthlyLimit: 5000 }, expirationDate: '2028-12-31' },
    { id: 'corp2', holderName: 'Brenda Rodriguez (Sales)', cardNumberMask: '5549', status: 'Active', frozen: false, controls: { atm: false, contactless: true, online: true, monthlyLimit: 10000 }, expirationDate: '2028-12-31' },
    { id: 'corp3', holderName: 'Charles Davis (Marketing)', cardNumberMask: '1127', status: 'Suspended', frozen: true, controls: { atm: false, contactless: false, online: false, monthlyLimit: 2500 }, expirationDate: '2028-12-31' },
    { id: 'corp4', holderName: 'Diana Wells (Operations)', cardNumberMask: '9882', status: 'Active', frozen: false, controls: { atm: true, contactless: true, online: false, monthlyLimit: 7500 }, expirationDate: '2028-12-31' },
    { id: 'corp5', holderName: 'Ethan Gonzalez (HR)', cardNumberMask: '3019', status: 'Active', frozen: false, controls: { atm: true, contactless: true, online: true, monthlyLimit: 4000 }, expirationDate: '2028-12-31' },
    { id: 'corp6', holderName: 'Fiona Kim (Product)', cardNumberMask: '7442', status: 'Active', frozen: false, controls: { atm: true, contactless: true, online: true, monthlyLimit: 6000 }, expirationDate: '2028-12-31' },
    { id: 'corp7', holderName: 'George Patel (Legal)', cardNumberMask: '8821', status: 'Lost', frozen: true, controls: { atm: false, contactless: false, online: false, monthlyLimit: 3000 }, expirationDate: '2028-12-31' },
    { id: 'corp8', holderName: 'Hannah Nguyen (Support)', cardNumberMask: '5096', status: 'Active', frozen: false, controls: { atm: false, contactless: true, online: true, monthlyLimit: 2000 }, expirationDate: '2028-12-31' },
    { id: 'corp9', holderName: 'Ian Washington (Executive)', cardNumberMask: '1558', status: 'Active', frozen: false, controls: { atm: true, contactless: true, online: true, monthlyLimit: 20000 }, expirationDate: '2028-12-31' },
    { id: 'corp10', holderName: 'Jasmine Lee (Data Science)', cardNumberMask: '4337', status: 'Active', frozen: false, controls: { atm: true, contactless: true, online: true, monthlyLimit: 8000 }, expirationDate: '2028-12-31' },
];

export const MOCK_CORPORATE_TRANSACTIONS: CorporateTransaction[] = [
    { id: 'ctx1', cardId: 'corp1', holderName: 'Alex Chen', merchant: 'Cloud Services Inc.', amount: 199.99, status: 'Approved', timestamp: '2m ago' },
    { id: 'ctx2', cardId: 'corp2', holderName: 'Brenda Rodriguez', merchant: 'Steakhouse Prime', amount: 345.50, status: 'Approved', timestamp: '5m ago' },
    { id: 'ctx3', cardId: 'corp4', holderName: 'Diana Wells', merchant: 'Office Supplies Co.', amount: 89.20, status: 'Pending', timestamp: '8m ago' },
    { id: 'ctx4', cardId: 'corp1', holderName: 'Alex Chen', merchant: 'CodeEditor Pro', amount: 49.00, status: 'Approved', timestamp: '1h ago' },
    { id: 'ctx5', cardId: 'corp2', holderName: 'Brenda Rodriguez', merchant: 'Airport Taxi', amount: 75.00, status: 'Approved', timestamp: '3h ago' },
    { id: 'ctx6', cardId: 'corp5', holderName: 'Ethan Gonzalez', merchant: 'HR Software Subscription', amount: 150.00, status: 'Approved', timestamp: '5h ago' },
    { id: 'ctx7', cardId: 'corp6', holderName: 'Fiona Kim', merchant: 'UserTesting Platform', amount: 250.00, status: 'Approved', timestamp: '8h ago' },
    { id: 'ctx8', cardId: 'corp9', holderName: 'Ian Washington', merchant: 'Airline Tickets', amount: 1250.80, status: 'Approved', timestamp: '1d ago' },
    { id: 'ctx9', cardId: 'corp10', holderName: 'Jasmine Lee', merchant: 'Data Processing Unit', amount: 500.00, status: 'Pending', timestamp: '1d ago' },
    { id: 'ctx10', cardId: 'corp2', holderName: 'Brenda Rodriguez', merchant: 'Client Lunch', amount: 125.30, status: 'Approved', timestamp: '2d ago' },
    { id: 'ctx11', cardId: 'corp1', holderName: 'Alex Chen', merchant: 'Server Hosting', amount: 75.00, status: 'Approved', timestamp: '2d ago' },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', message: 'Your credit score has increased by 5 points!', timestamp: '2h ago', read: false, view: View.CreditHealth, severity: 'medium', title: 'Credit Score Update', type: 'financial_insight' },
  { id: '2', message: 'A large purchase of $299.99 at "New Tech Gadget" was detected.', timestamp: '1d ago', read: false, view: View.Transactions, severity: 'high', title: 'Large Transaction', type: 'security' },
  { id: '3', message: 'You have earned 150 reward points from your recent spending.', timestamp: '3d ago', read: true, view: View.Rewards, severity: 'low', title: 'Rewards Earned', type: 'rewards' },
  { id: '4', message: 'Your "Dining" budget is at 85% capacity.', timestamp: '4d ago', read: true, view: View.Budgets, severity: 'medium', title: 'Budget Alert', type: 'financial_insight' },
];

export const MOCK_REWARD_ITEMS: RewardItem[] = [
    { id: 'rew1', name: '$25 Statement Credit', cost: 25000, type: 'cashback', description: 'Redeem points for a direct credit to your account balance.', iconName: 'cash' },
    { id: 'rew2', name: '$50 Tech Store Gift Card', cost: 45000, type: 'giftcard', description: 'Get a gift card for your favorite electronics retailer.', iconName: 'gift' },
    { id: 'rew3', name: 'Plant 5 Trees', cost: 10000, type: 'impact', description: 'Use your points to make a positive environmental impact.', iconName: 'leaf' },
];

export const MOCK_API_STATUS: APIStatus[] = [
    { provider: 'Plaid', status: 'Operational', responseTime: 120 },
    { provider: 'Stripe', status: 'Operational', responseTime: 85 },
    { provider: 'Marqeta', status: 'Operational', responseTime: 150 },
    { provider: 'Modern Treasury', status: 'Operational', responseTime: 110 },
    { provider: 'Google Gemini', status: 'Degraded Performance', responseTime: 450 },
];

export const MOCK_CREDIT_FACTORS: CreditFactor[] = [
    { name: 'Payment History', status: 'Excellent', description: 'You have no missed payments on record. Keep up the great work!' },
    { name: 'Credit Utilization', status: 'Good', description: 'Your credit utilization is 22%, which is good. Aim to keep it below 30%.' },
    { name: 'Credit Age', status: 'Good', description: 'Your average credit account age is 6 years. The longer, the better.' },
    { name: 'New Credit', status: 'Excellent', description: 'You have not opened any new credit lines recently, which is positive.' },
    { name: 'Credit Mix', status: 'Fair', description: 'Your credit mix could be improved with different types of loans, such as a mortgage.' },
];

// --- API SPECIFIC MOCK DATA ---

export const API_EXAMPLE_USER_PROFILE: UserProfile = {
    id: "user-quantum-visionary-001",
    name: "The Quantum Visionary",
    email: "quantum.visionary@demobank.com",
    phone: "+1-555-123-4567",
    dateOfBirth: "1980-01-15",
    address: {
        street: "100 Innovation Drive",
        city: "Quantumville",
        state: "CA",
        zip: "90210",
        country: "USA"
    },
    loyaltyTier: "Zenith Platinum",
    loyaltyPoints: 12500,
    gamificationLevel: 7,
    aiPersona: "Prudent Planner",
    securityStatus: {
        twoFactorEnabled: true,
        biometricsEnrolled: true,
        lastLogin: "2024-07-22T08:00:00Z",
        lastLoginIp: "203.0.113.45"
    },
    preferences: {
        preferredLanguage: "en-US",
        theme: "Dark-Quantum",
        aiInteractionMode: "balanced",
        notificationChannels: {
            email: true,
            push: true,
            sms: false,
            inApp: true
        },
        dataSharingConsent: true,
        transactionGrouping: "category"
    },
    identityVerified: true
};

export const API_EXAMPLE_ACCOUNTS: AccountDetails[] = [
    {
        id: "acc_chase_checking_4567",
        externalId: "plaid_acc_abc123",
        name: "Chase Checking",
        institutionName: "Chase Bank",
        mask: "4567",
        type: "depository",
        subtype: "checking",
        currency: "USD",
        currentBalance: 1250.75,
        availableBalance: 1200,
        lastUpdated: "2024-07-22T10:45:00Z",
        accountHolder: "The Quantum Visionary",
        interestRate: 0.01,
        openedDate: "2020-03-01",
        transactionsCount: 150,
        projectedCashFlow: {
            days30: 500,
            days90: 1200,
            confidenceScore: 85
        },
        balanceHistory: [
            { date: "2024-07-21", balance: 1230.5 },
            { date: "2024-07-20", balance: 1500 }
        ]
    },
    {
        id: "acc_fidelity_ira_1234",
        externalId: "plaid_acc_def456",
        name: "Fidelity IRA",
        institutionName: "Fidelity Investments",
        mask: "1234",
        type: "investment",
        subtype: "ira",
        currency: "USD",
        currentBalance: 150000.5,
        availableBalance: 149000,
        lastUpdated: "2024-07-22T10:45:00Z",
        accountHolder: "The Quantum Visionary"
    }
];

export const API_EXAMPLE_PORTFOLIOS: Portfolio[] = [
    {
        id: "portfolio_equity_growth",
        name: "Aggressive Growth Portfolio",
        type: "equities",
        currency: "USD",
        totalValue: 250000,
        unrealizedGainLoss: 25000,
        todayGainLoss: 500,
        lastUpdated: "2024-07-22T10:00:00Z",
        riskTolerance: "aggressive",
        aiPerformanceInsights: [
            {
                id: "insight-market-outlook-001",
                title: "Strong Tech Sector Performance",
                description: "The AI predicts continued strong performance in the tech sector, which currently forms a significant portion of your portfolio.",
                category: "investing",
                severity: "low",
                timestamp: "2024-07-22T14:15:00Z"
            }
        ],
        holdings: [
            { symbol: "AAPL", name: "Apple Inc.", quantity: 100, averageCost: 150, currentPrice: 180, marketValue: 18000, percentageOfPortfolio: 7.2, esgScore: 8.5 },
            { symbol: "MSFT", name: "Microsoft Corp.", quantity: 50, averageCost: 300, currentPrice: 320, marketValue: 16000, percentageOfPortfolio: 6.4, esgScore: 8.9 }
        ]
    }
];

export const API_EXAMPLE_SIMULATION: SimulationResult = {
    simulationId: "sim_oracle-growth-2024-xyz",
    narrativeSummary: "If you consistently invest an additional $1,000 per month into your aggressive growth portfolio over the next 5 years, the Quantum Oracle predicts your portfolio could grow by approximately 45-60%, significantly increasing your wealth. However, this comes with elevated risk during market downturns.",
    keyImpacts: [
        { metric: "Projected Portfolio Value", value: "$120,000 - $140,000", severity: "high" },
        { metric: "Overall Net Worth Increase", value: "$60,000 - $70,000", severity: "high" }
    ],
    recommendations: [
        {
            title: "Review Portfolio Diversification",
            description: "Given the aggressive nature of this strategy, the Oracle suggests reviewing your current portfolio diversification to mitigate concentration risk.",
            actionTrigger: "open_portfolio_diversification_tool"
        }
    ],
    riskAnalysis: {
        maxDrawdown: 0.25,
        volatilityIndex: 0.18
    }
};

export const API_EXAMPLE_ANOMALIES: CorporateAnomaly[] = [
    {
        id: "anom_risk-2024-07-21-D1E2F3",
        description: "Unusual large transaction detected in an inactive account.",
        details: "Transaction of $15,000 to 'International Widgets Inc.' from account 'CHASE CHECKING 4567'. This account has been dormant for 6 months and typical transactions are under $500. High risk score due to dormancy and unusual amount/payee combination.",
        severity: "Critical",
        status: "New",
        entityType: "Transaction",
        entityId: "txn_quantum-2024-07-21-A7B8C9",
        timestamp: "2024-07-21T10:15:30Z",
        riskScore: 95,
        aiConfidenceScore: 0.98,
        recommendedAction: "Immediately freeze associated corporate card and contact cardholder for verification.",
        relatedTransactions: ["txn_previous_small_txns"]
    }
];

export const API_EXAMPLE_COMPLIANCE_REPORT: ComplianceReport = {
    auditId: "audit_corp_xyz789",
    status: "completed",
    auditDate: "2024-07-22T19:00:00Z",
    periodCovered: {
        startDate: "2024-01-01",
        endDate: "2024-06-30"
    },
    overallComplianceScore: 92,
    summary: "Overall high compliance across all transaction types. Minor areas for improvement identified in expense reporting related to receipt documentation.",
    findings: [
        {
            type: "recommendation",
            severity: "Low",
            description: "Several small transactions lacked complete receipt documentation in the expense management system.",
            relatedEntities: ["txn_abc123", "txn_def456"]
        },
        {
            type: "observation",
            severity: "Low",
            description: "Automated sanction screening system shows 99.8% coverage, with 0.2% requiring manual review."
        }
    ],
    recommendedActions: [
        {
            id: "insight-receipt-compliance-004",
            title: "Improve Receipt Submission Compliance",
            description: "Implement automated reminders for employees to upload receipts for all transactions above $20.",
            category: "compliance",
            severity: "low",
            actionableRecommendation: "Configure expense system rules.",
            timestamp: "2024-07-22T19:05:00Z"
        }
    ]
};

export const API_EXAMPLE_CASH_FLOW: CashFlowForecast = {
    forecastId: "cf_forecast_corp_Q3_2024",
    period: "Q3 2024 (July - September)",
    currency: "USD",
    overallStatus: "positive_outlook",
    projectedBalances: [
        { date: "2024-07-31", projectedCash: 1500000, scenario: "most_likely" },
        { date: "2024-08-31", projectedCash: 1750000, scenario: "most_likely" },
        { date: "2024-07-31", projectedCash: 1400000, scenario: "worst_case" },
        { date: "2024-07-31", projectedCash: 1600000, scenario: "best_case" }
    ],
    inflowForecast: {
        totalProjected: 3000000,
        bySource: [
            { source: "Client Payments", amount: 2500000 },
            { source: "Investment Returns", amount: 500000 }
        ]
    },
    outflowForecast: {
        totalProjected: 2000000,
        byCategory: [
            { category: "Payroll", amount: 1000000 },
            { category: "Operating Expenses", amount: 700000 }
        ]
    },
    liquidityRiskScore: 15,
    aiRecommendations: [
        {
            id: "insight-cash-optimization-001",
            title: "Optimize Short-Term Investments",
            description: "With a strong positive cash flow outlook, consider allocating surplus funds to short-term, low-risk investments to maximize returns.",
            category: "corporate_treasury",
            severity: "low",
            actionableRecommendation: "Consult with treasury manager to explore investment options.",
            timestamp: "2024-07-22T19:00:00Z"
        }
    ]
};

export const API_EXAMPLE_FRAUD_RULES: FraudRule[] = [
    {
        id: "fraud_rule_high_value_inactive",
        name: "High Value Transaction from Inactive Account",
        description: "Flags transactions over a certain threshold from accounts that have been inactive for a specified period.",
        status: "active",
        severity: "High",
        criteria: {
            transactionAmountMin: 5000,
            accountInactivityDays: 90,
            transactionType: "debit",
            countryOfOrigin: ["US", "CA"]
        },
        action: {
            type: "block",
            details: "Block transaction and send critical alert to fraud team."
        },
        createdAt: "2024-05-01T10:00:00Z",
        lastUpdated: "2024-07-20T11:30:00Z"
    }
];

export const API_EXAMPLE_WEBHOOKS: WebhookSubscription[] = [
    {
        id: "whsub_devtool_finance_events",
        callbackUrl: "https://my-app.com/webhooks/demobank-events",
        events: ["transaction.created", "account.updated", "user.login_failed"],
        status: "active",
        lastTriggered: "2024-07-22T17:00:00Z",
        failureCount: 0
    }
];

export const API_EXAMPLE_API_KEYS: APIKey[] = [
    {
        id: "api_key_dev_app_01",
        prefix: "db_pk_test_",
        status: "active",
        createdAt: "2024-01-01T10:00:00Z",
        expiresAt: "2025-01-01T10:00:00Z",
        scopes: ["read:accounts", "write:payments"],
        lastUsed: "2024-07-22T17:15:00Z"
    }
];
