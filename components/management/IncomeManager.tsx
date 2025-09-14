import React, { useState, useContext } from 'react';
// FIX: Changed to a namespace import to resolve potential module resolution issues.
import * as firestore from 'firebase/firestore';
import toast from 'react-hot-toast';
import { IncomeSource } from '../../types';
import { addIncome, deleteIncome } from '../../services/firestoreService';
import { AuthContext } from '../../context/AuthContext';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { formatCurrency } from '../../utils/formatters';

interface IncomeManagerProps {
  incomes: IncomeSource[];
  onDataChange: () => void;
}

const IncomeManager: React.FC<IncomeManagerProps> = ({ incomes, onDataChange }) => {
  const { username } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !name || !amount || !date) return;

    setIsSubmitting(true);
    const newIncome = {
      name,
      amount: parseFloat(amount),
      // FIX: Use Timestamp from the firestore namespace.
      date: firestore.Timestamp.fromDate(new Date(date)),
    };

    try {
      await addIncome(username, newIncome);
      toast.success('Thêm nguồn thu nhập thành công!');
      setName('');
      setAmount('');
      setDate(new Date().toISOString().split('T')[0]);
      onDataChange();
    } catch (error) {
      toast.error('Thêm nguồn thu nhập thất bại.');
      console.error(error);
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!username) return;
     if (window.confirm('Bạn có chắc chắn muốn xóa nguồn thu nhập này không?')) {
        try {
            await deleteIncome(username, id);
            toast.success('Đã xóa thu nhập.');
            onDataChange();
        } catch (error) {
            toast.error('Xóa thu nhập thất bại.');
            console.error(error);
        }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-1">
        <h2 className="text-lg font-semibold mb-4">Thêm thu nhập mới</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Tên nguồn thu</label>
            <Input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="VD: Lương, Việc làm thêm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Số tiền (VND)</label>
            <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required min="0.01" step="0.01" />
          </div>
           <div>
            <label className="block text-sm font-medium text-slate-700">Ngày nhận</label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
          </div>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? 'Đang thêm...' : 'Thêm thu nhập'}
          </Button>
        </form>
      </Card>
      <Card className="lg:col-span-2">
        <h2 className="text-lg font-semibold mb-4">Các nguồn thu nhập</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Ngày</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Nguồn</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Số tiền</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Hành động</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {incomes.map(i => (
                <tr key={i.id}>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{i.date.toDate().toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{i.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 text-right">+{formatCurrency(i.amount)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleDelete(i.id)} className="text-red-600 hover:text-red-900"><i className="fas fa-trash"></i></button>
                  </td>
                </tr>
              ))}
              {incomes.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-slate-500">Chưa có nguồn thu nhập nào được ghi lại.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default IncomeManager;