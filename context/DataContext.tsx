
import React, { createContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import type { Transaction, Asset, BudgetCategory, GamificationState, IllusionType, LinkedAccount, QuantumWeaverState, AIPlan, AIQuestion, Subscription, CreditScore, UpcomingBill, SavingsGoal, MarketMover, MarketplaceProduct, FinancialGoal, AIGoalPlan, Contribution, CryptoAsset, VirtualCard, PaymentOperation, AIInsight, CorporateCard, CorporateTransaction, RewardPoints, Notification, NFTAsset, RewardItem, APIStatus, CreditFactor, CorporateCardControls, Counterparty, UserProfile, AccountDetails, Portfolio, EIP6963ProviderDetail, EIP1193Provider } from '../types';
import { View, WeaverStage } from '../types';
import { MOCK_TRANSACTIONS, MOCK_ASSETS, MOCK_IMPACT_INVESTMENTS, MOCK_BUDGETS, MOCK_SUBSCRIPTIONS, MOCK_CREDIT_SCORE, MOCK_UPCOMING_BILLS, MOCK_SAVINGS_GOALS, MOCK_MARKET_MOVERS, MOCK_FINANCIAL_GOALS, MOCK_CRYPTO_ASSETS, MOCK_PAYMENT_OPERATIONS, MOCK_CORPORATE_CARDS, MOCK_CORPORATE_TRANSACTIONS, MOCK_REWARD_POINTS, MOCK_NOTIFICATIONS, MOCK_REWARD_ITEMS, MOCK_API_STATUS, MOCK_CREDIT_FACTORS, MOCK_COUNTERPARTIES } from '../data/mockData';
import { quantumClient, QuantumClient } from '../services/QuantumClient';
import { useSyncProviders } from '../hooks/useSyncProviders';
import { formatBalance } from '../utils/web3Utils';

const LEVEL_NAMES = ["Financial Novice", "Budgeting Apprentice", "Savings Specialist", "Investment Adept", "Wealth Master"];
const SCORE_PER_LEVEL = 200;

interface WalletInfo {
    address: string;
    balance: number; // ETH
    chainId?: number;
    provider?: EIP1193Provider;
}

interface IDataContext {
  transactions: Transaction[];
  assets: Asset[];
  impactInvestments: Asset[];
  budgets: BudgetCategory[];
  addBudget: (budget: Omit<BudgetCategory, 'id' | 'spent' | 'color'>) => void;
  gamification: GamificationState;
  impactData: {
    treesPlanted: number;
    spendingForNextTree: number;
    progressToNextTree: number;
  };
  customBackgroundUrl: string | null;
  setCustomBackgroundUrl: (url: string) => void;
  addTransaction: (tx: Transaction) => void;
  activeIllusion: IllusionType;
  setActiveIllusion: (illusion: IllusionType) => void;
  linkedAccounts: LinkedAccount[];
  unlinkAccount: (id: string) => void;
  handlePlaidSuccess: (publicToken: string, metadata: any) => void;
  weaverState: QuantumWeaverState;
  pitchBusinessPlan: (plan: string) => Promise<void>;
  simulateTestPass: () => Promise<void>;
  subscriptions: Subscription[];
  creditScore: CreditScore;
  upcomingBills: UpcomingBill[];
  savingsGoals: SavingsGoal[];
  marketMovers: MarketMover[];
  financialGoals: FinancialGoal[];
  addFinancialGoal: (goalData: Omit<FinancialGoal, 'id' | 'plan' | 'currentAmount'>) => void;
  contributeToGoal: (goalId: string, amount: number) => void;
  generateGoalPlan: (goalId: string) => Promise<void>;
  cryptoAssets: CryptoAsset[];
  paymentOperations: PaymentOperation[];
  walletInfo: WalletInfo | null;
  virtualCard: VirtualCard | null;
  connectWallet: (providerWithInfo: EIP6963ProviderDetail) => Promise<void>;
  disconnectWallet: () => void;
  sendCryptoTransaction: (to: string, amount: string) => Promise<string>;
  issueCard: () => void;
  buyCrypto: (usdAmount: number, cryptoTicker: string) => void;
  aiInsights: AIInsight[];
  isInsightsLoading: boolean;
  corporateCards: CorporateCard[];
  corporateTransactions: CorporateTransaction[];
  toggleCorporateCardFreeze: (cardId: string) => void;
  updateCorporateCard: (cardId: string, newControls: CorporateCardControls, newFrozenState: boolean) => void;
  rewardPoints: RewardPoints;
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  isImportingData: boolean;
  nftAssets: NFTAsset[];
  mintNFT: (name: string, imageUrl: string) => void;
  mintToken: (name: string, ticker: string, amount: number) => void;
  initiatePayment: (details: Omit<PaymentOperation, 'id' | 'status' | 'date'>) => void;
  rewardItems: RewardItem[];
  redeemReward: (item: RewardItem) => boolean;
  apiStatus: APIStatus[];
  creditFactors: CreditFactor[];
  geminiApiKey: string | null;
  setGeminiApiKey: (key: string) => void;
  modernTreasuryApiKey: string | null;
  setModernTreasuryApiKey: (key: string) => void;
  modernTreasuryOrganizationId: string | null;
  setModernTreasuryOrganizationId: (id: string) => void;
  counterparties: Counterparty[];
  addCounterparty: (data: { name: string, email: string, accountNumber: string, routingNumber: string }) => Promise<void>;
  client: QuantumClient;
  userProfile: UserProfile | null;
  detectedProviders: EIP6963ProviderDetail[];
  isWalletConnectModalOpen: boolean;
  setWalletConnectModalOpen: (isOpen: boolean) => void;
}

export const DataContext = createContext<IDataContext | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const COST_PER_TREE = 250;

  // Initialize state with default MOCK data for immediate rendering, but we will fetch fresh data.
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [assets, setAssets] = useState<Asset[]>(MOCK_ASSETS);
  const [impactInvestments, setImpactInvestments] = useState<Asset[]>(MOCK_IMPACT_INVESTMENTS);
  const [budgets, setBudgets] = useState<BudgetCategory[]>(MOCK_BUDGETS);
  const [treesPlanted, setTreesPlanted] = useState<number>(12);
  const [spendingForNextTree, setSpendingForNextTree] = useState<number>(170);
  const [gamification, setGamification] = useState<GamificationState>({
      score: 450,
      level: 3,
      levelName: "Savings Specialist",
      progress: 25,
      credits: 225,
  });
  const [customBackgroundUrl, setCustomBackgroundUrlState] = useState<string | null>(() => {
      return localStorage.getItem('customBackgroundUrl');
  });
  const [activeIllusion, setActiveIllusionState] = useState<IllusionType>(
    () => (localStorage.getItem('activeIllusion') as IllusionType) || 'none'
  );
  const [linkedAccounts, setLinkedAccounts] = useState<LinkedAccount[]>([]);
  const [weaverState, setWeaverState] = useState<QuantumWeaverState>({
    stage: WeaverStage.Pitch,
    businessPlan: '',
    feedback: '',
    questions: [],
    loanAmount: 0,
    coachingPlan: null,
    error: null,
  });

  const [geminiApiKey, setGeminiApiKeyState] = useState<string | null>(() => {
      return localStorage.getItem('geminiApiKey');
  });
    
  const [modernTreasuryApiKey, setModernTreasuryApiKey_] = useState<string | null>(() => localStorage.getItem('modernTreasuryApiKey'));
  const [modernTreasuryOrganizationId, setModernTreasuryOrganizationId_] = useState<string | null>(() => localStorage.getItem('modernTreasuryOrganizationId'));
  
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // EIP-6963 Providers
  const detectedProviders = useSyncProviders();
  const [isWalletConnectModalOpen, setWalletConnectModalOpen] = useState(false);

  const setGeminiApiKey = (key: string) => {
      if (key) {
          localStorage.setItem('geminiApiKey', key);
          setGeminiApiKeyState(key);
      } else {
          localStorage.removeItem('geminiApiKey');
          setGeminiApiKeyState(null);
      }
  };
    
  const setModernTreasuryApiKey = (key: string) => {
      if (key) {
          localStorage.setItem('modernTreasuryApiKey', key);
          setModernTreasuryApiKey_(key);
      } else {
          localStorage.removeItem('modernTreasuryApiKey');
          setModernTreasuryApiKey_(null);
      }
  };

  const setModernTreasuryOrganizationId = (id: string) => {
    if (id) {
        localStorage.setItem('modernTreasuryOrganizationId', id);
        setModernTreasuryOrganizationId_(id);
    } else {
        localStorage.removeItem('modernTreasuryOrganizationId');
        setModernTreasuryOrganizationId_(null);
    }
  };

  // State for new dashboard widgets
  const [subscriptions] = useState<Subscription[]>(MOCK_SUBSCRIPTIONS);
  const [creditScore] = useState<CreditScore>(MOCK_CREDIT_SCORE);
  const [upcomingBills] = useState<UpcomingBill[]>(MOCK_UPCOMING_BILLS);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(MOCK_SAVINGS_GOALS);
  const [marketMovers] = useState<MarketMover[]>(MOCK_MARKET_MOVERS);
  const [rewardPoints, setRewardPoints] = useState<RewardPoints>(MOCK_REWARD_POINTS);
  
  // State for Financial Goals
  const [financialGoals, setFinancialGoals] = useState<FinancialGoal[]>(MOCK_FINANCIAL_GOALS);

  // State for Crypto & Web3 Hub
  const [cryptoAssets, setCryptoAssets] = useState<CryptoAsset[]>(MOCK_CRYPTO_ASSETS);
  const [nftAssets, setNftAssets] = useState<NFTAsset[]>([]);
  const [paymentOperations, setPaymentOperations] = useState<PaymentOperation[]>(MOCK_PAYMENT_OPERATIONS);
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [virtualCard, setVirtualCard] = useState<VirtualCard | null>(null);

  // State for dynamic AI insights
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);
  const [isInsightsLoading, setIsInsightsLoading] = useState(false);
  const [isImportingData, setIsImportingData] = useState(false);

  // State for Corporate Command Center
  const [corporateCards, setCorporateCards] = useState<CorporateCard[]>(MOCK_CORPORATE_CARDS);
  const [corporateTransactions, setCorporateTransactions] = useState<CorporateTransaction[]>(MOCK_CORPORATE_TRANSACTIONS);
  const [counterparties, setCounterparties] = useState<Counterparty[]>(MOCK_COUNTERPARTIES);


  // State for new interactive features
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  
  // State for new views
  const [rewardItems] = useState<RewardItem[]>(MOCK_REWARD_ITEMS);
  const [apiStatus, setApiStatus] = useState<APIStatus[]>(MOCK_API_STATUS);
  const [creditFactors] = useState<CreditFactor[]>(MOCK_CREDIT_FACTORS);

  // --- FETCH INITIAL DATA FROM API ---
  useEffect(() => {
      const fetchData = async () => {
          try {
              // Parallel data fetching for efficiency
              const [
                  userProfileData,
                  accountsData,
                  transactionsData,
                  portfoliosData,
                  budgetsData,
                  corpCardsData,
                  corpAnomaliesData
              ] = await Promise.allSettled([
                  quantumClient.users.getMe(),
                  quantumClient.accounts.list(),
                  quantumClient.transactions.list(),
                  quantumClient.investments.getPortfolios(),
                  quantumClient.budgets.list(),
                  quantumClient.corporate.cards.list(),
                  quantumClient.corporate.anomalies.list()
              ]);

              // Handle User Profile
              if (userProfileData.status === 'fulfilled') {
                  setUserProfile(userProfileData.value);
                  // Sync gamification state if present in profile
                  if (userProfileData.value.gamificationLevel) {
                      setGamification(prev => ({...prev, level: userProfileData.value.gamificationLevel, score: userProfileData.value.loyaltyPoints}));
                  }
              }

              // Handle Accounts
              if (accountsData.status === 'fulfilled' && accountsData.value.data) {
                  setLinkedAccounts(accountsData.value.data);
              }

              // Handle Transactions
              if (transactionsData.status === 'fulfilled' && transactionsData.value.data) {
                  setTransactions(transactionsData.value.data);
              }

              // Handle Portfolios / Assets
              if (portfoliosData.status === 'fulfilled' && portfoliosData.value.data) {
                  const portfolioAssets: Asset[] = [];
                  portfoliosData.value.data.forEach((p: any) => {
                      if (p.holdings) {
                          p.holdings.forEach((h: any) => {
                              portfolioAssets.push({
                                  name: h.name,
                                  value: h.marketValue,
                                  color: '#06b6d4', // Default color, ideally from API
                                  ticker: h.symbol,
                                  performanceYTD: 5 // Mock performance if missing
                              });
                          });
                      }
                  });
                  if (portfolioAssets.length > 0) {
                      setAssets(portfolioAssets);
                  }
              }

              // Handle Budgets
              if (budgetsData.status === 'fulfilled' && budgetsData.value.data) {
                  setBudgets(budgetsData.value.data);
              }

              // Handle Corporate Cards
              if (corpCardsData.status === 'fulfilled' && corpCardsData.value.data) {
                  setCorporateCards(corpCardsData.value.data);
              }

          } catch (error) {
              console.error("Failed to fetch initial data from Quantum API:", error);
          }
      };

      fetchData();
  }, []);


  useEffect(() => {
    setApiStatus(prev => prev.map(s => {
        if (s.provider === 'Google Gemini') {
            return { ...s, status: geminiApiKey ? 'Operational' : 'Major Outage' };
        }
        if (s.provider === 'Modern Treasury') {
            return { ...s, status: (modernTreasuryApiKey && modernTreasuryOrganizationId) ? 'Operational' : 'Major Outage' };
        }
        return s;
    }));
  }, [geminiApiKey, modernTreasuryApiKey, modernTreasuryOrganizationId]);


  const setCustomBackgroundUrl = (url: string) => {
      localStorage.setItem('customBackgroundUrl', url);
      setCustomBackgroundUrlState(url);
      localStorage.setItem('activeIllusion', 'none');
      setActiveIllusionState('none');
  };

  const setActiveIllusion = (illusion: IllusionType) => {
    localStorage.setItem('activeIllusion', illusion);
    setActiveIllusionState(illusion);
    if (illusion !== 'none') {
      localStorage.removeItem('customBackgroundUrl');
      setCustomBackgroundUrlState(null);
    }
  };
  
  const updateGamification = (points: number) => {
    setGamification(prev => {
        const newScore = prev.score + points;
        const newLevel = Math.floor(newScore / SCORE_PER_LEVEL) + 1;
        const newProgress = ((newScore % SCORE_PER_LEVEL) / SCORE_PER_LEVEL) * 100;
        const newLevelName = LEVEL_NAMES[Math.min(newLevel - 1, LEVEL_NAMES.length - 1)];
        const newCredits = prev.credits + (points > 0 ? Math.floor(points / 2) : 0);

        return { score: newScore, level: newLevel, levelName: newLevelName, progress: newProgress, credits: newCredits };
    });
  };

  const generateDashboardInsights = useCallback(async () => {
    setIsInsightsLoading(true);
     if (!geminiApiKey) {
        setAiInsights([{ id: 'error_no_key', title: 'API Key Not Set', description: 'Please configure your Google Gemini API key in the API Status view.', urgency: 'high' }]);
        setIsInsightsLoading(false);
        return;
    }
    try {
        const ai = new GoogleGenAI({ apiKey: geminiApiKey });
        const recentTransactionsSummary = transactions.slice(0, 10).map(t => `${t.description}: $${t.amount.toFixed(2)} (${t.type})`).join(', ');
        
        const prompt = `You are Quantum, a proactive AI financial advisor. Analyze the user's recent transactions to generate 3 diverse, actionable insights. Your insights must be concise. If an insight is about high spending, provide chartData for the top 3 items. Format your response as a JSON object that strictly adheres to the provided schema. Do not include any text outside of the JSON object.

Recent Transactions: ${recentTransactionsSummary}`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        insights: {
                            type: Type.ARRAY,
                            description: "A list of 3 diverse financial insights.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    id: { type: Type.STRING, description: "A unique identifier for the insight, e.g., 'insight_1'." },
                                    title: { type: Type.STRING, description: "A short, catchy title for the insight (max 10 words)." },
                                    description: { type: Type.STRING, description: "A concise, user-friendly description of the insight (max 2 sentences)." },
                                    urgency: { type: Type.STRING, description: "The urgency level of the insight.", enum: ['low', 'medium', 'high'] },
                                    chartData: {
                                        type: Type.ARRAY,
                                        description: "Optional. If the insight is about spending, provide data for a bar chart. Include the top 3 items.",
                                        nullable: true,
                                        items: {
                                            type: Type.OBJECT,
                                            properties: {
                                                name: { type: Type.STRING, description: "The name of the item for the chart (e.g., a specific transaction description)." },
                                                value: { type: Type.NUMBER, description: "The value (amount) for the chart." }
                                            },
                                            required: ["name", "value"]
                                        }
                                    }
                                },
                                required: ["id", "title", "description", "urgency"]
                            }
                        }
                    },
                    required: ["insights"]
                }
            }
        });
        
        const parsedResponse = JSON.parse(response.text);
        if (parsedResponse.insights) {
            setAiInsights(parsedResponse.insights);
        }

    } catch (error) {
        console.error("Failed to generate AI insights:", error);
        // Fallback to a default insight on error
        setAiInsights([{ id: 'error_1', title: 'Analysis Paused', description: 'Could not fetch fresh insights at this time. Displaying last known data.', urgency: 'low' }]);
    } finally {
        setIsInsightsLoading(false);
    }
}, [transactions, geminiApiKey]);

