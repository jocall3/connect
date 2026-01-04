
export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  date: string;
  carbonFootprint?: number;
  merchantDetails?: {
      name: string;
      logoUrl?: string;
      website?: string;
      address?: any;
  };
  location?: any;
  aiCategoryConfidence?: number;
  paymentChannel?: string;
  disputeStatus?: string;
  tags?: string[];
  receiptUrl?: string;
  notes?: string;
}

// --- EIP-6963 & Web3 Interfaces ---

export interface EIP6963ProviderInfo {
  rdns: string;
  uuid: string;
  name: string;
  icon: string;
}

export interface EIP6963ProviderDetail {
  info: EIP6963ProviderInfo;
  provider: EIP1193Provider;
}

export interface EIP6963AnnounceProviderEvent extends CustomEvent {
  detail: {
    info: EIP6963ProviderInfo;
    provider: Readonly<EIP1193Provider>;
  };
}

export interface EIP1193Provider {
  isStatus?: boolean;
  host?: string;
  path?: string;
  sendAsync?: (
    request: { method: string; params?: Array<unknown> },
    callback: (error: Error | null, response: unknown) => void
  ) => void;
  send?: (
    request: { method: string; params?: Array<unknown> },
    callback: (error: Error | null, response: unknown) => void
  ) => void;
  request: (request: {
    method: string;
    params?: Array<unknown>;
  }) => Promise<unknown>;
  on: (eventName: string, handler: (...args: any[]) => void) => void;
  removeListener: (eventName: string, handler: (...args: any[]) => void) => void;
}

declare global {
  interface WindowEventMap {
    "eip6963:announceProvider": EIP6963AnnounceProviderEvent;
  }
}

export interface Asset {
  name: string;
  value: number;
  color: string;
  esgRating?: number;
  description?: string;
  performanceYTD?: number;
  ticker?: string; // Added for compatibility
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  urgency: 'low' | 'medium' | 'high';
  chartData?: { name: string; value: number }[];
  category?: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  actionableRecommendation?: string;
  timestamp?: string;
}

export interface BudgetCategory {
    id: string;
    name: string;
    limit: number;
    spent: number;
    color: string;
    remaining?: number; // Added from API spec
    alertThreshold?: number;
    period?: string;
    startDate?: string;
    endDate?: string;
    status?: string;
}

export interface GamificationState {
    score: number;
    level: number;
    levelName: string;
    progress: number;
    credits: number;
}

export interface AIPlanStep {
    title: string;
    description: string;
    timeline: string;
    status?: string;
    category?: string; // Merged from different plan types
}

export interface AIPlan {
    title?: string;
    summary?: string;
    feasibilitySummary?: string; // Merged
    monthlyContribution?: number; // Merged
    steps: AIPlanStep[];
    planId?: string; // Added
}

export type IllusionType = 'none' | 'aurora';

export interface LinkedAccount {
  id: string;
  name: string;
  mask: string;
  institutionName?: string;
  type?: string;
  subtype?: string;
  currency?: string;
  currentBalance?: number;
  availableBalance?: number;
  lastUpdated?: string;
  externalId?: string;
}

export interface AIQuestion {
    id:string;
    question: string;
    category: string;
    isRequired?: boolean;
}

export enum WeaverStage {
    Pitch = 'pitch',
    Analysis = 'analysis',
    Test = 'test',
    FinalReview = 'final_review',
    Approved = 'approved',
    Error = 'error',
}

export interface QuantumWeaverState {
    stage: WeaverStage;
    businessPlan: string;
    feedback: string;
    questions: AIQuestion[];
    loanAmount: number;
    coachingPlan: AIPlan | null;
    error: string | null;
    // New fields from API
    pitchId?: string;
    statusMessage?: string;
    lastUpdated?: string;
    aiFinancialModel?: any;
    aiMarketAnalysis?: any;
    aiRiskAssessment?: any;
}

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  nextPayment: string;
  iconName: string;
}

export interface CreditScore {
  score: number;
  change: number;
  rating: 'Excellent' | 'Good' | 'Fair' | 'Poor';
}

