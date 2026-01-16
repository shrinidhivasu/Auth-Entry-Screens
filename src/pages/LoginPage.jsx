import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/connect');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 font-sans">
      <div className="bg-white w-full max-w-sm p-8 rounded-xl shadow-md">

        {/* Brand */}
        <h1
          className="text-2xl font-bold text-center mb-2"
          style={{ color: '#1A1A1A' }}
        >
          Reply
          <span style={{ color: '#3CD68E' }}>Mint</span>
        </h1>

        <p className="text-sm text-[#4A4A4A] text-center mb-8">
          Never miss messages that could turn into sales.
        </p>

        {error && (
          <div className="mb-6 text-sm text-red-600 bg-red-50 p-3 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />

          {/* 🔒 FORCED GAP */}
          <div style={{ height: '18px' }} />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12"
            />

            {/* Eye icon */}
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center justify-center w-12 cursor-pointer text-[#4A4A4A]"
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                  <path d="M3 3l18 18" />
                  <path d="M10.584 10.587a2 2 0 002.828 2.828" />
                  <path d="M9.363 5.365A9 9 0 0112 5c4.418 0 8.209 2.91 9.542 7" />
                  <path d="M6.61 6.61A9.96 9.96 0 002.458 12c1.333 4.09 5.124 7 9.542 7" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                  <path d="M12 5c4.418 0 8.209 2.91 9.542 7-1.333 4.09-5.124 7-9.542 7-4.418 0-8.209-2.91-9.542-7C3.791 7.91 7.582 5 12 5z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </div>
          </div>

          {/* 🔒 FORCED GAP */}
          <div style={{ height: '14px' }} />

          {/* Forgot password */}
          <div className="text-right mb-6">
            <span
              className="text-sm font-semibold cursor-pointer hover:underline"
              style={{ color: '#007BFF' }}
            >
              Forgot password?
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg transition disabled:opacity-60"
            style={{
              backgroundColor: '#007BFF',
              color: '#FFFFFF',
              fontWeight: 600,
            }}
          >
            {loading ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-8 text-sm text-center text-[#4A4A4A]">
          New to ReplyMint?{' '}
          <span
            onClick={() => navigate('/signup')}
            className="font-semibold cursor-pointer hover:underline"
            style={{ color: '#007BFF' }}
          >
            Create an account
          </span>
        </p>

      </div>
    </div>
  );
}
