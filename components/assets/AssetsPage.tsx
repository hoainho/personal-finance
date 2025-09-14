import React, { useState, useContext } from 'react';
// FIX: Changed to a namespace import to resolve potential module resolution issues.
import * as firestore from 'firebase/firestore';
import toast from 'react-hot-toast';
import { Asset, AssetTypes } from '../../types';
import { addAsset, deleteAsset, updateAsset } from '../../services/firestoreService';
import { AuthContext } from '../../context/AuthContext';
import { useUserData } from '../../hooks/useUserData';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { formatCurrency } from '../../utils/formatters';

const AssetsPage: React.FC = () => {
  const { username } = useContext(AuthContext);
  const { assets, loading, error, refreshData } = useUserData();
  
  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const [type, setType] = useState(AssetTypes[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !name || !value) return;
    setIsSubmitting(true);
    
    const newAsset = {
      name,
      value: parseFloat(value),
      type,
      // FIX: Use Timestamp from the firestore namespace.
      date: firestore.Timestamp.now(),
    };

    try {
      await addAsset(username, newAsset);
      toast.success('Thêm tài sản thành công!');
      setName('');
      setValue('');
      setType(AssetTypes[0]);
      refreshData();
    } catch (error) {
      toast.error('Thêm tài sản thất bại.');
      console.error(error);
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!username) return;
    if (window.confirm('Bạn có chắc chắn muốn xóa tài sản này không?')) {
        try {
            await deleteAsset(username, id);
            toast.success('Đã xóa tài sản.');
            refreshData();
        } catch (error) {
            toast.error('Xóa tài sản thất bại.');
            console.error(error);
        }
    }
  };
  
  const handleValueUpdate = async (asset: Asset) => {
    if (!username) return;
    const newValueStr = window.prompt(`Cập nhật giá trị cho "${asset.name}":`, asset.value.toString());
    const newValue = parseFloat(newValueStr || '');

    if (newValueStr === null) { // User cancelled
        return;
    }

    if (isNaN(newValue) || newValue < 0) {
        toast.error("Vui lòng nhập một giá trị hợp lệ.");
        return;
    }

    try {
        // FIX: Use Timestamp from the firestore namespace.
        await updateAsset(username, asset.id, { value: newValue, date: firestore.Timestamp.now() });
        toast.success('Cập nhật giá trị tài sản thành công!');
        refreshData();
    } catch (err) {
        toast.error('Cập nhật tài sản thất bại.');
        console.error(err);
    }
  }


  if (loading) {
    return (
        <div className="flex justify-center items-center h-full">
            <i className="fas fa-spinner fa-spin text-4xl text-blue-600"></i>
        </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-4 h-full">
        <Card className="border-red-300 border bg-red-50 max-w-lg text-center">
            <div className="text-red-500">
                <i className="fas fa-exclamation-triangle fa-3x"></i>
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-800">Lỗi kết nối</h2>
            <p className="mt-2 text-slate-600">{error}</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-800">Quản lý Tài sản</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
            <h2 className="text-lg font-semibold mb-4">Thêm tài sản mới</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700">Tên tài sản</label>
                <Input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Vd: Quỹ hưu trí, Cổ phiếu VNM" required />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Giá trị (VND)</label>
                <Input type="number" value={value} onChange={(e) => setValue(e.target.value)} required min="0" step="0.01" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Loại tài sản</label>
                <Select value={type} onChange={(e) => setType(e.target.value)}>
                {AssetTypes.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </Select>
            </div>
            <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Đang thêm...' : 'Thêm tài sản'}
            </Button>
            </form>
        </Card>
        <Card className="lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4">Danh sách tài sản</h2>
            <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tên</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Loại</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Cập nhật lần cuối</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Giá trị</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Hành động</th>
                </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                {assets.map(a => (
                    <tr key={a.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{a.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{a.type}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{a.date.toDate().toLocaleDateString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-semibold text-right">{formatCurrency(a.value)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                        <button onClick={() => handleValueUpdate(a)} className="text-blue-600 hover:text-blue-900" title="Cập nhật giá trị"><i className="fas fa-sync-alt"></i></button>
                        <button onClick={() => handleDelete(a.id)} className="text-red-600 hover:text-red-900" title="Xóa tài sản"><i className="fas fa-trash"></i></button>
                    </td>
                    </tr>
                ))}
                {assets.length === 0 && (
                    <tr>
                    <td colSpan={5} className="text-center py-4 text-slate-500">Chưa có tài sản nào được ghi lại.</td>
                    </tr>
                )}
                </tbody>
            </table>
            </div>
        </Card>
        </div>
    </div>
  );
};

export default AssetsPage;