'use client';

import React from 'react';
import { X, Key, ShieldAlert } from 'lucide-react';
import { useAuth } from '@/lib/auth/authContext';

export default function SupabaseConfigModal() {
  const { isConfigModalOpen, closeConfigModal } = useAuth();

  if (!isConfigModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
        onClick={closeConfigModal}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 z-10 border border-stone-100 max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="flex items-start justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900">Supabase Credentials Required</h3>
              <p className="text-xs text-stone-500">Real Google OAuth configuration</p>
            </div>
          </div>
          <button
            onClick={closeConfigModal}
            className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-500 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-4 space-y-4">
          <p className="text-xs text-stone-700 leading-relaxed">
            The app uses real Supabase Google OAuth. To authenticate live Google accounts, provide your Supabase project credentials in <code className="bg-stone-100 px-1.5 py-0.5 rounded text-brand-600 font-mono text-[11px]">.env.local</code>:
          </p>

          <div className="bg-stone-900 text-stone-100 rounded-2xl p-4 font-mono text-xs overflow-x-auto space-y-1">
            <p className="text-stone-400"># Create .env.local in your root directory:</p>
            <p className="text-emerald-400">NEXT_PUBLIC_SUPABASE_URL=https://&lt;your-project-id&gt;.supabase.co</p>
            <p className="text-emerald-400">NEXT_PUBLIC_SUPABASE_ANON_KEY=&lt;your-anon-key&gt;</p>
          </div>

          <div className="space-y-2 text-xs text-stone-600">
            <p className="font-semibold text-stone-900">Required Supabase Setup for Google OAuth:</p>
            <ol className="list-decimal list-inside space-y-1.5 pl-1 text-stone-600">
              <li>Open your <strong className="text-stone-800">Supabase Dashboard → Authentication → Providers</strong>.</li>
              <li>Toggle <strong className="text-stone-800">Google</strong> to Enabled and enter your Google Cloud OAuth Client ID & Secret.</li>
              <li>Add this Redirect URL to your Google Cloud Console and Supabase:
                <div className="mt-1 bg-stone-100 p-2 rounded-lg font-mono text-[11px] text-stone-800 break-all select-all">
                  http://localhost:3000/auth/callback
                </div>
              </li>
            </ol>
          </div>

          <div className="pt-2 border-t border-stone-100 flex gap-2">
            <button
              onClick={closeConfigModal}
              className="w-full py-2.5 px-4 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs rounded-xl transition-colors"
            >
              Close & Continue Browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
