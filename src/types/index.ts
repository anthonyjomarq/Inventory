import React from 'react';

export enum TransactionType {
    ADD = "ADD",
    REMOVE = "REMOVE", 
    SALE = "SALE",
    RETURN = "RETURN",
    ADJUSTMENT = "ADJUSTMENT",
  }
  
  export interface Product {
    id: number;
    name: string;
    price: number;
    stockLevel: number;
    minStockLevel: number;
    serialNumbers: string[];
    category: string;
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface InventoryTransaction {
    id: number;
    productId: number;
    type: TransactionType;
    quantity: number;
    serialNumbers: string[];
    timestamp: Date;
    note?: string;
  }

  export interface ProductCardProps {
    product: Product;
    onUpdateStock: (productId: number, serialNumbers: string[], type: TransactionType, note?: string) => void;
  }
  
  export interface TransactionHistoryProps {
    transactions: InventoryTransaction[];
    products: Product[];
  }
  
  export interface StatsCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
  }