export interface UpcomingBill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
}

export interface SavingsGoal {
  id:string;
  name: string;
  target: number;
  saved: number;
  iconName: string;
}

export interface MarketMover {
    ticker: string;
    name: string;
    change: number;
    price: number;
}

export interface MarketplaceProduct {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  aiJustification: string;
  provider?: string;
  description?: string;
  rating?: number;
  aiPersonalizationScore?: number;
  offerDetails?: any;
}

export interface DetectedSubscription {
  name: string;
  estimatedAmount: number;
  lastCharged: string;
}

export interface CryptoAsset {
  ticker: string;
  name: string;
  value: number;
  amount: number;
  color: string;
  contractAddress?: string;
}

export interface NFTAsset {
  id: string;
  name: string;
  imageUrl: string;
  contractAddress: string;
  collectionName?: string;
  description?: string;
  blockchainNetwork?: string;
  tokenId?: string;
  lastSalePriceUSD?: number;
  estimatedValueUSD?: number;
  attributes?: any[];
}

export interface VirtualCard {
  cardNumber: string;
  cvv: string;
  expiry: string;
  holderName: string;
}

export type PaymentOperationStatus = 'Initiated' | 'Processing' | 'Completed' | 'Failed';

export interface PaymentOperation {
  id: string;
  description: string;
  amount: number;
  status: PaymentOperationStatus;
  type: 'ACH' | 'Wire' | 'Crypto';
  date: string;
  sourceCurrency?: string;
  targetAmount?: number;
  targetCurrency?: string;
  fxRateApplied?: number;
  txHash?: string; // Added for crypto tracking
}

export interface CorporateCardControls {
    atm: boolean;
    contactless: boolean;
    online: boolean;
    monthlyLimit: number;
    internationalTransactions?: boolean;
    dailyLimit?: number;
    singleTransactionLimit?: number;
    merchantCategoryRestrictions?: string[];
    vendorRestrictions?: string[];
}

export interface CorporateCard {
    id: string;
    holderName: string;
    cardNumberMask: string;
    status: 'Active' | 'Suspended' | 'Lost';
    frozen: boolean;
    controls: CorporateCardControls;
    expirationDate?: string;
    cardType?: 'physical' | 'virtual';
    associatedEmployeeId?: string;
    currency?: string;
}

export interface CorporateTransaction {
    id: string;
    cardId?: string;
    accountId?: string;
    holderName?: string;
    merchant?: string; // mapped from merchantDetails.name in API
    description?: string;
    amount: number;
    status: 'Pending' | 'Approved'; // Simplified
    timestamp: string;
}

export interface RewardPoints {
    balance: number;
    lastEarned: number;
    lastRedeemed: number;
    currency: string;
}

export interface Notification {
    id: string;
    message: string;
    timestamp: string;
    read: boolean;
    view?: View;
    title?: string;
    type?: string;
    severity?: string;
    actionableLink?: string;
}

export interface Counterparty {
    id: string;
    name: string;
    email: string | null;
    send_remittance_advice: boolean;
    accounts: {
        id: string;
        party_name: string;
        account_details: {
            account_number_safe: string;
        }[];
    }[];
    created_at: string;
}


export enum View {
    Dashboard = 'dashboard',
    Transactions = 'transactions',
    SendMoney = 'send-money',
    Budgets = 'budgets',
    Investments = 'investments',
    SASPlatforms = 'the-vision',
    AIAdvisor = 'ai-advisor',
    QuantumWeaver = 'quantum-weaver',
    AIAdStudio = 'ai-ad-studio',
    Crypto = 'crypto',
    Goals = 'goals',
    Marketplace = 'marketplace',
    Security = 'security',
    Personalization = 'personalization',
    CardCustomization = 'card-customization',
    OpenBanking = 'open-banking',
    CorporateCommand = 'corporate-command',
    APIIntegration = 'api-integration',
    Rewards = 'rewards',
    CreditHealth = 'credit-health',
    Settings = 'settings',
    FinancialDemocracy = 'financial-democracy',
}

