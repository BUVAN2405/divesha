import React, { useState } from 'react';
import { Database, Key, Phone, Copy, Check, ShieldCheck, RefreshCw, ExternalLink } from 'lucide-react';
import {
  getSupabaseCredentials,
  saveSupabaseCredentials,
  resetSupabaseClient,
  isSupabaseConnected,
  SUPABASE_SETUP_SQL,
} from '../../services/supabase';
import { getWhatsAppBusinessNumber, saveWhatsAppBusinessNumber } from '../../utils/whatsappUtils';

interface AdminSettingsTabProps {
  onRefresh: () => void;
}

export const AdminSettingsTab: React.FC<AdminSettingsTabProps> = ({ onRefresh }) => {
  const credentials = getSupabaseCredentials();
  const currentWhatsApp = getWhatsAppBusinessNumber();

  const [url, setUrl] = useState(credentials.url);
  const [anonKey, setAnonKey] = useState(credentials.anonKey);
  const [whatsAppNumber, setWhatsAppNumber] = useState(currentWhatsApp);
  const [copiedSql, setCopiedSql] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const isConnected = isSupabaseConnected();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveSupabaseCredentials(url, anonKey);
    saveWhatsAppBusinessNumber(whatsAppNumber);
    resetSupabaseClient();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
    onRefresh();
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SETUP_SQL);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  return (
    <div className="space-y-4 sm:space-y-6 max-w-4xl">
      {/* Header */}
      <div className="bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#dfd6c7] shadow-xs">
        <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold tracking-[-0.01em] text-[#1c1917]">
          Database & Cloud Configuration
        </h3>
        <span className="text-xs text-[#4f6769] mt-1 block">
          Connect your live Supabase project for PostgreSQL persistence, user authentication, and storage bucket hosting.
        </span>
      </div>

      {savedNotice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-[#825f1d] shrink-0" />
          <span>Configuration saved successfully!</span>
        </div>
      )}

      {/* Supabase Connection Form */}
      <form onSubmit={handleSave} className="bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#dfd6c7] shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#f1ece2] pb-3">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[#2c1c12]" />
            <h4 className="font-sans font-bold text-xs uppercase tracking-[0.08em] text-[#1e3538]">
              Supabase Project Credentials
            </h4>
          </div>
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-full ${
              isConnected
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {isConnected ? '● Connected' : '○ Local Storage'}
          </span>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
            Supabase Project URL (https://xxxx.supabase.co)
          </label>
          <input
            type="url"
            placeholder="https://xyzcompany.supabase.co"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#d6cbb8] text-xs text-[#1c1917] font-mono focus:outline-none focus:border-[#2c1c12]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
            Supabase Public Anon Key
          </label>
          <input
            type="password"
            placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
            value={anonKey}
            onChange={(e) => setAnonKey(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#d6cbb8] text-xs text-[#1c1917] font-mono focus:outline-none focus:border-[#2c1c12]"
          />
        </div>

        {/* WhatsApp Business Number */}
        <div className="pt-3 border-t border-[#f1ece2]">
          <div className="flex items-center gap-2 mb-2">
            <Phone className="w-4 h-4 text-[#5c3e21]" />
            <label className="text-xs font-bold uppercase tracking-[0.08em] text-[#1e3538]">
              Client WhatsApp Business Number (for wa.me links)
            </label>
          </div>
          <input
            type="tel"
            placeholder="919840012345 (with country code 91, no plus sign)"
            value={whatsAppNumber}
            onChange={(e) => setWhatsAppNumber(e.target.value)}
            className="num w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#d6cbb8] text-xs font-mono font-bold text-[#5c3e21] tracking-[0.02em] focus:outline-none focus:border-[#5c3e21]"
          />
          <span className="text-xs text-[#587274] mt-1 block">
            Used by customer checkout button to open WhatsApp chat with pre-filled order details & link preview.
          </span>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto min-h-[44px] px-6 py-2 rounded-full bg-[#2c1c12] hover:bg-[#165156] text-white text-xs font-semibold uppercase tracking-[0.1em] shadow-md shadow-[#2c1c12]/25 transition-all cursor-pointer text-center"
        >
          Save & Apply Configuration
        </button>
      </form>

      {/* SQL Setup Script Helper */}
      <div className="bg-[#faf8f5] p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#dfd6c7] shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-[0.08em] text-[#1e3538] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2c1c12]" />
              <span>Supabase SQL Setup & RLS Migration</span>
            </h4>
            <span className="text-xs text-[#4f6769] mt-1 block">
              Paste this into Supabase SQL Editor to create tables and storage bucket.
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopySql}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#2c1c12] text-[#2c1c12] hover:bg-[#2c1c12] hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 w-full sm:w-auto"
          >
            {copiedSql ? (
              <>
                <Check className="w-4 h-4 text-[#825f1d]" />
                <span className="text-[#5c3e21]">Copied SQL!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy SQL Script</span>
              </>
            )}
          </button>
        </div>

        <pre className="p-3 sm:p-4 rounded-xl bg-[#1c140e] text-[#d8e8e6] font-mono text-xs overflow-x-auto max-h-40 sm:max-h-52 border border-[#1a4347]">
          {SUPABASE_SETUP_SQL}
        </pre>
      </div>
    </div>
  );
};
