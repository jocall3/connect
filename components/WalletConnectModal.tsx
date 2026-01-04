
import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';

const WalletConnectModal: React.FC = () => {
    const context = useContext(DataContext);
    if (!context) return null;
    const { isWalletConnectModalOpen, setWalletConnectModalOpen, detectedProviders, connectWallet } = context;

    if (!isWalletConnectModalOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm" onClick={() => setWalletConnectModalOpen(false)}>
            <div className="bg-gray-800 rounded-lg shadow-2xl max-w-sm w-full border border-gray-700 flex flex-col" onClick={e=>e.stopPropagation()}>
                <div className="p-4 border-b border-gray-700 text-center"><h3 className="font-semibold text-white">Connect Wallet</h3></div>
                <div className="p-6 flex-grow flex flex-col items-center text-center space-y-4">
                    {detectedProviders.length > 0 ? (
                        detectedProviders.map((provider) => (
                            <button key={provider.info.uuid} onClick={() => { connectWallet(provider); setWalletConnectModalOpen(false); }} className="w-full flex items-center p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                                <img src={provider.info.icon} alt={provider.info.name} className="w-8 h-8 mr-3" />
                                <span className="text-white font-medium">{provider.info.name}</span>
                            </button>
                        ))
                    ) : (
                        <div className="text-gray-400">
                            <p>No wallets detected.</p>
                            <p className="text-xs mt-2">Please install MetaMask or another EIP-6963 compatible wallet.</p>
                        </div>
                    )}
                </div>
                <div className="p-4 bg-gray-900/50 flex justify-center">
                        <button onClick={() => setWalletConnectModalOpen(false)} className="py-2 px-4 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg">Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default WalletConnectModal;
