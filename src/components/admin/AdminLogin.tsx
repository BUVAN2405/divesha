import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, KeyRound } from 'lucide-react';
import { getSupabase, isSupabaseConnected } from '../../services/supabase';

interface AdminLoginProps {
  onLoginSuccess: (userEmail: string) => void;
  onBackToStore: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({
  onLoginSuccess,
  onBackToStore,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const supabaseConnected = isSupabaseConnected();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const supabase = getSupabase();
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          setErrorMsg(error.message);
          setLoading(false);
          return;
        }

        if (data?.user?.email) {
          sessionStorage.setItem('NOOLAM_ADMIN_LOGGED_IN', 'true');
          sessionStorage.setItem('NOOLAM_ADMIN_EMAIL', data.user.email);
          onLoginSuccess(data.user.email);
          return;
        }
      }

      const envAdminEmail = ((import.meta.env.VITE_ADMIN_EMAIL as string) || '').trim().toLowerCase();
      const envAdminPass = (import.meta.env.VITE_ADMIN_PASSCODE as string) || '';

      if (
        envAdminEmail &&
        envAdminPass &&
        email.trim().toLowerCase() === envAdminEmail &&
        password === envAdminPass
      ) {
        sessionStorage.setItem('NOOLAM_ADMIN_LOGGED_IN', 'true');
        sessionStorage.setItem('NOOLAM_ADMIN_EMAIL', email.trim());
        onLoginSuccess(email.trim());
        return;
      }

      setErrorMsg(
        supabaseConnected
          ? 'Invalid admin credentials. Please verify your Supabase Auth email and password.'
          : 'Admin authentication requires Supabase Auth or configured environment credentials.'
      );
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1c140e] flex flex-col justify-center items-center p-4 sm:p-6 text-[#eef5f4]">
      <div className="w-full max-w-sm sm:max-w-md bg-[#0f2c2f] rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#1e4d52] shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#165156] text-white flex items-center justify-center mx-auto shadow-lg shadow-[#1c140e]/50">
            <Lock className="w-6 h-6" />
          </div>
          <span className="text-xs font-sans tracking-[0.12em] uppercase text-[#d4af37] font-semibold block">
            Divesha Seelai Atelier
          </span>
          <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.015em] leading-[1.2] text-white">
            Client Admin Portal
          </h2>
          <p className="text-base leading-[1.65] text-[#9cb8b6] mx-auto">
            Protected gateway for products catalog, WhatsApp billing, and sales analytics.
          </p>
        </div>

        {/* Status indicator */}
        <div className="flex items-center justify-center gap-2 text-xs py-1 px-3 rounded-full bg-black/40 border border-[#1e4d52]">
          <span className={`w-2 h-2 rounded-full ${supabaseConnected ? 'bg-emerald-400' : 'bg-amber-400'}`} />
          <span className="text-[#c7dcda] truncate">
            {supabaseConnected ? 'Supabase Live Connected' : 'Local Storage Mode (Demo Ready)'}
          </span>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs text-center animate-in fade-in">
            {errorMsg}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#d4af37] mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#70918f] absolute left-4 top-3.5" />
                <input
                  required
                  type="email"
                  placeholder="atelier-admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[44px] pl-12 pr-4 py-2 sm:py-3 rounded-xl bg-[#1c140e] border border-[#24595e] text-sm text-white placeholder-[#5c7c7a] focus:outline-none focus:border-[#d4af37]"
                />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#d4af37] mb-1">
              Master Password
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#70918f] absolute left-4 top-3.5" />
              <input
                required
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full min-h-[44px] pl-12 pr-4 py-2 sm:py-3 rounded-xl bg-[#1c140e] border border-[#24595e] text-sm text-white placeholder-[#5c7c7a] focus:outline-none focus:border-[#d4af37]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[44px] py-3 px-6 rounded-xl bg-[#165156] hover:bg-[#1e6a70] text-white font-semibold text-xs tracking-[0.1em] uppercase transition-all shadow-lg shadow-[#1c140e]/50 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span>Verifying Credentials...</span>
            ) : (
              <>
                <span>Enter Admin Atelier</span>
                <ArrowRight className="w-4 h-4 text-[#e5c07b]" />
              </>
            )}
          </button>
        </form>

        {/* Back to Store */}
        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onBackToStore}
            className="min-h-[44px] text-xs text-[#89a7a5] hover:text-white transition-colors cursor-pointer"
          >
            ← Back to Storefront
          </button>
        </div>
      </div>
    </div>
  );
};
