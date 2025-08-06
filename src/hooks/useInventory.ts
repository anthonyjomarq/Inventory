import { useState, useCallback, useMemo } from 'react';
import { Product, InventoryTransaction, TransactionType } from '../types';

export function useInventory() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: "Clover Flex",
      price: 714,
      stockLevel: 2,
      minStockLevel: 5,
      serialNumbers: ["CF001", "CF002"],
      category: "POS TERMINAL",
      createdAt: new Date("2024-01-15"),
      updatedAt: new Date(),
    },
    {
      id: 2,
      name: "Valor 550",
      price: 351,
      stockLevel: 30,
      minStockLevel: 5,
      serialNumbers: Array.from({length: 30}, (_, i) => `V550-${String(i+1).padStart(3, '0')}`),
      category: "POS TERMINAL",
      createdAt: new Date("2024-01-10"),
      updatedAt: new Date(),
    },
    {
      id: 3,
      name: "Dejavoo QD2",
      price: 408,
      stockLevel: 0,
      minStockLevel: 5,
      serialNumbers: [],
      category: "POS TERMINAL",
      createdAt: new Date("2024-01-20"),
      updatedAt: new Date(),
    },
    {
      id: 4,
      name: "Receipt Paper Roll",
      price: 25,
      stockLevel: 45,
      minStockLevel: 20,
      serialNumbers: Array.from({length: 45}, (_, i) => `RPR-${String(i+1).padStart(3, '0')}`),
      category: "SUPPLIES",
      createdAt: new Date("2024-01-05"),
      updatedAt: new Date(),
    },
  ]);

  const [transactions, setTransactions] = useState<InventoryTransaction[]>([
    {
      id: 1,
      productId: 1,
      type: TransactionType.SALE,
      quantity: 3,
      serialNumbers: ["CF003", "CF004", "CF005"],
      timestamp: new Date("2024-08-01T10:30:00"),
      note: "Sold to Restaurant Chain ABC"
    },
    {
      id: 2,
      productId: 2,
      type: TransactionType.ADD,
      quantity: 10,
      serialNumbers: Array.from({length: 10}, (_, i) => `V550-NEW-${i+1}`),
      timestamp: new Date("2024-08-03T14:15:00"),
      note: "Received new shipment"
    },
    {
      id: 3,
      productId: 4,
      type: TransactionType.SALE,
      quantity: 15,
      serialNumbers: Array.from({length: 15}, (_, i) => `RPR-SOLD-${i+1}`),
      timestamp: new Date("2024-08-04T09:20:00"),
      note: "Bulk sale to coffee shop"
    }
  ]);

  const updateStock = useCallback((
    productId: number,
    serialNumbers: string[],
    type: TransactionType,
    note?: string
  ) => {
    setProducts(prevProducts => {
      const updated = prevProducts.map(product => {
        if (product.id !== productId) return product;

        let updatedSerials = [...product.serialNumbers];
        
        if (type === TransactionType.ADD || type === TransactionType.RETURN) {
          updatedSerials.push(...serialNumbers);
        }
        
        if (type === TransactionType.REMOVE || type === TransactionType.SALE) {
          updatedSerials = updatedSerials.filter(sn => !serialNumbers.includes(sn));
        }

        return {
          ...product,
          serialNumbers: updatedSerials,
          stockLevel: updatedSerials.length,
          updatedAt: new Date(),
        };
      });
      return updated;
    });

    const newTransaction: InventoryTransaction = {
      id: Date.now(),
      productId,
      type,
      quantity: serialNumbers.length,
      serialNumbers,
      timestamp: new Date(),
      note,
    };

    setTransactions(prev => [newTransaction, ...prev]);
  }, []);

  const lowStockProducts = useMemo(() => 
    products.filter(p => p.stockLevel <= p.minStockLevel), [products]
  );

  const totalInventoryValue = useMemo(() => 
    products.reduce((sum, p) => sum + (p.stockLevel * p.price), 0), [products]
  );

  return { products, transactions, updateStock, lowStockProducts, totalInventoryValue };
}