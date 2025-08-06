import React from 'react';
import { History, Clock } from 'lucide-react';
import { TransactionHistoryProps, TransactionType } from '../types';
import { formatTimestamp } from '../utils/formatters';

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions, products }) => {
  const getProductName = (productId: number): string => {
    const product = products.find(p => p.id === productId);
    return product?.name || `Product #${productId}`;
  };

  const getTransactionColor = (type: TransactionType): string => {
    switch (type) {
      case TransactionType.SALE:
      case TransactionType.REMOVE:
        return 'text-red-600 bg-red-100';
      case TransactionType.ADD:
      case TransactionType.RETURN:
        return 'text-green-600 bg-green-100';
      case TransactionType.ADJUSTMENT:
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const recentTransactions = transactions.slice(0, 10);

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <History className="w-5 h-5 text-gray-600" />
        <h2 className="text-xl font-semibold text-gray-900">Recent Transactions</h2>
      </div>
      
      {recentTransactions.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Clock className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No transactions yet</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-medium text-gray-600">Time</th>
                <th className="text-left py-3 px-2 font-medium text-gray-600">Product</th>
                <th className="text-left py-3 px-2 font-medium text-gray-600">Type</th>
                <th className="text-left py-3 px-2 font-medium text-gray-600">Qty</th>
                <th className="text-left py-3 px-2 font-medium text-gray-600">Note</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map(transaction => (
                <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-2 text-sm text-gray-600">
                    {formatTimestamp(transaction.timestamp)}
                  </td>
                  <td className="py-3 px-2 font-medium text-gray-900">
                    {getProductName(transaction.productId)}
                  </td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${getTransactionColor(transaction.type)}`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className="py-3 px-2 font-medium text-gray-900">
                    {transaction.quantity}
                  </td>
                  <td className="py-3 px-2 text-sm text-gray-600">
                    {transaction.note || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;