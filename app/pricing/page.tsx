'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function PricingPage() {
  const [billing, setBilling] = useState<'monthly' | 'lifetime'>('monthly');

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#f5f5f5]">
      <nav className="flex items-center justify-between px-8 py-6 border-b border-[#1a1a2e]">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#00ff9d] rounded"></div>
          <span className="font-mono text-lg">coverletter.io</span>
        </Link>
        <div className="flex items-center gap-4 font-mono text-sm">
          <Link href="/" className="hover:text-[#00ff9d] transition-colors">
            Home
          </Link>
          <Link 
            href="/auth/login" 
            className="px-4 py-2 border border-[#00ff9d] text-[#00ff9d] hover:bg-[#00ff9d] hover:text-[#0a0a0f] transition-all"
          >
            Login
          </Link>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-8 py-16">
        <h1 className="text-5xl font-bold mb-8 font-mono text-center">
          PRICING. NO BULLSHIT.
        </h1>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-[#12121a] p-1 rounded">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-6 py-3 font-mono transition-all ${
                billing === 'monthly' 
                  ? 'bg-[#00ff9d] text-[#0a0a0f]' 
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              [MONTHLY]
            </button>
            <button
              onClick={() => setBilling('lifetime')}
              className={`px-6 py-3 font-mono transition-all ${
                billing === 'lifetime' 
                  ? 'bg-[#00ff9d] text-[#0a0a0f]' 
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              [LIFETIME]
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-8 bg-[#12121a] border border-[#1a1a2e]">
            <div className="text-2xl font-bold mb-4">Basic</div>
            <div className="text-5xl font-bold mb-2 text-[#00ff9d]">Free</div>
            <div className="text-[#888888] mb-8">Give generously.</div>
            
            <ul className="space-y-3 text-left mb-8">
              <li className="flex items-start gap-2">
                <span className="text-[#00ff9d]">✓</span>
                <span>5 letters/month</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00ff9d]">✓</span>
                <span>3 templates</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00ff9d]">✓</span>
                <span>Professional tone</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00ff9d]">✓</span>
                <span>Community support</span>
              </li>
            </ul>
            
            <Link
              href="/auth/signup"
              className="block w-full py-3 border border-[#1a1a2e] font-mono hover:border-[#00ff9d] transition-all text-center"
            >
              [START FREE]
            </Link>
          </div>
          
          <div className="p-8 bg-[#12121a] border-2 border-[#00ff9d]">
            <div className="flex justify-between items-start mb-4">
              <div className="text-2xl font-bold">Pro</div>
              <div className="bg-[#00ff9d] text-[#0a0a0f] px-3 py-1 text-sm font-bold font-mono">
                POPULAR
              </div>
            </div>
            <div className="text-5xl font-bold mb-2 text-[#00ff9d]">
              {billing === 'monthly' ? 'Rp 20,000' : 'Rp 200,000'}
            </div>
            <div className="text-[#888888] mb-8">
              {billing === 'monthly' ? '/month' : 'lifetime access'}
            </div>
            
            <ul className="space-y-3 text-left mb-8">
              <li className="flex items-start gap-2">
                <span className="text-[#00ff9d]">✓</span>
                <span>Unlimited letters</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00ff9d]">✓</span>
                <span>117+ templates</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00ff9d]">✓</span>
                <span>All tones (Professional, Casual, God-Chad)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00ff9d]">✓</span>
                <span>PDF export</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00ff9d]">✓</span>
                <span>Priority support</span>
              </li>
            </ul>
            
            <Link
              href="/auth/signup?tier=pro"
              className="block w-full py-3 bg-[#00ff9d] text-[#0a0a0f] font-bold font-mono hover:bg-[#00cc7d] transition-all text-center"
            >
              [UPGRADE TO PRO]
            </Link>
          </div>
          
          <div className="p-8 bg-[#12121a] border border-[#1a1a2e]">
            <div className="text-2xl font-bold mb-4">Max</div>
            <div className="text-5xl font-bold mb-2 text-[#a855f7]">
              {billing === 'monthly' ? 'Rp 50,000' : 'Rp 500,000'}
            </div>
            <div className="text-[#888888] mb-8">
              {billing === 'monthly' ? '/month' : 'lifetime access'}
            </div>
            
            <ul className="space-y-3 text-left mb-8">
              <li className="flex items-start gap-2">
                <span className="text-[#a855f7]">✓</span>
                <span>Everything in Pro</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a855f7]">✓</span>
                <span>AI customization</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a855f7]">✓</span>
                <span>Premium templates</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a855f7]">✓</span>
                <span>API access</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a855f7]">✓</span>
                <span>Priority queue</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a855f7]">✓</span>
                <span>Dedicated support</span>
              </li>
            </ul>
            
            <Link
              href="/auth/signup?tier=max"
              className="block w-full py-3 bg-[#a855f7] text-white font-bold font-mono hover:bg-[#9333ea] transition-all text-center"
            >
              [GO MAX]
            </Link>
          </div>
        </div>

        <div className="mt-16 p-8 bg-[#12121a] border border-[#1a1a2e]">
          <h3 className="text-2xl font-bold mb-4 text-[#00ff9d]">PAYMENT METHODS</h3>
          <div className="grid grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-[#0a0a0f]">
              <div className="font-mono text-sm mb-2">QRIS</div>
              <div className="text-[#888888] text-xs">QR Code Payment</div>
            </div>
            <div className="p-4 bg-[#0a0a0f]">
              <div className="font-mono text-sm mb-2">GoPay</div>
              <div className="text-[#888888] text-xs">E-wallet</div>
            </div>
            <div className="p-4 bg-[#0a0a0f]">
              <div className="font-mono text-sm mb-2">DANA</div>
              <div className="text-[#888888] text-xs">E-wallet</div>
            </div>
            <div className="p-4 bg-[#0a0a0f]">
              <div className="font-mono text-sm mb-2">OVO</div>
              <div className="text-[#888888] text-xs">E-wallet</div>
            </div>
          </div>
          <p className="mt-6 text-[#888888] text-sm">
            Powered by Xendit. Instant activation. Cancel anytime.
          </p>
        </div>
      </section>
    </main>
  );
}
