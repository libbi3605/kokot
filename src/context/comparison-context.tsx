'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

const MAX_COMPARISON_ITEMS = 3;

interface ComparisonContextType {
  comparisonList: string[];
  addToCompare: (destinationId: string) => void;
  removeFromCompare: (destinationId: string) => void;
  isCompared: (destinationId: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export const ComparisonProvider = ({ children }: { children: ReactNode }) => {
  const [comparisonList, setComparisonList] = useState<string[]>([]);

  const addToCompare = (destinationId: string) => {
    if (comparisonList.length >= MAX_COMPARISON_ITEMS) {
      throw new Error(`You can only compare up to ${MAX_COMPARISON_ITEMS} items.`);
    }
    if (!comparisonList.includes(destinationId)) {
      setComparisonList(prevList => [...prevList, destinationId]);
    }
  };

  const removeFromCompare = (destinationId: string) => {
    setComparisonList(prevList => prevList.filter(id => id !== destinationId));
  };

  const isCompared = (destinationId: string) => {
    return comparisonList.includes(destinationId);
  };

  return (
    <ComparisonContext.Provider value={{ comparisonList, addToCompare, removeFromCompare, isCompared }}>
      {children}
    </ComparisonContext.Provider>
  );
};

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (context === undefined) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
};