useEffect(() => {
    // Only generate insights if we have data or api key
    if (geminiApiKey) {
        generateDashboardInsights(); 
        const intervalId = setInterval(generateDashboardInsights, 35000);
        return () => clearInterval(intervalId);
    }
}, [generateDashboardInsights, geminiApiKey]);

  const handlePlaidSuccess = (publicToken: string, metadata: any) => {
    setIsImportingData(true);
    console.log("Plaid Link Success!", { publicToken, metadata });

    const newAccount: LinkedAccount = {
        id: metadata.institution.institution_id,
        name: metadata.institution.name,
        mask: metadata.accounts[0].mask,
    };
    
    if (!linkedAccounts.some(acc => acc.id === newAccount.id)) {
        setLinkedAccounts(prev => [...prev, newAccount]);
    }
    
    // In a real app, we would send the publicToken to the backend here.
    // For this demo, we simulate fetching new data after a delay.
    setTimeout(() => {
        // Fetch fresh data from API to simulate sync
        quantumClient.transactions.list().then(res => {
             if(res.data && res.data.length > 0) setTransactions(res.data);
             setIsImportingData(false);
        }).catch(err => {
             console.error("Failed to sync transactions", err);
             setIsImportingData(false);
        });
    }, 2500);
  };

  const addTransaction = (tx: Transaction) => {
    setTransactions(prev => [tx, ...prev]);
    
    if (tx.type === 'expense') {
        const spent = tx.amount;
        setSpendingForNextTree(prev => {
            let remaining = prev - spent;
            if (remaining <= 0) {
                const treesToAdd = Math.floor(Math.abs(remaining) / COST_PER_TREE) + 1;
                setTreesPlanted(t => t + treesToAdd);
                remaining = COST_PER_TREE - (Math.abs(remaining) % COST_PER_TREE);
            }
            return remaining;
        });
        
        // Update Budget logic if matching category found
        setBudgets(prev => prev.map(b => {
            if (b.name === tx.category) {
                return { ...b, spent: b.spent + tx.amount, remaining: (b.remaining || 0) - tx.amount };
            }
            return b;
        }));
    }
    
    updateGamification(10);
  };

  const addBudget = (budgetData: Omit<BudgetCategory, 'id' | 'spent' | 'color'>) => {
      const newBudget: BudgetCategory = {
          ...budgetData,
          id: `budget_${Date.now()}`,
          spent: 0,
          color: '#' + Math.floor(Math.random()*16777215).toString(16),
          remaining: budgetData.limit,
          status: 'active'
      };
      setBudgets(prev => [...prev, newBudget]);
  };

  const unlinkAccount = (id: string) => {
      setLinkedAccounts(prev => prev.filter(acc => acc.id !== id));
  };

  const pitchBusinessPlan = async (plan: string) => {
      setWeaverState(prev => ({ ...prev, stage: WeaverStage.Analysis, businessPlan: plan }));
      
      try {
          const response = await quantumClient.ai.incubator.submitPitch({ 
              businessPlan: plan, 
              financialProjections: {}, // Mock data
              foundingTeam: [], // Mock data
              marketOpportunity: "High potential" // Mock data
          }) as any;
          
          if (response.pitchId) {
               // Simulate transition to feedback/questions
               setTimeout(async () => {
                   try {
                       const details: any = await quantumClient.ai.incubator.getPitchDetails(response.pitchId);
                       setWeaverState(prev => ({
                           ...prev,
                           stage: WeaverStage.Test,
                           questions: details.questions || [
                               { id: 'q1', question: "How does your solution scale?", category: "Technology" },
                               { id: 'q2', question: "What is your customer acquisition cost?", category: "Market" }
                           ],
                           feedback: details.feedbackSummary || "Initial analysis complete. Proceeding to detailed assessment."
                       }));
                   } catch (e) {
                       console.error(e);
                   }
               }, 3000);
          }
      } catch (error) {
          setWeaverState(prev => ({ ...prev, stage: WeaverStage.Error, error: "Failed to submit plan to Quantum Weaver." }));
      }
  };

  const simulateTestPass = async () => {
      setWeaverState(prev => ({ ...prev, stage: WeaverStage.FinalReview }));
      setTimeout(() => {
          setWeaverState(prev => ({
              ...prev,
              stage: WeaverStage.Approved,
              loanAmount: 1500000,
              coachingPlan: {
                  summary: "Your plan shows high potential. We've outlined a roadmap for your first 6 months.",
                  monthlyContribution: 0, 
                  steps: [
                      { title: "Incorporate Entity", description: "Form a C-Corp in Delaware.", timeline: "Week 1" },
                      { title: "Hire CTO", description: "Recruit a technical co-founder.", timeline: "Month 1" },
                      { title: "MVP Development", description: "Build initial prototype.", timeline: "Month 3" }
                  ]
              }
          }));
          updateGamification(500);
      }, 4000);
  };
  
  const addFinancialGoal = (goalData: Omit<FinancialGoal, 'id' | 'plan' | 'currentAmount'>) => {
      const newGoal: FinancialGoal = {
          id: `goal_${Date.now()}`,
          ...goalData,
          currentAmount: 0,
          plan: null,
      };
      setFinancialGoals(prev => [...prev, newGoal]);
  };

  const contributeToGoal = (goalId: string, amount: number) => {
      setFinancialGoals(prev => prev.map(g => {
          if (g.id === goalId) {
              const newAmount = g.currentAmount + amount;
              // Mock contribution history
              const newContribution: Contribution = {
                  id: `contrib_${Date.now()}`,
                  amount: amount,
                  date: new Date().toISOString(),
                  type: 'manual'
              };
              const updatedGoal = { ...g, currentAmount: newAmount, contributions: [...(g.contributions || []), newContribution] };
              return updatedGoal;
          }
          return g;
      }));
      addTransaction({
          id: `tx_goal_${Date.now()}`,
          type: 'expense',
          category: 'Savings',
          description: `Transfer to Goal`,
          amount: amount,
          date: new Date().toISOString().split('T')[0],
      });
  };

  const generateGoalPlan = async (goalId: string) => {
      // Find goal
      const goal = financialGoals.find(g => g.id === goalId);
      if(!goal) return;

      // Mock AI generation delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const mockPlan: AIGoalPlan = {
          feasibilitySummary: `Based on your current income and spending, reaching $${goal.targetAmount} by ${new Date(goal.targetDate).toLocaleDateString()} is ambitious but achievable.`,
          monthlyContribution: Math.ceil((goal.targetAmount - goal.currentAmount) / 24), // Rough calc
          steps: [
              { title: "Optimize Subscriptions", description: "Cancel unused streaming services to free up $50/mo.", category: "Budgeting" },
              { title: "Automate Transfers", description: `Set up auto-transfer of your monthly contribution.`, category: "Savings" }
          ]
      };

      setFinancialGoals(prev => prev.map(g => g.id === goalId ? { ...g, plan: mockPlan } : g));
  };
  
  // Real Web3 Connection Logic
  const connectWallet = async (providerWithInfo: EIP6963ProviderDetail) => {
      try {
          const accounts = await providerWithInfo.provider.request({ method: "eth_requestAccounts" }) as string[];
          const chainId = await providerWithInfo.provider.request({ method: "eth_chainId" }) as string;
          const balanceHex = await providerWithInfo.provider.request({ method: "eth_getBalance", params: [accounts[0], "latest"] }) as string;
          
          if (accounts?.[0]) {
              setWalletInfo({
                  address: accounts[0],
                  balance: parseFloat(formatBalance(balanceHex)),
                  chainId: parseInt(chainId),
                  provider: providerWithInfo.provider
              });
              
              // Listen for chain/account changes
              providerWithInfo.provider.on('accountsChanged', (newAccounts: any) => {
                  if (newAccounts.length > 0) {
                      // Re-fetch balance
                      providerWithInfo.provider.request({ method: "eth_getBalance", params: [newAccounts[0], "latest"] })
                      .then((newBalance: any) => {
                          setWalletInfo(prev => prev ? { ...prev, address: newAccounts[0], balance: parseFloat(formatBalance(newBalance)) } : null);
                      });
                  } else {
                      setWalletInfo(null);
                  }
              });
              
              providerWithInfo.provider.on('chainChanged', (newChainId: any) => {
                  setWalletInfo(prev => prev ? { ...prev, chainId: parseInt(newChainId) } : null);
              });
          }
      } catch (error) {
          console.error("Failed to connect wallet:", error);
          alert("Failed to connect wallet. Please try again.");
      }
  };

  const disconnectWallet = () => {
      setWalletInfo(null);
  };

  // Real Transaction Sending Logic with Verification
  const sendCryptoTransaction = async (to: string, amount: string): Promise<string> => {
      if (!walletInfo?.provider || !walletInfo.address) throw new Error("Wallet not connected");
      
      const weiAmount = "0x" + BigInt(Math.floor(parseFloat(amount) * 1e18)).toString(16);
      
      try {
          const txHash = await walletInfo.provider.request({
              method: 'eth_sendTransaction',
              params: [
                  {
                      from: walletInfo.address,
                      to: to,
                      value: weiAmount,
                  },
              ],
          }) as string;
          
          // Optimistically add to transaction history
          const newOp: PaymentOperation = {
              id: txHash,
              description: `Sent ETH to ${to.slice(0,6)}...`,
              amount: parseFloat(amount),
              status: 'Processing',
              type: 'Crypto',
              date: new Date().toISOString().split('T')[0],
              txHash: txHash
          };
          setPaymentOperations(prev => [newOp, ...prev]);

          // Verify transaction
          const checkReceipt = async () => {
              let attempts = 0;
              while (attempts < 60) { // Try for 2 minutes
                  try {
                      const receipt: any = await walletInfo.provider!.request({
                          method: 'eth_getTransactionReceipt',
                          params: [txHash],
                      });
                      
                      if (receipt) {
                          const status = receipt.status === '0x1' ? 'Completed' : 'Failed';
                          setPaymentOperations(prev => prev.map(op => 
                              op.txHash === txHash ? { ...op, status } : op
                          ));
                          return;
                      }
                  } catch (e) {
                      console.error("Error polling receipt", e);
                  }
                  await new Promise(r => setTimeout(r, 2000));
                  attempts++;
              }
              // If we timeout, we leave it as Processing or could set to 'Unknown'
          };
          checkReceipt();
          
          return txHash;
      } catch (error) {
          console.error("Transaction failed:", error);
          throw error;
      }
  };
  
  const issueCard = () => {
      // Call API
      quantumClient.corporate.cards.issueVirtual({
          holderName: userProfile?.name || "The Visionary",
          expirationDate: "2026-12-31",
          controls: { monthlyLimit: 5000 }
      }).then(() => {
          setVirtualCard({
              cardNumber: "4592 0012 9934 8821",
              cvv: "843",
              expiry: "12/28",
              holderName: userProfile?.name || "The Visionary"
          });
      });
  };
  
  const buyCrypto = (usdAmount: number, cryptoTicker: string) => {
      setCryptoAssets(prev => prev.map(asset => {
          if (asset.ticker === cryptoTicker) {
              const amountBought = usdAmount / (asset.value / asset.amount); // rough calc
              return { ...asset, amount: asset.amount + amountBought, value: asset.value + usdAmount };
          }
          return asset;
      }));
      addTransaction({
          id: `tx_crypto_${Date.now()}`,
          type: 'expense',
          category: 'Investments',
          description: `Bought ${cryptoTicker}`,
          amount: usdAmount,
          date: new Date().toISOString().split('T')[0],
      });
  };
  
  const toggleCorporateCardFreeze = (cardId: string) => {
      const card = corporateCards.find(c => c.id === cardId);
      if (card) {
          const newFrozenState = !card.frozen;
          setCorporateCards(prev => prev.map(c => c.id === cardId ? { ...c, frozen: newFrozenState, status: newFrozenState ? 'Suspended' : 'Active' } : c));
          quantumClient.corporate.cards.freeze(cardId, newFrozenState);
      }
  };
  
  const updateCorporateCard = (cardId: string, newControls: CorporateCardControls, newFrozenState: boolean) => {
      setCorporateCards(prev => prev.map(c => c.id === cardId ? { ...c, controls: newControls, frozen: newFrozenState, status: newFrozenState ? 'Suspended' : 'Active' } : c));
      quantumClient.corporate.cards.updateControls(cardId, newControls);
  };
  
  const markNotificationRead = (id: string) => {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
      quantumClient.notifications.markRead(id);
  };
  
  const mintNFT = (name: string, imageUrl: string) => {
      const newNFT: NFTAsset = {
          id: `nft_${Date.now()}`,
          name: name,
          imageUrl: imageUrl,
          contractAddress: "0x...",
          collectionName: "Quantum Visions",
          blockchainNetwork: "Ethereum"
      };
      setNftAssets(prev => [...prev, newNFT]);
  };
  
  const mintToken = (name: string, ticker: string, amount: number) => {
      // Mock logic for token minting
      alert(`Minted ${amount} ${ticker} ($${name}) on the testnet.`);
  };
  
  const initiatePayment = (details: Omit<PaymentOperation, 'id' | 'status' | 'date'>) => {
      const newOp: PaymentOperation = {
          id: `po_${Date.now()}`,
          ...details,
          status: 'Processing',
          date: new Date().toISOString().split('T')[0]
      };
      setPaymentOperations(prev => [newOp, ...prev]);
      setTimeout(() => {
          setPaymentOperations(prev => prev.map(op => op.id === newOp.id ? { ...op, status: 'Completed' } : op));
      }, 5000);
  };
  
  const redeemReward = (item: RewardItem) => {
      if (rewardPoints.balance >= item.cost) {
          setRewardPoints(prev => ({
              ...prev,
              balance: prev.balance - item.cost,
              lastRedeemed: item.cost
          }));
          return true;
      }
      return false;
  };
  
  const addCounterparty = async (data: { name: string, email: string, accountNumber: string, routingNumber: string }) => {
      const newCP: Counterparty = {
          id: `cp_${Date.now()}`,
          name: data.name,
          email: data.email,
          send_remittance_advice: true,
          accounts: [{
              id: `cpa_${Date.now()}`,
              party_name: data.name,
              account_details: [{ account_number_safe: data.accountNumber.slice(-4) }]
          }],
          created_at: new Date().toISOString()
      };
      setCounterparties(prev => [...prev, newCP]);
  };

  const value = {
    transactions,
    assets,
    impactInvestments,
    budgets,
    addBudget,
    gamification,
    impactData: {
      treesPlanted,
      spendingForNextTree,
      progressToNextTree: Math.round(((COST_PER_TREE - spendingForNextTree) / COST_PER_TREE) * 100),
    },
    customBackgroundUrl,
    setCustomBackgroundUrl,
    addTransaction,
    activeIllusion,
    setActiveIllusion,
    linkedAccounts,
    unlinkAccount,
    handlePlaidSuccess,
    weaverState,
    pitchBusinessPlan,
    simulateTestPass,
    subscriptions,
    creditScore,
    upcomingBills,
    savingsGoals,
    marketMovers,
    financialGoals,
    addFinancialGoal,
    contributeToGoal,
    generateGoalPlan,
    cryptoAssets,
    paymentOperations,
    walletInfo,
    virtualCard,
    connectWallet,
    disconnectWallet,
    sendCryptoTransaction,
    issueCard,
    buyCrypto,
    aiInsights,
    isInsightsLoading,
    corporateCards,
    corporateTransactions,
    toggleCorporateCardFreeze,
    updateCorporateCard,
    rewardPoints,
    notifications,
    markNotificationRead,
    isImportingData,
    nftAssets,
    mintNFT,
    mintToken,
    initiatePayment,
    rewardItems,
    redeemReward,
    apiStatus,
    creditFactors,
    geminiApiKey,
    setGeminiApiKey,
    modernTreasuryApiKey,
    setModernTreasuryApiKey,
    modernTreasuryOrganizationId,
    setModernTreasuryOrganizationId,
    counterparties,
    addCounterparty,
    client: quantumClient,
    userProfile,
    detectedProviders,
    isWalletConnectModalOpen,
    setWalletConnectModalOpen,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
