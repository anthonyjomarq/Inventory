import React, { useState } from 'react';
import { AlertTriangle, Plus, Minus, Package } from 'lucide-react';
import { ProductCardProps, TransactionType } from '../types';

const ProductCard: React.FC<ProductCardProps> = ({ product, onUpdateStock }) => {
  const [inputQuantity, setInputQuantity] = useState<number>(1);
  
  const isLowStock = product.stockLevel <= product.minStockLevel;
  const canSell = product.stockLevel > 0;
  const isOutOfStock = product.stockLevel === 0;

  const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(1, parseInt(event.target.value) || 1);
    setInputQuantity(Math.min(value, product.stockLevel || 999));
  };

  const handleAddStock = () => {
    const dummySerials = Array.from(
      { length: inputQuantity }, 
      (_, i) => `${product.name.replace(/\s+/g, '')}-${Date.now()}-${i}`
    );
    
    onUpdateStock(product.id, dummySerials, TransactionType.ADD, `Added ${inputQuantity} units`);
  };

  const handleSellStock = () => {
    if (!canSell || inputQuantity > product.stockLevel) return;
    
    const serialsToRemove = product.serialNumbers.slice(0, inputQuantity);
    onUpdateStock(product.id, serialsToRemove, TransactionType.SALE, `Sold ${inputQuantity} units`);
  };

  return (
    <div className={`
      p-6 rounded-xl border-2 shadow-md transition-all duration-300 hover:shadow-lg
      ${isOutOfStock 
        ? 'border-red-600 bg-red-50' 
        : isLowStock 
          ? 'border-orange-400 bg-orange-50'
          : 'border-gray-200 bg-white hover:border-blue-300'
      }
    `}>
      
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
        </div>
        
        {isOutOfStock && (
          <div className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-800 text-sm rounded-md">
            <AlertTriangle className="w-4 h-4" />
            <span>Out of Stock</span>
          </div>
        )}
        
        {isLowStock && !isOutOfStock && (
          <div className="flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-800 text-sm rounded-md">
            <AlertTriangle className="w-4 h-4" />
            <span>Low Stock</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-sm text-gray-600">SKU</p>
          <p className="font-medium text-gray-900">#{product.id}</p>
        </div>
        
        <div>
          <p className="text-sm text-gray-600">Price</p>
          <p className="font-medium text-gray-900">${product.price}</p>
        </div>
        
        <div>
          <p className="text-sm text-gray-600">Current Stock</p>
          <p className={`font-bold text-lg ${
            isOutOfStock ? 'text-red-600' : isLowStock ? 'text-orange-600' : 'text-green-600'
          }`}>
            {product.stockLevel}
          </p>
        </div>
        
        <div>
          <p className="text-sm text-gray-600">Min Stock</p>
          <p className="font-medium text-gray-900">{product.minStockLevel}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor={`quantity-${product.id}`} className="block text-sm font-medium text-gray-700 mb-2">
            Quantity
          </label>
          <input
            id={`quantity-${product.id}`}
            type="number"
            min="1"
            max={product.stockLevel || 999}
            value={inputQuantity}
            onChange={handleQuantityChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleAddStock}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            Add Stock
          </button>
          
          <button
            onClick={handleSellStock}
            disabled={!canSell || inputQuantity > product.stockLevel}
            className={`
              flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-colors duration-200
              ${canSell && inputQuantity <= product.stockLevel
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            <Minus className="w-4 h-4" />
            Sell
          </button>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <span className="inline-block px-2 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded">
          {product.category}
        </span>
      </div>
    </div>
  );
};

export default ProductCard;