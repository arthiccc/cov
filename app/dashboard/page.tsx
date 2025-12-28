'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const CATEGORIES = [
  { id: 'engineering', name: 'Engineering & Tech', count: 12 },
  { id: 'creative', name: 'Creative & Design', count: 10 },
  { id: 'marketing', name: 'Marketing & Sales', count: 10 },
  { id: 'finance', name: 'Finance & Business', count: 10 },
  { id: 'healthcare', name: 'Healthcare & Medical', count: 10 },
  { id: 'education', name: 'Education & Teaching', count: 8 },
  { id: 'customerservice', name: 'Customer Service', count: 6 },
  { id: 'hr', name: 'Human Resources', count: 6 },
  { id: 'legal', name: 'Legal', count: 6 },
  { id: 'operations', name: 'Operations & Logistics', count: 6 },
  { id: 'data', name: 'Data & Analytics', count: 6 },
  { id: 'product', name: 'Product Management', count: 5 },
  { id: 'entrylevel', name: 'Entry-Level & Internships', count: 8 },
  { id: 'startup', name: 'Startup/Casual Mode', count: 8 },
  { id: 'chad', name: 'God-Chad Mode', count: 8 },
];

export default function DashboardPage() {
  const [selectedCategory, setSelectedCategory] = useState('engineering');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [formData, setFormData] = useState({
    position: '',
    company: '',
    experience: '',
    skills: '',
    yourName: '',
    yourEmail: '',
  });
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [generating, setGenerating] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [templates, setTemplates] = useState<any[]>([]);
  const [letterCount, setLetterCount] = useState(0);
  const [lettersRemaining, setLettersRemaining] = useState<number | null>(null);

  useEffect(() => {
    fetchUserAndTemplates();
  }, []);

  const fetchUserAndTemplates = async () => {
    try {
      const response = await fetch('/api/cover-letters/generate');
      const data = await response.json();
      
      if (response.ok) {
        setUser(data.user);
        setTemplates(data.templates || []);
        setLetterCount(data.lettersThisMonth || 0);
        setLettersRemaining(data.lettersRemaining);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    }
  };

  const generateLetter = async () => {
    if (!selectedTemplate) {
      alert('Please select a template first');
      return;
    }

    setGenerating(true);

    try {
      const response = await fetch('/api/cover-letters/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          template: selectedTemplate,
          category: selectedCategory,
          tone: selectedCategory === 'chad' ? 'chad' : selectedCategory === 'startup' ? 'casual' : 'professional',
        }),
      });

      const result = await response.json();
      
      if (response.ok) {
        setGeneratedLetter(result.letter);
        setLetterCount(prev => prev + 1);
        setLettersRemaining(result.lettersRemaining);
        alert('Cover letter generated successfully!');
      } else {
        alert(result.error || result.message || 'Failed to generate letter');
      }
    } catch (error) {
      alert('Error generating letter. Please try again.');
    }

    setGenerating(false);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-[#f5f5f5] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please Login</h1>
          <p className="text-[#888888] mb-6">You need to be logged in to access the dashboard.</p>
          <Link 
            href="/auth/login"
            className="px-8 py-3 bg-[#00ff9d] text-[#0a0a0f] font-bold font-mono hover:bg-[#00cc7d] transition-all"
          >
            [GO TO LOGIN]
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#f5f5f5]">
      
      <nav className="flex items-center justify-between px-8 py-6 border-b border-[#1a1a2e]">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#00ff9d] rounded"></div>
          <span className="font-mono text-lg">coverletter.io</span>
        </Link>
        <div className="flex items-center gap-4 font-mono text-sm">
          <div className="flex items-center gap-2">
            <span className="text-[#888888]">Tier:</span>
            <span className={`${
              user.tier === 'MAX' ? 'text-[#a855f7]' :
              user.tier === 'PRO' ? 'text-[#00ff9d]' :
              'text-[#888888]'
            } font-bold`}>
              {user.tier}
            </span>
          </div>
          {lettersRemaining !== null && (
            <span className="text-[#888888]">
              {lettersRemaining > 0 ? `(${lettersRemaining} remaining)` : '(Unlimited)'}
            </span>
          )}
          <Link href="/pricing" className="hover:text-[#00ff9d] transition-colors">
            Upgrade
          </Link>
          <Link 
            href="/auth/login"
            className="px-4 py-2 border border-[#1a1a2e] hover:border-[#00ff9d] transition-all"
          >
            [LOGOUT]
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 font-mono">
          GENERATE COVER LETTER
        </h1>

        <div className="grid grid-cols-3 gap-8">
          <div>
            <h2 className="text-xl font-bold mb-4 font-mono">SELECT CATEGORY</h2>
            <div className="space-y-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSelectedTemplate('');
                  }}
                  className={`w-full text-left px-4 py-3 border font-mono transition-all ${
                    selectedCategory === cat.id
                      ? 'border-[#00ff9d] bg-[#12121a]'
                      : 'border-[#1a1a2e] hover:border-[#00ff9d]'
                  }`}
                >
                  [{cat.id === 'chad' ? '🦁 ' : ''}{cat.name}]
                  <span className="float-right text-[#888888]">({cat.count})</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-4 font-mono">FILL FORM</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-mono mb-2">POSITION *</label>
                <input
                  type="text"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-3 bg-[#12121a] border border-[#1a1a2e] focus:border-[#00ff9d] outline-none font-mono"
                  placeholder="e.g., Senior Frontend Engineer"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-mono mb-2">COMPANY *</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 bg-[#12121a] border border-[#1a1a2e] focus:border-[#00ff9d] outline-none font-mono"
                  placeholder="Company name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-mono mb-2">YOUR NAME *</label>
                <input
                  type="text"
                  value={formData.yourName}
                  onChange={(e) => setFormData({ ...formData, yourName: e.target.value })}
                  className="w-full px-4 py-3 bg-[#12121a] border border-[#1a1a2e] focus:border-[#00ff9d] outline-none font-mono"
                  placeholder="Your full name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-mono mb-2">YOUR EMAIL *</label>
                <input
                  type="email"
                  value={formData.yourEmail}
                  onChange={(e) => setFormData({ ...formData, yourEmail: e.target.value })}
                  className="w-full px-4 py-3 bg-[#12121a] border border-[#1a1a2e] focus:border-[#00ff9d] outline-none font-mono"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-mono mb-2">EXPERIENCE *</label>
                <textarea
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-4 py-3 bg-[#12121a] border border-[#1a1a2e] focus:border-[#00ff9d] outline-none font-mono min-h-32"
                  placeholder="Your relevant experience and achievements..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-mono mb-2">KEY SKILLS (comma separated)</label>
                <textarea
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  className="w-full px-4 py-3 bg-[#12121a] border border-[#1a1a2e] focus:border-[#00ff9d] outline-none font-mono min-h-24"
                  placeholder="React, TypeScript, Node.js..."
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-4 font-mono">PREVIEW & GENERATE</h2>
            <div className="mb-6">
              <p className="text-sm font-mono text-[#888888] mb-2">
                {selectedCategory === 'chad' ? '🦁 GOD-CHAD MODE SELECTED' : `Category: ${CATEGORIES.find(c => c.id === selectedCategory)?.name}`}
              </p>
              <div className="bg-[#12121a] p-4 border border-[#1a1a2e] min-h-64">
                {generatedLetter ? (
                  <div className="whitespace-pre-wrap font-mono text-sm">
                    {generatedLetter}
                  </div>
                ) : (
                  <p className="text-[#888888]">
                    Fill form and click [GENERATE] to create your cover letter.
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={generateLetter}
                disabled={generating}
                className="w-full py-4 bg-[#00ff9d] text-[#0a0a0f] font-bold font-mono hover:bg-[#00cc7d] transition-all disabled:opacity-50"
              >
                {generating ? '[GENERATING...]' : '[GENERATE COVER LETTER]'}
              </button>

              {generatedLetter && (
                <button
                  onClick={() => alert('PDF export requires Pro or Max tier')}
                  className="w-full py-3 border border-[#1a1a2e] font-mono hover:border-[#a855f7] transition-all"
                >
                  [EXPORT TO PDF]
                </button>
              )}

              {generatedLetter && (
                <button
                  onClick={() => navigator.clipboard.writeText(generatedLetter)}
                  className="w-full py-3 border border-[#1a1a2e] font-mono hover:border-[#00ff9d] transition-all"
                >
                  [COPY TO CLIPBOARD]
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}
