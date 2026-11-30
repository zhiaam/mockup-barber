"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Database,
  Info,
} from "lucide-react";
import { checkSupabaseHealth } from "@/lib/dataSync";

export default function SyncStatusBar() {
  const [isConnected, setIsConnected] = useState(null);
  const [checking, setChecking] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  const runCheck = async () => {
    setChecking(true);
    const healthy = await checkSupabaseHealth();
    setIsConnected(healthy);
    setChecking(false);
  };

  useEffect(() => {
    runCheck();
  }, []);

  return (
    <div className="mb-6 rounded-2xl border transition-all overflow-hidden bg-white dark:bg-[#151515] shadow-sm">
      <div
        className={`px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-medium ${
          isConnected
            ? "border-emerald-500/20 bg-emerald-500/[0.04] text-emerald-700 dark:text-emerald-400"
            : "border-amber-500/20 bg-amber-500/[0.04] text-amber-700 dark:text-amber-400"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <Database size={16} className={isConnected ? "text-emerald-500" : "text-amber-500"} />
          <span className="font-bold uppercase tracking-wider text-[11px]">
            {checking
              ? "Checking Database Connection..."
              : isConnected
              ? "Supabase Database: Connected & Synchronized"
              : "Storage Status: Local Persistence Active (Supabase Paused / Offline)"}
          </span>
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              checking
                ? "bg-gray-400 animate-pulse"
                : isConnected
                ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                : "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
            }`}
          />
        </div>

        <div className="flex items-center gap-2">
          {!isConnected && !checking && (
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-800 dark:text-amber-300 font-semibold text-[11px] transition-colors"
            >
              <Info size={12} />
              {showDetails ? "Hide Diagnostic" : "Why is this offline?"}
              {showDetails ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          )}

          <button
            onClick={runCheck}
            disabled={checking}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-gray-200 dark:border-white/10 hover:border-accent text-gray-700 dark:text-gray-300 font-semibold text-[11px] transition-colors"
            title="Recheck Supabase connection"
          >
            <RefreshCw size={11} className={checking ? "animate-spin" : ""} />
            {checking ? "Checking..." : "Recheck"}
          </button>
        </div>
      </div>

      {/* Expanded diagnostic helper when Supabase is not reachable */}
      {showDetails && !isConnected && (
        <div className="px-5 py-4 border-t border-amber-500/10 bg-amber-50/50 dark:bg-amber-950/20 text-xs text-gray-700 dark:text-gray-300 space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertTriangle size={16} className="text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-gray-900 dark:text-white">
                All your CRUD edits, additions, and deletions are 100% saved in Browser Storage
              </p>
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                You can add, edit, and delete Products, Services, and Staff right now without losing any data on page reload.
              </p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white dark:bg-black/40 border border-amber-500/20 space-y-2">
            <p className="font-bold text-[11px] uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Why Supabase is not connecting yet:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-[11px] text-gray-600 dark:text-gray-300">
              <li>
                <strong>Project Paused:</strong> Supabase free-tier projects automatically pause after a week of inactivity. If paused, open your{" "}
                <a
                  href="https://supabase.com/dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline font-semibold inline-flex items-center gap-0.5"
                >
                  Supabase Dashboard <ExternalLink size={10} />
                </a>{" "}
                and click <em>&quot;Resume project&quot;</em>.
              </li>
              <li>
                <strong>Project Reference:</strong> Current configured URL is{" "}
                <code className="px-1.5 py-0.5 bg-gray-100 dark:bg-white/10 rounded font-mono text-accent">
                  https://hkryahavdjfctulsnqsa.supabase.co
                </code>
                . Double check if this matches your Supabase Project Settings &gt; API.
              </li>
              <li>
                <strong>Database Schema:</strong> Make sure you have executed{" "}
                <code className="px-1.5 py-0.5 bg-gray-100 dark:bg-white/10 rounded font-mono text-accent">
                  supabase/schema.sql
                </code>{" "}
                in your Supabase SQL Editor so tables exist.
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