export interface AIGoalPlanStep {
    title: string;
    description: string;
    category: 'Savings' | 'Budgeting' | 'Investing' | 'Income';
}

export interface AIGoalPlan {
    feasibilitySummary: string;
    monthlyContribution: number;
    steps: AIGoalPlanStep[];
}

export type Contribution = {
    id: string;
    amount: number;
    date: string;
    type: 'manual' | 'recurring';
};

export interface FinancialGoal {
    id: string;
    name: string;
    targetAmount: number;
    targetDate: string;
    currentAmount: number;
    iconName: string;
    plan: AIGoalPlan | null;
    contributions?: Contribution[];
    type?: string;
    progressPercentage?: number;
    status?: string;
    contributingAccounts?: string[];
    riskTolerance?: string;
    aiStrategicPlan?: any;
    aiInsights?: any[];
}

export interface RewardItem {
    id: string;
    name: string;
    cost: number; // in reward points
    type: 'cashback' | 'giftcard' | 'impact';
    description: string;
    iconName: string; // for an icon
}

export type APIProvider = 'Plaid' | 'Stripe' | 'Marqeta' | 'Modern Treasury' | 'Google Gemini';

export interface APIStatus {
    provider: APIProvider;
    status: 'Operational' | 'Degraded Performance' | 'Partial Outage' | 'Major Outage';
    responseTime: number; // in ms
}

export interface CreditFactor {
    name: 'Payment History' | 'Credit Utilization' | 'Credit Age' | 'New Credit' | 'Credit Mix';
    status: 'Excellent' | 'Good' | 'Fair' | 'Poor';
    description: string;
}

// --- New Interfaces from API Spec ---

export interface UserProfile {
    id: string;
    name: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    address: any;
    loyaltyTier: string;
    loyaltyPoints: number;
    gamificationLevel: number;
    aiPersona: string;
    securityStatus: any;
    preferences: any;
    identityVerified: boolean;
}

export interface AccountDetails extends LinkedAccount {
    accountHolder: string;
    interestRate?: number;
    openedDate?: string;
    transactionsCount?: number;
    projectedCashFlow?: any;
    balanceHistory?: any[];
}

export interface Portfolio {
    id: string;
    name: string;
    type: string;
    currency: string;
    totalValue: number;
    unrealizedGainLoss: number;
    todayGainLoss: number;
    lastUpdated: string;
    riskTolerance: string;
    aiPerformanceInsights?: any[];
    holdings: any[];
}

export interface SimulationResult {
    simulationId: string;
    narrativeSummary: string;
    keyImpacts: any[];
    recommendations?: any[];
    riskAnalysis?: any;
    overallSummary?: string;
    scenarioResults?: any[];
}

export interface CorporateAnomaly {
    id: string;
    description: string;
    details: string;
    severity: string;
    status: string;
    entityType: string;
    entityId: string;
    timestamp: string;
    riskScore: number;
    aiConfidenceScore: number;
    recommendedAction: string;
    relatedTransactions?: string[];
}

export interface ComplianceReport {
    auditId: string;
    status: string;
    auditDate: string;
    periodCovered: any;
    overallComplianceScore: number;
    summary: string;
    findings: any[];
    recommendedActions: any[];
}

export interface CashFlowForecast {
    forecastId: string;
    period: string;
    currency: string;
    overallStatus: string;
    projectedBalances: any[];
    inflowForecast: any;
    outflowForecast: any;
    liquidityRiskScore: number;
    aiRecommendations: any[];
}

export interface FraudRule {
    id: string;
    name: string;
    description: string;
    status: string;
    severity: string;
    criteria: any;
    action: any;
    createdAt: string;
    lastUpdated: string;
}

export interface WebhookSubscription {
    id: string;
    callbackUrl: string;
    events: string[];
    status: string;
    lastTriggered: string;
    failureCount: number;
}

export interface APIKey {
    id: string;
    prefix: string;
    status: string;
    createdAt: string;
    expiresAt?: string;
    scopes: string[];
    lastUsed: string;
}
