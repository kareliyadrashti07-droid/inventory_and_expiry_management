
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Eye, EyeOff } from 'lucide-react';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary frontend testing
    if (email === 'admin@gmail.com' && password === 'admin123') {
      navigate('/admin/dashboard');
    } else if (
      email === 'staff@gmail.com' &&
      password === 'staff123'
    ) {
      navigate('/staff/dashboard');
    } else {
      alert('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <div className="flex justify-center mb-5">
          <div className="bg-blue-600 p-4 rounded-xl text-white">
            <Package size={35} />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center text-slate-800">
          Inventory Management
        </h1>

        <p className="text-center text-slate-500 mt-2 mb-8">
          Sign in to your account
        </p>

        <form onSubmit={handleLogin}>

          <label className="block text-sm font-semibold mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-slate-300 rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="block text-sm font-semibold mb-2">
            Password
          </label>

          <div className="relative mb-6">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg p-3 pr-12 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-slate-500"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
          >
            Login
          </button>

        </form>

        <p className="text-center text-xs text-slate-400 mt-6">
          Inventory & Expiry Management System
        </p>

      </div>
    </div>
  );
}

export default Login;
