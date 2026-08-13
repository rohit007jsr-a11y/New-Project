'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldAlert, Lock, UserCheck, ArrowLeft, Key, Building2, User } from 'lucide-react';
import { useAgencyStore } from '@/lib/store';
import { UserRole } from '@/types';
import AuthModal from '@/components/AuthModal';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
  title?: string;
}

export default function ProtectedRoute({ children, allowedRoles, title = 'Protected Area' }: ProtectedRouteProps) {
  const { state, switchUserRole } = useAgencyStore();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [supabaseUser, setSupabaseUser] = useState<any>(null);
  const [supabaseRole, setSupabaseRole] = useState<UserRole | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function checkAuth() {
      if (isSupabaseConfigured && supabase) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            setSupabaseUser(session.user);
            // Fetch profile role from public.profiles
            const { data: profile } = await supabase
              .from('profiles')
              .select('role')
              .eq('id', session.user.id)
              .single();

            if (profile?.role && mounted) {
              setSupabaseRole(profile.role as UserRole);
            }
          }
        } catch (e) {
          console.warn('Error checking Supabase session:', e);
        }
      }
      if (mounted) setCheckingAuth(false);
    }

    checkAuth();
    return () => { mounted = false; };
  }, []);

  const currentRole = supabaseRole || state.user.role;
  const isAllowed = allowedRoles.includes(currentRole as UserRole) || 
    (allowedRoles.includes('admin') && ['owner', 'admin', 'project_manager', 'developer', 'designer', 'support_agent'].includes(currentRole));

  if (checkingAuth) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs font-semibold text-slate-500">Verifying session permissions & RLS credentials...</p>
      </div>
    );
  }

  if (!isAllowed) {
    const isTargetingAdmin = allowedRoles.some(r => ['admin', 'owner', 'project_manager'].includes(r));

    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4 sm:p-6 bg-slate-900/5 dark:bg-slate-950">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-8 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-500 mx-auto flex items-center justify-center border border-amber-500/20">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-widest font-extrabold bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 px-2.5 py-1 rounded-full">
              Route Guard Policy
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Access Restricted
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
              You are currently viewing as <strong className="text-slate-900 dark:text-white uppercase">{currentRole}</strong>. 
              This section ({title}) requires <strong className="text-blue-600 dark:text-blue-400">{isTargetingAdmin ? 'Agency Admin / Staff' : 'Client'}</strong> authorization.
            </p>
          </div>

          {/* Quick Demo Switcher Card */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3 text-left">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-blue-500" />
                <span>Demo Perspective Switch</span>
              </span>
              <span className="text-[10px] text-slate-400">Instant Toggle</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Switch role perspective instantly to test complete Client or Admin workflows in demo mode:
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => switchUserRole('client')}
                className="py-2.5 px-3 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-all text-center shadow-md shadow-blue-500/20"
              >
                Switch to Client Portal
              </button>
              <button
                onClick={() => switchUserRole('owner')}
                className="py-2.5 px-3 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition-all text-center shadow-md shadow-indigo-500/20"
              >
                Switch to Admin Portal
              </button>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setAuthModalOpen(true)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all"
            >
              <Key className="w-3.5 h-3.5" />
              <span>Sign In with Supabase Account</span>
            </button>
            <Link
              href="/"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>

        <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      </div>
    );
  }

  return <>{children}</>;
}
