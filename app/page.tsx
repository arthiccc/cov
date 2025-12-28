import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#f5f5f5]">
      
      <nav className="flex items-center justify-between px-8 py-6 border-b border-[#1a1a2e]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#00ff9d] rounded"></div>
          <span className="font-mono text-lg">coverletter.io</span>
        </div>
        <div className="flex items-center gap-6 font-mono text-sm">
          <Link href="/pricing" className="hover:text-[#00ff9d] transition-colors">
            Pricing
          </Link>
          <Link 
            href="/auth/login" 
            className="px-4 py-2 border border-[#00ff9d] text-[#00ff9d] hover:bg-[#00ff9d] hover:text-[#0a0a0f] transition-all"
          >
            Login
          </Link>
          <Link 
            href="/auth/signup" 
            className="px-4 py-2 bg-[#00ff9d] text-[#0a0a0f] font-bold hover:bg-[#00cc7d] transition-all"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-8 py-32">
        <h1 
          className="text-7xl font-bold mb-6 glitch-text font-mono"
          data-text="COVER LETTERS THAT DON'T SUCK."
        >
          COVER LETTERS THAT DON'T SUCK.
        </h1>
        
        <div className="text-3xl font-mono mb-8 text-[#888888]">
          3 minutes. No BS. Job offers.
        </div>

        <div className="flex gap-4 mb-16">
          <Link 
            href="/auth/signup"
            className="px-8 py-4 bg-[#00ff9d] text-[#0a0a0f] font-bold text-lg font-mono hover:bg-[#00cc7d] transition-all"
          >
            [GENERATE NOW]
          </Link>
          <Link 
            href="/pricing"
            className="px-8 py-4 border border-[#1a1a2e] hover:border-[#00ff9d] transition-all font-mono"
          >
            [VIEW PRICING]
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-8">
          <div className="p-6 bg-[#12121a] border border-[#1a1a2e]">
            <div className="text-[#00ff9d] font-mono mb-4">01</div>
            <h3 className="text-xl font-bold mb-2">Fill Form</h3>
            <p className="text-[#888888]">Position, company, experience. Done in 60 seconds.</p>
          </div>
          
          <div className="p-6 bg-[#12121a] border border-[#1a1a2e]">
            <div className="text-[#00ff9d] font-mono mb-4">02</div>
            <h3 className="text-xl font-bold mb-2">Pick Template</h3>
            <p className="text-[#888888]">117+ templates across 15 categories. Choose your vibe.</p>
          </div>
          
          <div className="p-6 bg-[#12121a] border border-[#1a1a2e]">
            <div className="text-[#00ff9d] font-mono mb-4">03</div>
            <h3 className="text-xl font-bold mb-2">Get Hired</h3>
            <p className="text-[#888888]">Export. Send. Receive offer. Simple.</p>
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-[#1a1a2e]">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-4xl font-bold mb-12 font-mono glitch-text" data-text="WHY IT WORKS.">
            WHY IT WORKS.
          </h2>
          
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#00ff9d]">117+ Templates</h3>
              <p className="text-[#888888] mb-6">
                Engineering. Creative. Marketing. Healthcare. Every industry covered.
              </p>
              
              <h3 className="text-2xl font-bold mb-4 text-[#a855f7]">God-Chad Mode</h3>
              <p className="text-[#888888] mb-6">
                Bold. Confident. Short. No fluff. Get straight to the point.
              </p>
              
              <h3 className="text-2xl font-bold mb-4 text-[#00ff9d]">Instant PDF</h3>
              <p className="text-[#888888]">
                Pro & Max tiers get instant PDF export. No formatting headaches.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#a855f7]">AI-Powered</h3>
              <p className="text-[#888888] mb-6">
                GLM-4.7 generates letters tailored to your experience. Not generic templates.
              </p>
              
              <h3 className="text-2xl font-bold mb-4 text-[#00ff9d]">Indonesia Payments</h3>
              <p className="text-[#888888] mb-6">
                Xendit integration. QRIS. GoPay. OVO. DANA. VA. Instant access.
              </p>
              
              <h3 className="text-2xl font-bold mb-4 text-[#a855f7]">Free Tier</h3>
              <p className="text-[#888888]">
                5 letters/month. Give generously. No credit card required.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#12121a]">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-bold mb-8 font-mono">
            PRICING. NO BULLSHIT.
          </h2>
          
          <div className="grid grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-8 bg-[#0a0a0f] border border-[#1a1a2e]">
              <div className="text-2xl font-bold mb-4">Basic</div>
              <div className="text-4xl font-bold mb-2 text-[#00ff9d]">Free</div>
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
                  <span>Community support</span>
                </li>
              </ul>
              
              <button className="w-full py-3 border border-[#1a1a2e] font-mono hover:border-[#00ff9d] transition-all">
                [START FREE]
              </button>
            </div>
            
            <div className="p-8 bg-[#0a0a0f] border-2 border-[#00ff9d]">
              <div className="text-2xl font-bold mb-4">Pro</div>
              <div className="text-4xl font-bold mb-2 text-[#00ff9d]">Rp 20,000</div>
              <div className="text-[#888888] mb-8">/month or Rp 200,000 lifetime</div>
              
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
                  <span>PDF export</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ff9d]">✓</span>
                  <span>Priority support</span>
                </li>
              </ul>
              
              <button className="w-full py-3 bg-[#00ff9d] text-[#0a0a0f] font-bold font-mono hover:bg-[#00cc7d] transition-all">
                [UPGRADE TO PRO]
              </button>
            </div>
            
            <div className="p-8 bg-[#0a0a0f] border border-[#1a1a2e]">
              <div className="text-2xl font-bold mb-4">Max</div>
              <div className="text-4xl font-bold mb-2 text-[#a855f7]">Rp 50,000</div>
              <div className="text-[#888888] mb-8">/month or Rp 500,000 lifetime</div>
              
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
              </ul>
              
              <button className="w-full py-3 bg-[#a855f7] text-white font-bold font-mono hover:bg-[#9333ea] transition-all">
                [GO MAX]
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-[#1a1a2e]">
        <div className="max-w-6xl mx-auto px-8 text-center text-[#888888] font-mono text-sm">
          <p>Built with Next.js. Powered by GLM-4.7. Payments via Xendit.</p>
          <p className="mt-2">© 2025 coverletter.io - No BS. Just results.</p>
        </div>
      </footer>

    </main>
  );
}
