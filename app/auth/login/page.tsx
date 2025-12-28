'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        window.location.href = '/dashboard';
      } else {
        alert('Login failed. Please check your credentials.');
      }
    } catch (error) {
      alert('Error logging in. Please try again.');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#f5f5f5] flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-[#12121a] border border-[#1a1a2e]">
        <div className="text-center mb-8">
          <Link href="/" className="flex items-center gap-2 justify-center mb-6">
            <div className="w-8 h-8 bg-[#00ff9d] rounded"></div>
            <span className="font-mono text-xl">coverletter.io</span>
          </Link>
          <h1 className="text-2xl font-bold mb-2">LOGIN</h1>
          <p className="text-[#888888]">Access your account.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-mono mb-2">EMAIL</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#1a1a2e] focus:border-[#00ff9d] outline-none font-mono"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-mono mb-2">PASSWORD</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#1a1a2e] focus:border-[#00ff9d] outline-none font-mono"
              placeholder="Your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#00ff9d] text-[#0a0a0f] font-bold font-mono hover:bg-[#00cc7d] transition-all disabled:opacity-50"
          >
            {loading ? '[LOGGING IN...]' : '[LOGIN]'}
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-[#888888]">
          Don't have an account?{' '}
          <Link href="/auth/signup" className="text-[#00ff9d] hover:underline">
            [SIGN UP]
          </Link>
        </div>
      </div>
    </div>
  );
}
