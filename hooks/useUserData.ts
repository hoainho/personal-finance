
import { useState, useEffect, useCallback, useContext } from 'react';
import { Transaction, IncomeSource, Category, Asset } from '../types';
import { getTransactions, getIncomes, getCategories, getAssets } from '../services/firestoreService';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const useUserData = () => {
  const { username } = useContext(AuthContext);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [incomes, setIncomes] = useState<IncomeSource[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!username) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const [transactionsData, incomesData, categoriesData, assetsData] = await Promise.all([
        getTransactions(username),
        getIncomes(username),
        getCategories(username),
        getAssets(username),
      ]);
      setTransactions(transactionsData);
      setIncomes(incomesData);
      setCategories(categoriesData);
      setAssets(assetsData);
    } catch (err: any) {
      console.error(err);
      let errorMessage = 'Failed to fetch your financial data.';
      if (err.code === 'unavailable') {
          errorMessage = 'Could not connect to the database. This might be due to an internet issue or incorrect Firebase configuration in services/firebase.ts.';
      }
      setError(errorMessage);
      toast.error(errorMessage, { duration: 6000 });
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { transactions, incomes, categories, assets, loading, error, refreshData: fetchData };
};
