// FIX: Changed to a namespace import to resolve potential module resolution issues.
import * as firestore from 'firebase/firestore';
import db from './firebase';
import { Transaction, IncomeSource, Category, DefaultExpenseCategories, Asset } from '../types';

/**
 * Throws an error if the Firestore database instance is not available.
 * This is a guard against running queries before Firebase is properly configured.
 */
const ensureDb = () => {
    if (!db) {
        throw new Error("Firebase is not initialized. Please check your configuration in services/firebase.ts.");
    }
}

// --- Transactions ---

export const getTransactions = async (username: string): Promise<Transaction[]> => {
  ensureDb();
  const transactionsCol = firestore.collection(db!, 'users', username, 'transactions');
  const q = firestore.query(transactionsCol, firestore.orderBy('date', 'desc'));
  const transactionSnapshot = await firestore.getDocs(q);
  return transactionSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
};

export const addTransaction = async (username: string, transaction: Omit<Transaction, 'id'>) => {
  ensureDb();
  const transactionsCol = firestore.collection(db!, 'users', username, 'transactions');
  return await firestore.addDoc(transactionsCol, transaction);
};

export const deleteTransaction = async (username: string, transactionId: string) => {
  ensureDb();
  const transactionDoc = firestore.doc(db!, 'users', username, 'transactions', transactionId);
  return await firestore.deleteDoc(transactionDoc);
};

// --- Income Sources ---

export const getIncomes = async (username: string): Promise<IncomeSource[]> => {
  ensureDb();
  const incomesCol = firestore.collection(db!, 'users', username, 'incomes');
  const q = firestore.query(incomesCol, firestore.orderBy('date', 'desc'));
  const incomeSnapshot = await firestore.getDocs(q);
  return incomeSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as IncomeSource));
};

export const addIncome = async (username: string, income: Omit<IncomeSource, 'id'>) => {
  ensureDb();
  const incomesCol = firestore.collection(db!, 'users', username, 'incomes');
  return await firestore.addDoc(incomesCol, income);
};

export const deleteIncome = async (username: string, incomeId: string) => {
  ensureDb();
  const incomeDoc = firestore.doc(db!, 'users', username, 'incomes', incomeId);
  return await firestore.deleteDoc(incomeDoc);
};

// --- Categories ---

export const getCategories = async (username: string): Promise<Category[]> => {
    ensureDb();
    const categoriesCol = firestore.collection(db!, 'users', username, 'categories');
    const q = firestore.query(categoriesCol, firestore.orderBy('name'));
    let categorySnapshot = await firestore.getDocs(q);

    // If user has no categories, populate with defaults
    if (categorySnapshot.empty) {
        const batch = firestore.writeBatch(db!);
        DefaultExpenseCategories.forEach(categoryName => {
            const newCategoryRef = firestore.doc(firestore.collection(db!, 'users', username, 'categories'));
            batch.set(newCategoryRef, { name: categoryName });
        });
        await batch.commit();
        // Re-fetch the categories after populating
        categorySnapshot = await firestore.getDocs(q);
    }

    return categorySnapshot.docs.map(doc => ({ id: doc.id, name: doc.data().name } as Category));
};

export const addCategory = async (username: string, categoryName: string) => {
    ensureDb();
    const categoriesCol = firestore.collection(db!, 'users', username, 'categories');
    return await firestore.addDoc(categoriesCol, { name: categoryName });
};

export const updateCategory = async (username: string, categoryId: string, newName: string) => {
    ensureDb();
    const categoryDoc = firestore.doc(db!, 'users', username, 'categories', categoryId);
    return await firestore.updateDoc(categoryDoc, { name: newName });
};

export const deleteCategory = async (username: string, categoryId: string) => {
    ensureDb();
    const categoryDoc = firestore.doc(db!, 'users', username, 'categories', categoryId);
    return await firestore.deleteDoc(categoryDoc);
};


// --- Assets ---

export const getAssets = async (username: string): Promise<Asset[]> => {
  ensureDb();
  const assetsCol = firestore.collection(db!, 'users', username, 'assets');
  const q = firestore.query(assetsCol, firestore.orderBy('date', 'desc'));
  const assetSnapshot = await firestore.getDocs(q);
  return assetSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Asset));
};

export const addAsset = async (username: string, asset: Omit<Asset, 'id'>) => {
  ensureDb();
  const assetsCol = firestore.collection(db!, 'users', username, 'assets');
  return await firestore.addDoc(assetsCol, asset);
};

export const updateAsset = async (username: string, assetId: string, data: Partial<Asset>) => {
    ensureDb();
    const assetDoc = firestore.doc(db!, 'users', username, 'assets', assetId);
    return await firestore.updateDoc(assetDoc, data);
};


export const deleteAsset = async (username: string, assetId: string) => {
  ensureDb();
  const assetDoc = firestore.doc(db!, 'users', username, 'assets', assetId);
  return await firestore.deleteDoc(assetDoc);
};