import React from 'react';
import type { ShopItem } from '../types';
import { SHOP_ITEMS } from '../constants';

interface ShopProps {
    onClose: () => void;
    currency: number;
    onPurchase: (item: ShopItem) => void;
}

const Shop = ({ onClose, currency, onPurchase }: ShopProps) => {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-gray-900 border-2 border-cyan-500 rounded-lg shadow-lg shadow-cyan-500/20 relative">
                <button 
                    onClick={onClose} 
                    className="absolute top-2 right-2 text-gray-400 hover:text-white transition-colors text-3xl z-10"
                >
                    &times;
                </button>
                <div className="p-6">
                    <h2 className="text-3xl font-bold text-cyan-400 text-center mb-1">VENDEUR DU MARCHÉ NOIR</h2>
                    <p className="text-center text-gray-400 mb-6">"J'ai quelques trouvailles rares pour un enquêteur qui a les crédits."</p>
                    <div className="text-right mb-4 text-lg">
                        Vos Crédits : <span className="font-bold text-green-400">{currency} EC</span>
                    </div>
                    <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                        {SHOP_ITEMS.map((item) => (
                            <div key={item.id} className={`p-3 rounded-md border ${item.isPremium ? 'bg-purple-900/30 border-purple-600' : item.isRare ? 'bg-yellow-900/20 border-yellow-600' : 'bg-gray-800 border-gray-700'}`}>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h3 className={`text-xl font-bold ${item.isPremium ? 'text-purple-400' : item.isRare ? 'text-yellow-400' : 'text-white'}`}>{item.name}</h3>
                                        <p className="text-sm text-gray-400">{item.description}</p>
                                    </div>
                                    <button 
                                        onClick={() => onPurchase(item)}
                                        disabled={currency < item.price || item.isPremium} 
                                        className="py-2 px-4 rounded-md font-bold text-black bg-green-400 hover:bg-green-300 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors flex-shrink-0 ml-4"
                                    >
                                        {item.isPremium ? 'ROBUX' : `${item.price} EC`}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shop;