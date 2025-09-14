
import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';

const Login: React.FC = () => {
  const [name, setName] = useState('');
  const { login } = useContext(AuthContext);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      login(name.trim());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <Card className="w-full max-w-md">
        <div className="text-center">
            <i className="fas fa-wallet text-5xl text-blue-600 mb-4"></i>
            <h1 className="text-2xl font-bold text-slate-800">Bảng Điều Khiển Tài Chính</h1>
            <p className="text-slate-500 mt-2">Nhập tên người dùng của bạn để tiếp tục.</p>
        </div>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label htmlFor="username" className="sr-only">
              Tên người dùng
            </label>
            <Input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tên người dùng"
            />
          </div>
          <Button type="submit" className="w-full">
            Đăng nhập / Đăng ký
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default Login;
