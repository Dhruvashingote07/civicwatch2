import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { login, oauthLogin } from '../services/authService';

const schema = z.object({
  email: z.string().email({ message: 'Enter a valid email' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Redirect back to location that requested auth (default to filing complaint as per UX rule)
  const from = location.state?.from?.pathname || '/file-complaint';
  const message = location.state?.message; // friendly message from ProtectedRoute

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  async function onSubmit(data) {
    setLoading(true);
    setError('');
    
    try {
      await login(data.email, data.password);
      // Redirect to original destination
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Login to CCTS</h2>

      {message && (
        <div className="mb-4 rounded p-3 bg-yellow-50 border border-yellow-200 text-yellow-800">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-4 rounded p-3 bg-red-50 border border-red-200 text-red-800">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm">Email</label>
          <input
            type="email"
            {...register('email')}
            className="w-full border rounded px-3 py-2"
            placeholder="Enter your email"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm">Password</label>
          <input
            type="password"
            {...register('password')}
            className="w-full border rounded px-3 py-2"
            placeholder="Enter your password"
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <div className="mt-6 space-y-2">
        <button
          onClick={async () => { try { await oauthLogin('google', 'dev-token', 'test@example.com', 'Test User'); navigate(from, { replace: true }); } catch (e) { setError(e.message); } }}
          className="w-full border rounded py-2"
        >
          Continue with Google
        </button>
        <button
          onClick={async () => { try { await oauthLogin('apple', 'dev-token', 'test@example.com', 'Test User'); navigate(from, { replace: true }); } catch (e) { setError(e.message); } }}
          className="w-full border rounded py-2"
        >
          Continue with Apple
        </button>
        <button
          onClick={async () => { try { await oauthLogin('microsoft', 'dev-token', 'test@example.com', 'Test User'); navigate(from, { replace: true }); } catch (e) { setError(e.message); } }}
          className="w-full border rounded py-2"
        >
          Continue with Microsoft
        </button>
      </div>

      <p className="mt-4 text-center text-sm">
        Don't have an account? <a href="/signup" className="text-blue-600 hover:underline">Sign up</a>
      </p>
    </div>
  );
}
