// FIX: Changed to a namespace import to resolve potential module resolution issues.
import * as firestore from "firebase/firestore";

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: firestore.Timestamp;
}

export interface IncomeSource {
  id: string;
  name: string;
  amount: number;
  date: firestore.Timestamp;
}

export interface Category {
  id: string;
  name: string;
}

export interface Asset {
  id: string;
  name: string;
  type: string;
  value: number;
  date: firestore.Timestamp;
}

export const DefaultExpenseCategories = [
  'Tạp hóa',
  'Tiện ích',
  'Thuê nhà/Trả góp',
  'Đi lại',
  'Ăn ngoài',
  'Giải trí',
  'Sức khỏe',
  'Mua sắm',
  'Du lịch',
  'Khác',
];

export const AssetTypes = [
  'Tiền tiết kiệm',
  'Chứng khoán',
  'Tiền điện tử',
  'Vàng',
  'Bất động sản',
  'Khác',
];