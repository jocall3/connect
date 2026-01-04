
import {
    UserProfile, AccountDetails, Portfolio, SimulationResult, CorporateAnomaly, ComplianceReport, CashFlowForecast, FraudRule, WebhookSubscription, APIKey, Transaction, CorporateCard, CorporateTransaction,
    QuantumWeaverState, AIPlan, AIQuestion, BudgetCategory
} from '../types';

const BASE_URL = 'https://virtserver.swaggerhub.com/JOCALL3_1/jamesburvel/1.0';

export interface PaginatedResponse<T> {
    data: T[];
    limit: number;
    offset: number;
    total: number;
    nextOffset?: number;
}

/**
 * QuantumClient acts as the bridge to the live Quantum Core 3.0 API.
 * It strictly implements the OpenAPI specification provided.
 */
export class QuantumClient {
    
    private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
        const url = `${BASE_URL}${endpoint}`;
        console.log(`[QuantumClient] Requesting: ${url}`);
        
        try {
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    ...options?.headers,
                },
            });

            if (!response.ok) {
                console.error(`[QuantumClient] Error ${response.status}: ${response.statusText}`);
                throw new Error(`API Error: ${response.statusText}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error(`[QuantumClient] Network Error:`, error);
            throw error;
        }
    }

    // =================================================================
    // USERS
    // =================================================================
    public users = {
        register: (userData: any) => this.request('/users/register', { method: 'POST', body: JSON.stringify(userData) }),
        login: (credentials: {email: string, password: string}) => this.request('/users/login', { method: 'POST', body: JSON.stringify(credentials) }),
        initiatePasswordReset: (identifier: string) => this.request('/users/password-reset/initiate', { method: 'POST', body: JSON.stringify({ identifier }) }),
        confirmPasswordReset: (data: any) => this.request('/users/password-reset/confirm', { method: 'POST', body: JSON.stringify(data) }),
        
        getMe: (): Promise<UserProfile> => this.request<UserProfile>('/users/me'),
        updateMe: (data: any) => this.request('/users/me', { method: 'PUT', body: JSON.stringify(data) }),
        
        getPreferences: () => this.request('/users/me/preferences'),
        updatePreferences: (prefs: any) => this.request('/users/me/preferences', { method: 'PUT', body: JSON.stringify(prefs) }),
        
        getDevices: (limit: number = 20, offset: number = 0) => this.request(`/users/me/devices?limit=${limit}&offset=${offset}`),
        
        getBiometrics: () => this.request('/users/me/biometrics'),
        verifyBiometric: (data: { biometricType: string, biometricSignature: string, deviceId: string }) => this.request('/users/me/biometrics/verify', { method: 'POST', body: JSON.stringify(data) }),
    };

    // =================================================================
    // ACCOUNTS
    // =================================================================
    public accounts = {
        list: (limit: number = 20, offset: number = 0): Promise<PaginatedResponse<AccountDetails>> => this.request<PaginatedResponse<AccountDetails>>(`/accounts/me?limit=${limit}&offset=${offset}`),
        getDetails: (accountId: string): Promise<AccountDetails> => this.request<AccountDetails>(`/accounts/${accountId}/details`),
        getPendingTransactions: (accountId: string, limit: number = 20, offset: number = 0) => this.request(`/accounts/${accountId}/transactions/pending?limit=${limit}&offset=${offset}`),
        getStatements: (accountId: string, params?: { year?: number, month?: number, format?: string }) => {
            const query = new URLSearchParams(params as any).toString();
            return this.request(`/accounts/${accountId}/statements?${query}`);
        },
        getOverdraftSettings: (accountId: string) => this.request(`/accounts/${accountId}/overdraft-settings`),
        updateOverdraftSettings: (accountId: string, settings: any) => this.request(`/accounts/${accountId}/overdraft-settings`, { method: 'PUT', body: JSON.stringify(settings) }),
        linkInstitution: (data: { institutionName: string, countryCode: string }) => this.request('/accounts/link', { method: 'POST', body: JSON.stringify(data) }),
    };

    // =================================================================
    // TRANSACTIONS
    // =================================================================
    public transactions = {
        list: async (params?: { limit?: number, offset?: number }): Promise<PaginatedResponse<Transaction>> => {
             // We allow the UI to function even if the mock server returns incomplete data for the transaction list
             const query = new URLSearchParams(params as any).toString();
             const response = await this.request<PaginatedResponse<Transaction>>(`/transactions?${query}`); 
             
             if (response && Array.isArray(response.data)) {
                 response.data = response.data.map(tx => ({
                     ...tx,
                     // Defensive coding against missing fields in mock data
                     date: tx.date || new Date().toISOString().split('T')[0], 
                     type: tx.type || 'expense',
                     category: tx.category || 'Uncategorized',
                     description: tx.description || 'Unknown Transaction',
                     amount: typeof tx.amount === 'number' ? tx.amount : 0,
                     id: tx.id || `txn_${Math.random().toString(36).substr(2, 9)}`
                 }));
             }
             return response;
        },
        getDetails: (transactionId: string): Promise<Transaction> => this.request<Transaction>(`/transactions/${transactionId}`),
        categorize: (transactionId: string, data: { category: string, notes?: string, applyToFuture?: boolean }) => this.request(`/transactions/${transactionId}/categorize`, { method: 'PUT', body: JSON.stringify(data) }),
        addNotes: (transactionId: string, notes: string) => this.request(`/transactions/${transactionId}/notes`, { method: 'PUT', body: JSON.stringify({ notes }) }),
        getRecurring: (limit: number = 20, offset: number = 0) => this.request(`/transactions/recurring?limit=${limit}&offset=${offset}`),
        getSpendingTrends: () => this.request('/transactions/insights/spending-trends'),
    };

    // =================================================================
    // BUDGETS
    // =================================================================
    public budgets = {
        list: (limit: number = 20, offset: number = 0): Promise<PaginatedResponse<BudgetCategory>> => this.request<PaginatedResponse<BudgetCategory>>(`/budgets?limit=${limit}&offset=${offset}`),
        getDetails: (budgetId: string) => this.request(`/budgets/${budgetId}`),
        update: (budgetId: string, data: any) => this.request(`/budgets/${budgetId}`, { method: 'PUT', body: JSON.stringify(data) }),
    };

    // =================================================================
    // INVESTMENTS
    // =================================================================
    public investments = {
        getPortfolios: (limit: number = 20, offset: number = 0): Promise<PaginatedResponse<Portfolio>> => this.request<PaginatedResponse<Portfolio>>(`/investments/portfolios?limit=${limit}&offset=${offset}`),
        getPortfolioDetails: (portfolioId: string): Promise<Portfolio> => this.request<Portfolio>(`/investments/portfolios/${portfolioId}`),
        updatePortfolio: (portfolioId: string, data: any) => this.request(`/investments/portfolios/${portfolioId}`, { method: 'PUT', body: JSON.stringify(data) }),
        rebalancePortfolio: (portfolioId: string, data: { targetRiskTolerance: string, dryRun?: boolean }) => this.request(`/investments/portfolios/${portfolioId}/rebalance`, { method: 'POST', body: JSON.stringify(data) }),
        searchAssets: (query: string, minESGScore?: number) => {
            let url = `/investments/assets/search?query=${encodeURIComponent(query)}`;
            if (minESGScore) url += `&minESGScore=${minESGScore}`;
            return this.request(url);
        },
    };

    // =================================================================
    // AI (Advisor, Oracle, Incubator, Ads)
    // =================================================================
    public ai = {
        advisor: {
            chat: (message: string, sessionId?: string, functionResponse?: any) => this.request('/ai/advisor/chat', { method: 'POST', body: JSON.stringify({ message, sessionId, functionResponse }) }),
            getHistory: (sessionId?: string, limit: number = 20, offset: number = 0) => {
                let url = `/ai/advisor/chat/history?limit=${limit}&offset=${offset}`;
                if (sessionId) url += `&sessionId=${sessionId}`;
                return this.request(url);
            },
            getTools: (limit: number = 20, offset: number = 0) => this.request(`/ai/advisor/tools?limit=${limit}&offset=${offset}`),
        },
        oracle: {
            simulate: (prompt: string, parameters?: any): Promise<SimulationResult> => this.request<SimulationResult>('/ai/oracle/simulate', { method: 'POST', body: JSON.stringify({ prompt, parameters }) }),
            simulateAdvanced: (data: { prompt: string, scenarios: any[], globalEconomicFactors?: any }) => this.request('/ai/oracle/simulate/advanced', { method: 'POST', body: JSON.stringify(data) }),
            getSimulation: (simulationId: string) => this.request(`/ai/oracle/simulations/${simulationId}`),
            listSimulations: (limit: number = 20, offset: number = 0) => this.request(`/ai/oracle/simulations?limit=${limit}&offset=${offset}`),
        },
        incubator: {
            submitPitch: (data: { businessPlan: string, financialProjections: any, foundingTeam: any[], marketOpportunity: string }) => this.request('/ai/incubator/pitch', { method: 'POST', body: JSON.stringify(data) }),
            getPitchDetails: (pitchId: string) => this.request(`/ai/incubator/pitch/${pitchId}/details`),
            submitFeedback: (pitchId: string, data: any) => this.request(`/ai/incubator/pitch/${pitchId}/feedback`, { method: 'PUT', body: JSON.stringify(data) }),
            listPitches: (status?: string, limit: number = 20, offset: number = 0) => {
                let url = `/ai/incubator/pitches?limit=${limit}&offset=${offset}`;
                if (status) url += `&status=${status}`;
                return this.request(url);
            },
        },
        ads: {
            generate: (data: { prompt: string, style: string, lengthSeconds: number, aspectRatio?: string }) => this.request('/ai/ads/generate', { method: 'POST', body: JSON.stringify(data) }),
            getOperation: (operationId: string) => this.request(`/ai/ads/operations/${operationId}`),
            list: (status?: string, limit: number = 20, offset: number = 0) => {
                let url = `/ai/ads?limit=${limit}&offset=${offset}`;
                if (status) url += `&status=${status}`;
                return this.request(url);
            },
        }
    };

    // =================================================================
    // CORPORATE
    // =================================================================
    public corporate = {
        cards: {
            list: (limit: number = 20, offset: number = 0): Promise<PaginatedResponse<CorporateCard>> => this.request<PaginatedResponse<CorporateCard>>(`/corporate/cards?limit=${limit}&offset=${offset}`),
            issueVirtual: (data: any) => this.request('/corporate/cards/virtual', { method: 'POST', body: JSON.stringify(data) }),
            getTransactions: (cardId: string, startDate?: string, endDate?: string): Promise<PaginatedResponse<CorporateTransaction>> => {
                let url = `/corporate/cards/${cardId}/transactions?limit=20`;
                if(startDate) url += `&startDate=${startDate}`;
                if(endDate) url += `&endDate=${endDate}`;
                return this.request<PaginatedResponse<CorporateTransaction>>(url);
            },
            freeze: (cardId: string, freeze: boolean) => this.request(`/corporate/cards/${cardId}/freeze`, { method: 'POST', body: JSON.stringify({ freeze }) }),
            updateControls: (cardId: string, controls: any) => this.request(`/corporate/cards/${cardId}/controls`, { method: 'PUT', body: JSON.stringify(controls) }),
        },
        anomalies: {
            list: (params?: { status?: string, severity?: string, entityType?: string }): Promise<PaginatedResponse<CorporateAnomaly>> => {
                const query = new URLSearchParams(params as any).toString();
                return this.request<PaginatedResponse<CorporateAnomaly>>(`/corporate/anomalies?${query}`);
            },
            updateStatus: (anomalyId: string, status: string, notes?: string) => this.request(`/corporate/anomalies/${anomalyId}/status`, { method: 'PUT', body: JSON.stringify({ status, resolutionNotes: notes }) }),
        },
        compliance: {
            requestAudit: (data: any) => this.request('/corporate/compliance/audits', { method: 'POST', body: JSON.stringify(data) }),
            getReport: (auditId: string): Promise<ComplianceReport> => this.request<ComplianceReport>(`/corporate/compliance/audits/${auditId}/report`),
        },
        sanctionScreening: (data: { name: string, country: string, entityType: string }) => this.request('/corporate/sanction-screening', { method: 'POST', body: JSON.stringify(data) }),
        treasury: {
            getCashFlowForecast: (days: number = 90): Promise<CashFlowForecast> => this.request<CashFlowForecast>(`/corporate/treasury/cash-flow/forecast?forecastHorizonDays=${days}`),
            getLiquidityPositions: () => this.request('/corporate/treasury/liquidity-positions'),
        },
        risk: {
            getFraudRules: (limit: number = 20, offset: number = 0): Promise<PaginatedResponse<FraudRule>> => this.request<PaginatedResponse<FraudRule>>(`/corporate/risk/fraud/rules?limit=${limit}&offset=${offset}`),
            updateRule: (ruleId: string, data: any) => this.request(`/corporate/risk/fraud/rules/${ruleId}`, { method: 'PUT', body: JSON.stringify(data) }),
        }
    };

    // =================================================================
    // WEB3
    // =================================================================
    public web3 = {
        getWallets: (limit: number = 20, offset: number = 0) => this.request(`/web3/wallets?limit=${limit}&offset=${offset}`),
        connectWallet: (data: { walletAddress: string, walletProvider: string, blockchainNetwork: string, signedMessage?: string }) => this.request('/web3/wallets', { method: 'POST', body: JSON.stringify(data) }),
        getBalances: (walletId: string) => this.request(`/web3/wallets/${walletId}/balances`),
        getNFTs: (limit: number = 20, offset: number = 0) => this.request(`/web3/nfts?limit=${limit}&offset=${offset}`),
        initiateTransaction: (data: { sourceWalletId: string, recipientAddress: string, amount: number, assetSymbol: string, blockchainNetwork: string }) => this.request('/web3/transactions/initiate', { method: 'POST', body: JSON.stringify(data) }),
    };

    // =================================================================
    // PAYMENTS
    // =================================================================
    public payments = {
        international: {
            getStatus: (paymentId: string) => this.request(`/payments/international/${paymentId}/status`),
        },
        fx: {
            getRates: (base: string, target: string) => this.request(`/payments/fx/rates?baseCurrency=${base}&targetCurrency=${target}`),
            convert: (data: { sourceAccountId: string, targetAccountId?: string, sourceAmount: number, sourceCurrency: string, targetCurrency: string }) => this.request('/payments/fx/convert', { method: 'POST', body: JSON.stringify(data) }),
        }
    };

    // =================================================================
    // SUSTAINABILITY
    // =================================================================
    public sustainability = {
        getCarbonFootprint: () => this.request('/sustainability/carbon-footprint'),
        getPortfolioImpact: () => this.request('/sustainability/investments/impact'),
        purchaseOffsets: (data: { amountKgCO2e: number, paymentAccountId: string, offsetProject?: string }) => this.request('/sustainability/carbon-offsets', { method: 'POST', body: JSON.stringify(data) }),
    };

    // =================================================================
    // LENDING
    // =================================================================
    public lending = {
        getApplication: (appId: string) => this.request(`/lending/applications/${appId}`),
        getPreApprovedOffers: (limit: number = 20, offset: number = 0) => this.request(`/lending/offers/pre-approved?limit=${limit}&offset=${offset}`),
    };

    // =================================================================
    // IDENTITY
    // =================================================================
    public identity = {
        getKycStatus: () => this.request('/identity/kyc/status'),
    };

    // =================================================================
    // DEVELOPERS
    // =================================================================
    public developers = {
        webhooks: {
            list: (limit: number = 20, offset: number = 0): Promise<PaginatedResponse<WebhookSubscription>> => this.request<PaginatedResponse<WebhookSubscription>>(`/developers/webhooks?limit=${limit}&offset=${offset}`),
            update: (id: string, data: any) => this.request(`/developers/webhooks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
            delete: (id: string) => this.request(`/developers/webhooks/${id}`, { method: 'DELETE' }),
        },
        apiKeys: {
            list: (limit: number = 20, offset: number = 0): Promise<PaginatedResponse<APIKey>> => this.request<PaginatedResponse<APIKey>>(`/developers/api-keys?limit=${limit}&offset=${offset}`),
            create: (data: { name: string, scopes: string[], expiresInDays?: number }) => this.request('/developers/api-keys', { method: 'POST', body: JSON.stringify(data) }),
            revoke: (id: string) => this.request(`/developers/api-keys/${id}`, { method: 'DELETE' }),
        }
    };

    // =================================================================
    // GOALS
    // =================================================================
    public goals = {
        list: (limit: number = 20, offset: number = 0) => this.request(`/goals?limit=${limit}&offset=${offset}`),
        get: (id: string) => this.request(`/goals/${id}`),
        update: (id: string, data: any) => this.request(`/goals/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
        delete: (id: string) => this.request(`/goals/${id}`, { method: 'DELETE' }),
    };

    // =================================================================
    // MARKETPLACE
    // =================================================================
    public marketplace = {
        listProducts: (params?: { category?: string, minRating?: number, aiPersonalizationLevel?: string }) => {
             const query = new URLSearchParams(params as any).toString();
             return this.request(`/marketplace/products?${query}`);
        },
        simulateImpact: (productId: string, data: any) => this.request(`/marketplace/products/${productId}/impact-simulate`, { method: 'POST', body: JSON.stringify(data) }),
        redeemOffer: (offerId: string, data: { paymentAccountId: string }) => this.request(`/marketplace/offers/${offerId}/redeem`, { method: 'POST', body: JSON.stringify(data) }),
    };
    
    // =================================================================
    // NOTIFICATIONS
    // =================================================================
    public notifications = {
        list: (params?: { status?: string, severity?: string }) => {
             const query = new URLSearchParams(params as any).toString();
             return this.request(`/notifications/me?${query}`);
        },
        markRead: (id: string) => this.request(`/notifications/${id}/mark-read`, { method: 'POST', body: JSON.stringify({}) }),
        getSettings: () => this.request('/notifications/settings'),
        updateSettings: (data: any) => this.request('/notifications/settings', { method: 'PUT', body: JSON.stringify(data) }),
    };
}

export const quantumClient = new QuantumClient();
