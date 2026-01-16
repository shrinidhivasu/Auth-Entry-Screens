import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await signup(email, password);
      navigate('/connect');
    } catch (err) {
      setError(err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 font-sans">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-8">

        {/* Heading */}
        <h1
          className="text-2xl text-center mb-3"
          style={{ fontWeight: 700, color: '#1A1A1A' }}
        >
          Create your Reply
          <span style={{ color: '#3CD68E' }}>Mint</span> account
        </h1>

        <p className="text-sm text-center mb-8 text-[#4A4A4A]">
          Manage your business messages in one focused inbox.
        </p>

        {error && (
          <div className="mb-6 p-3 text-sm text-red-600 bg-red-50 rounded">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{ width: '280px', margin: '0 auto' }}
        >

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
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />

          {/* 🔒 FORCED GAP */}
          <div style={{ height: '18px' }} />

          {/* Confirm Password */}
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />

          {/* 🔒 FORCED GAP BEFORE BUTTON */}
          <div style={{ height: '26px' }} />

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
            {loading ? 'Creating…' : 'Sign up'}
          </button>
        </form>

        <p className="mt-8 text-sm text-center text-[#4A4A4A]">
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            className="font-semibold cursor-pointer hover:underline"
            style={{ color: '#007BFF' }}
          >
            Log in
          </span>
        </p>

      </div>
    </div>
  );
}
