import React, { useState, useMemo } from 'react';
import { AlertTriangle, Package, DollarSign, TrendingUp, Search, Filter } from 'lucide-react';
import { useInventory } from '../hooks/useInventory';
import ProductCard from './ProductCard';
import TransactionHistory from './TransactionHistory';
import StatsCard from './StatsCard';

const Dashboard: React.FC = () => {
  const { products, transactions, updateStock, lowStockProducts, totalInventoryValue } = useInventory();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');

  const categories = useMemo(() => 
    [...new Set(products.map(p => p.category))], [products]
  );

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.id.toString().includes(searchTerm);
      const matchesCategory = categoryFilter === '' || product.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, categoryFilter]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleCategoryChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setCategoryFilter(event.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">POS Inventory Management</h1>
          <p className="text-gray-600">Professional inventory tracking for payment processing equipment</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatsCard
            title="Total Products"
            value={products.length}
            icon={<Package className="w-6 h-6 text-white" />}
            color="bg-blue-500"
          />
          <StatsCard
            title="Low Stock Alerts"
            value={lowStockProducts.length}
            icon={<AlertTriangle className="w-6 h-6 text-white" />}
            color="bg-red-500"
          />
          <StatsCard
            title="Total Value"
            value={`$${totalInventoryValue.toLocaleString()}`}
            icon={<DollarSign className="w-6 h-6 text-white" />}
            color="bg-green-500"
          />
          <StatsCard
            title="Recent Transactions"
            value={transactions.length}
            icon={<TrendingUp className="w-6 h-6 text-white" />}
            color="bg-purple-500"
          />
        </div>

        {/* Low Stock Alerts */}
        {lowStockProducts.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <h2 className="text-lg font-semibold text-red-900">Low Stock Alerts</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lowStockProducts.map(product => (
                <div key={product.id} className="bg-white p-4 rounded-lg border border-red-200">
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-sm text-red-600">Only {product.stockLevel} left (min: {product.minStockLevel})</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or SKU..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={categoryFilter}
                onChange={handleCategoryChange}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[200px]"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onUpdateStock={updateStock}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 text-lg">No products found matching your criteria</p>
          </div>
        )}

        {/* Transaction History */}
        <TransactionHistory transactions={transactions} products={products} />
      </div>
    </div>
  );
};

export default Dashboard;