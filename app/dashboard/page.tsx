'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PaymentModal from '@/components/PaymentModal';
import { useAgencyStore } from '@/lib/store';
import { 
  Project, 
  Milestone, 
  Task, 
  Invoice, 
  ProjectMessage, 
  ProjectFile, 
  ActivityLog,
  UpdateRequestType
} from '@/types';
import { 
  fetchProjectsFromSupabase, 
  fetchMilestonesFromSupabase, 
  fetchTasksFromSupabase, 
  fetchInvoicesFromSupabase, 
  fetchMessagesFromSupabase, 
  fetchFilesFromSupabase, 
  fetchActivityLogsFromSupabase 
} from '@/lib/data-service';
import { isSupabaseConfigured } from '@/lib/supabase';
import { 
  LayoutDashboard, 
  Folder, 
  CheckSquare, 
  CreditCard, 
  MessageSquare, 
  FileText, 
  Activity, 
  Bell, 
  Send, 
  Upload, 
  Download, 
  Plus, 
  Check, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Building2, 
  User, 
  Sparkles, 
  ArrowUpRight, 
  Filter, 
  Search, 
  ShieldCheck, 
  TrendingUp, 
  Database 
} from 'lucide-react';

export default function ClientDashboardPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'updates' | 'milestones' | 'invoices' | 'messages' | 'files' | 'activity'>('overview');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  
  // Local state for interactive message composer & file upload modal & website update modal
  const [newMessageText, setNewMessageText] = useState('');
  const [newFileName, setNewFileName] = useState('');
  const [newFileUrl, setNewFileUrl] = useState('');
  const [showFileUploadModal, setShowFileUploadModal] = useState(false);

  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [updateTitle, setUpdateTitle] = useState('');
  const [updateDescription, setUpdateDescription] = useState('');
  const [updateType, setUpdateType] = useState<UpdateRequestType>('product_update');

  const { 
    state, 
    addMessage, 
    addProjectFile, 
    toggleMilestoneStatus, 
    addWebsiteUpdateRequest,
    updateTaskStatus, 
    markNotificationRead 
  } = useAgencyStore();

  // Supabase RLS Synced State
  const [supabaseDataLoaded, setSupabaseDataLoaded] = useState(false);
  const [supabaseProjects, setSupabaseProjects] = useState<Project[] | null>(null);
  const [supabaseMilestones, setSupabaseMilestones] = useState<Milestone[] | null>(null);
  const [supabaseTasks, setSupabaseTasks] = useState<Task[] | null>(null);
  const [supabaseInvoices, setSupabaseInvoices] = useState<Invoice[] | null>(null);
  const [supabaseMessages, setSupabaseMessages] = useState<ProjectMessage[] | null>(null);
  const [supabaseFiles, setSupabaseFiles] = useState<ProjectFile[] | null>(null);
  const [supabaseLogs, setSupabaseLogs] = useState<ActivityLog[] | null>(null);

  // Load Supabase RLS data if available
  useEffect(() => {
    async function loadSupabaseRLS() {
      if (isSupabaseConfigured) {
        const [p, m, t, i, msg, f, l] = await Promise.all([
          fetchProjectsFromSupabase(),
          fetchMilestonesFromSupabase(),
          fetchTasksFromSupabase(),
          fetchInvoicesFromSupabase(),
          fetchMessagesFromSupabase(),
          fetchFilesFromSupabase(),
          fetchActivityLogsFromSupabase()
        ]);
        if (p) setSupabaseProjects(p);
        if (m) setSupabaseMilestones(m);
        if (t) setSupabaseTasks(t);
        if (i) setSupabaseInvoices(i);
        if (msg) setSupabaseMessages(msg);
        if (f) setSupabaseFiles(f);
        if (l) setSupabaseLogs(l);
        setSupabaseDataLoaded(true);
      }
    }
    loadSupabaseRLS();
  }, []);

  // Use Supabase data if loaded, otherwise fallback to local store
  const projects = supabaseProjects || state.projects;
  const milestones = supabaseMilestones || state.milestones;
  const tasks = supabaseTasks || state.tasks;
  const invoices = supabaseInvoices || state.invoices;
  const messages = supabaseMessages || state.messages;
  const files = supabaseFiles || state.files;
  const activityLogs = supabaseLogs || state.activityLogs;

  // Filter items relevant to selected project (if selected) or client user
  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim() || !activeProject) return;
    addMessage(activeProject.id, newMessageText);
    setNewMessageText('');
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateTitle.trim() || !activeProject) return;
    addWebsiteUpdateRequest({
      project_id: activeProject.id,
      request_type: updateType,
      title: updateTitle,
      description: updateDescription
    });
    setUpdateTitle('');
    setUpdateDescription('');
    setShowUpdateModal(false);
  };

  const handleUploadFileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim() || !activeProject) return;
    addProjectFile(
      activeProject.id,
      newFileName,
      newFileUrl || '#',
      '1.8 MB',
      'application/pdf'
    );
    setNewFileName('');
    setNewFileUrl('');
    setShowFileUploadModal(false);
  };

  // Calculating Financial Metrics
  const totalInvoiced = invoices.reduce((acc, inv) => acc + inv.amount, 0);
  const paidInvoices = invoices.filter(inv => inv.status === 'paid');
  const unpaidInvoices = invoices.filter(inv => inv.status === 'unpaid');
  const totalPaid = paidInvoices.reduce((acc, inv) => acc + inv.amount, 0);
  const totalPending = unpaidInvoices.reduce((acc, inv) => acc + inv.amount, 0);

  return (
    <ProtectedRoute allowedRoles={['client', 'owner', 'admin']} title="Client Dashboard">
      <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
        
        {/* Navigation Bar */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Dashboard Top Header & Profile Banner */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 pt-6 pb-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              {/* User Identity Info */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-0.5 shadow-lg shadow-blue-500/20">
                  <Image
                    src={state.user.avatar_url || 'https://picsum.photos/seed/client1/150/150'}
                    alt={state.user.full_name}
                    width={56}
                    height={56}
                    className="w-full h-full rounded-[14px] object-cover bg-white"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                      Welcome back, {state.user.full_name}
                    </h1>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                      Client Portal
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                    <span>{state.user.email}</span>
                    <span>•</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      RLS Row Level Security Active
                    </span>
                  </p>
                </div>
              </div>

              {/* Status Banner */}
              <div className="flex items-center gap-3">
                {isSupabaseConfigured && (
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5" />
                    <span>Supabase Connected</span>
                  </div>
                )}
                <div className="text-right">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Project</div>
                  <div className="text-sm font-extrabold text-blue-600 dark:text-blue-400">
                    {activeProject ? activeProject.name : 'No Active Projects'}
                  </div>
                </div>
              </div>

            </div>

            {/* Dashboard Tabs Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pt-6 border-t border-slate-100 dark:border-slate-800/80 mt-6 scrollbar-none">
              {[
                { id: 'overview', label: 'ওভারভিউ (Overview)', icon: LayoutDashboard },
                { id: 'projects', label: `আমার প্রজেক্ট (${projects.length})`, icon: Folder },
                { id: 'updates', label: `আপডেট রিকোয়েস্ট (${state.updateRequests.length})`, icon: Sparkles },
                { id: 'milestones', label: 'মাইলস্টোন ও কাজ', icon: CheckSquare },
                { id: 'invoices', label: `ইনভয়েস ও পেমেন্ট (৳${totalPending * 115})`, icon: CreditCard },
                { id: 'messages', label: `মেসেজ (${messages.length})`, icon: MessageSquare },
                { id: 'files', label: `ফাইল ও রসিদ (${files.length})`, icon: FileText },
                { id: 'activity', label: 'অ্যাক্টিভিটি লগ', icon: Activity },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

          </div>
        </div>

        {/* Dashboard Main Content Body */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              
              {/* Top Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-slate-500">
                    <span className="text-xs font-bold uppercase tracking-wider">Active Projects</span>
                    <Folder className="w-5 h-5 text-blue-500" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {projects.length}
                  </div>
                  <p className="text-[11px] text-slate-500">Development & Delivery Stage</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-slate-500">
                    <span className="text-xs font-bold uppercase tracking-wider">Milestone Progress</span>
                    <CheckSquare className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {milestones.filter(m => m.status === 'completed').length} / {milestones.length}
                  </div>
                  <p className="text-[11px] text-slate-500">Deliverables Completed</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-slate-500">
                    <span className="text-xs font-bold uppercase tracking-wider">Total Invoiced</span>
                    <CreditCard className="w-5 h-5 text-indigo-500" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    ${totalInvoiced} USD
                  </div>
                  <p className="text-[11px] text-emerald-600 font-semibold">${totalPaid} Paid</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-slate-500">
                    <span className="text-xs font-bold uppercase tracking-wider">Pending Balance</span>
                    <AlertCircle className="w-5 h-5 text-amber-500" />
                  </div>
                  <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
                    ${totalPending} USD
                  </div>
                  <p className="text-[11px] text-slate-500">{unpaidInvoices.length} Unpaid Invoice(s)</p>
                </div>
              </div>

              {/* Active Project Progress Box */}
              {activeProject && (
                <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest bg-blue-500/20 text-blue-300 border border-blue-400/30 px-2.5 py-1 rounded-full">
                        Primary Project Overview
                      </span>
                      <h2 className="text-2xl font-extrabold text-white mt-2">
                        {activeProject.name}
                      </h2>
                      <p className="text-xs text-slate-300 mt-1 max-w-xl">
                        {activeProject.description}
                      </p>
                    </div>

                    <div className="text-right">
                      <div className="text-3xl font-black text-blue-400">{activeProject.progress}%</div>
                      <div className="text-xs text-slate-300 font-semibold">Overall Completion</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1">
                    <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full transition-all duration-500" 
                        style={{ width: `${activeProject.progress}%` }} 
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Status: <strong className="text-white">{activeProject.status}</strong></span>
                      <span>Estimated Launch: <strong className="text-white">{activeProject.estimated_launch_date}</strong></span>
                    </div>
                  </div>
                </div>
              )}

              {/* Two Column Layout: Milestones & Recent Messages */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Milestones Widget */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <CheckSquare className="w-4 h-4 text-blue-600" />
                      <span>Milestones Roadmap</span>
                    </h3>
                    <button 
                      onClick={() => setActiveTab('milestones')}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      View All
                    </button>
                  </div>

                  <div className="space-y-3">
                    {milestones.slice(0, 4).map((m) => (
                      <div 
                        key={m.id}
                        className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-start gap-3"
                      >
                        <button
                          onClick={() => toggleMilestoneStatus(m.id)}
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            m.status === 'completed'
                              ? 'bg-emerald-500 text-white'
                              : 'border-2 border-slate-300 dark:border-slate-600 hover:border-blue-500'
                          }`}
                        >
                          {m.status === 'completed' && <Check className="w-3.5 h-3.5" />}
                        </button>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className={`text-xs font-bold ${m.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                              {m.title}
                            </h4>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                              m.status === 'completed' 
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' 
                                : m.status === 'in_progress'
                                ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                                : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                            }`}>
                              {m.status.replace('_', ' ')}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                            {m.description}
                          </p>
                          <div className="text-[10px] text-slate-400 mt-1">Due Date: {m.due_date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Discussion Thread Widget */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-4">
                      <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-indigo-600" />
                        <span>Project Discussion</span>
                      </h3>
                      <button 
                        onClick={() => setActiveTab('messages')}
                        className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Open Full Chat
                      </button>
                    </div>

                    <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                      {messages.map((msg) => (
                        <div 
                          key={msg.id}
                          className={`p-3 rounded-2xl text-xs space-y-1 ${
                            msg.sender_role === 'client'
                              ? 'bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/60 ml-4'
                              : 'bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 mr-4'
                          }`}
                        >
                          <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold">
                            <span>{msg.sender_name}</span>
                            <span>{new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                            {msg.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Message Input */}
                  <form onSubmit={handleSendMessage} className="pt-3 border-t border-slate-200 dark:border-slate-800 flex gap-2">
                    <input
                      type="text"
                      placeholder="Type a message to project manager..."
                      value={newMessageText}
                      onChange={(e) => setNewMessageText(e.target.value)}
                      className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="submit"
                      className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  My Projects ({projects.length})
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((proj) => (
                  <div 
                    key={proj.id}
                    className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:border-blue-500 transition-all"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-full">
                          {proj.service_name || 'Website Development'}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2">
                          {proj.name}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                        {proj.status}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {proj.description}
                    </p>

                    <div className="space-y-1 pt-2">
                      <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Progress</span>
                        <span>{proj.progress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 rounded-full" 
                          style={{ width: `${proj.progress}%` }} 
                        />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex justify-between items-center text-xs text-slate-500">
                      <div>Manager: <strong className="text-slate-800 dark:text-slate-200">{proj.assigned_manager}</strong></div>
                      <div>Launch: <strong className="text-slate-800 dark:text-slate-200">{proj.estimated_launch_date}</strong></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: WEBSITE UPDATE REQUESTS */}
          {activeTab === 'updates' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    ওয়েবসাইট আপডেট ও মেইনটেন্যান্স রিকোয়েস্ট
                  </h2>
                  <p className="text-xs text-slate-500">
                    আপনার ওয়েবসাইটে নতুন প্রোডাক্ট, ব্যানার, তথ্য পরিবর্তন বা ফিচার যোগ করতে এখানে আবেদন করুন।
                  </p>
                </div>
                <button
                  onClick={() => setShowUpdateModal(true)}
                  className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>নতুন আপডেট রিকোয়েস্ট দিন</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {state.updateRequests.map((req) => (
                  <div key={req.id} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        {req.request_type.replace('_', ' ')}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        req.status === 'completed' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                        req.status === 'in_progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' :
                        'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}>
                        {req.status === 'completed' ? 'সম্পন্ন (Completed)' : req.status === 'in_progress' ? 'কাজ চলছে (In Progress)' : 'জমা দেওয়া হয়েছে'}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                      {req.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {req.description}
                    </p>

                    {req.admin_note && (
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-[11px] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        <strong>ডিপার্টমেন্ট নোট:</strong> {req.admin_note}
                      </div>
                    )}

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between text-[11px] text-slate-400">
                      <span>অ্যাসাইনড: {req.assigned_to || 'টেকনিক্যাল টিম'}</span>
                      <span>তারিখ: {new Date(req.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
                {state.updateRequests.length === 0 && (
                  <div className="col-span-2 p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400">
                    কোনো আপডেট রিকোয়েস্ট নেই। নতুন কাজের জন্য ওপরের বোতামে ক্লিক করুন।
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: MILESTONES & TASKS */}
          {activeTab === 'milestones' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Milestones & Deliverable Tasks
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Milestones List */}
                <div className="lg:col-span-2 space-y-4">
                  {milestones.map((m) => (
                    <div key={m.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => toggleMilestoneStatus(m.id)}
                            className={`w-6 h-6 rounded-lg flex items-center justify-center text-white transition-colors ${
                              m.status === 'completed' ? 'bg-emerald-500' : 'border-2 border-slate-300 dark:border-slate-600'
                            }`}
                          >
                            {m.status === 'completed' && <Check className="w-4 h-4" />}
                          </button>
                          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                            {m.title}
                          </h3>
                        </div>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          m.status === 'completed' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                        }`}>
                          {m.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 pl-9">
                        {m.description}
                      </p>
                      <div className="text-[11px] text-slate-400 pl-9 pt-1">
                        Due Date: {m.due_date} {m.completed_at ? `• Completed on ${new Date(m.completed_at).toLocaleDateString()}` : ''}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tasks Column */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                    Active Sub-Tasks
                  </h3>

                  <div className="space-y-3">
                    {tasks.map((t) => (
                      <div key={t.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs space-y-1.5">
                        <div className="font-bold text-slate-900 dark:text-white">{t.title}</div>
                        <div className="flex justify-between items-center text-[10px] text-slate-500">
                          <span>Assigned: {t.assigned_to || 'Staff'}</span>
                          <span className="uppercase font-semibold text-blue-600">{t.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: INVOICES & PAYMENTS */}
          {activeTab === 'invoices' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Invoices & Billing History
                  </h2>
                  <p className="text-xs text-slate-500">
                    Milestone invoicing, Stripe receipts, and local payment gateway transactions.
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-800">
                      <tr>
                        <th className="p-4">Invoice #</th>
                        <th className="p-4">Project</th>
                        <th className="p-4">Amount</th>
                        <th className="p-4">Due Date</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {invoices.map((inv) => (
                        <tr key={inv.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                          <td className="p-4 font-extrabold text-slate-900 dark:text-white">
                            {inv.invoice_number}
                          </td>
                          <td className="p-4 text-slate-700 dark:text-slate-300 font-semibold">
                            {inv.project_name || 'Agency Project'}
                          </td>
                          <td className="p-4 font-black text-slate-900 dark:text-white">
                            ${inv.amount} {inv.currency}
                          </td>
                          <td className="p-4 text-slate-500">
                            {inv.due_date}
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                              inv.status === 'paid'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            }`}>
                              {inv.status}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            {inv.status === 'unpaid' ? (
                              <button
                                onClick={() => setSelectedInvoice(inv)}
                                className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20"
                              >
                                Pay Now
                              </button>
                            ) : (
                              <span className="text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-end gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Paid
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: MESSAGES */}
          {activeTab === 'messages' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Project Messages
                  </h2>
                  <p className="text-xs text-slate-500">
                    Direct communication line with agency project manager & developers.
                  </p>
                </div>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-200 dark:border-slate-800">
                {messages.map((m) => (
                  <div 
                    key={m.id}
                    className={`p-4 rounded-2xl text-xs space-y-1.5 max-w-xl ${
                      m.sender_role === 'client'
                        ? 'bg-blue-600 text-white ml-auto shadow-md'
                        : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-center text-[10px] opacity-80 font-bold">
                      <span>{m.sender_name}</span>
                      <span>{new Date(m.created_at).toLocaleTimeString()}</span>
                    </div>
                    <p className="leading-relaxed">{m.message}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="flex gap-3">
                <input
                  type="text"
                  placeholder="Type message to your project manager..."
                  value={newMessageText}
                  onChange={(e) => setNewMessageText(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-500/20 flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 6: FILES */}
          {activeTab === 'files' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Project Assets & Document Repository
                  </h2>
                  <p className="text-xs text-slate-500">
                    Figma wireframes, PDF invoices, contracts, and brand assets.
                  </p>
                </div>
                <button
                  onClick={() => setShowFileUploadModal(true)}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-blue-500/20"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload File</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {files.map((f) => (
                  <div key={f.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center font-bold text-xs">
                        PDF
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-xs text-slate-900 dark:text-white truncate">
                          {f.file_name}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Uploaded by {f.uploaded_by_name} • {f.file_size}
                        </div>
                      </div>
                    </div>
                    <a
                      href={f.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download File</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: ACTIVITY LOGS */}
          {activeTab === 'activity' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Audit Activity Logs
                </h2>
                <p className="text-xs text-slate-500">
                  Real-time activity tracking across projects, invoices, payments, and milestones.
                </p>
              </div>

              <div className="space-y-3">
                {activityLogs.map((log) => (
                  <div key={log.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold">
                        <Activity className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">
                          {log.actor_name} — <span className="text-blue-600 dark:text-blue-400">{log.action}</span>
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Entity: {log.entity_type} ({log.entity_id})
                        </div>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {new Date(log.created_at).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>

        {/* MODAL DIALOGS */}
        <PaymentModal 
          invoice={selectedInvoice} 
          onClose={() => setSelectedInvoice(null)} 
        />

        {showFileUploadModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Upload Project File
              </h3>
              <form onSubmit={handleUploadFileSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">File Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Brand_Assets.pdf"
                    value={newFileName}
                    onChange={(e) => setNewFileName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">File URL / Attachment Link</label>
                  <input
                    type="url"
                    required
                    placeholder="https://drive.google.com/..."
                    value={newFileUrl}
                    onChange={(e) => setNewFileUrl(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowFileUploadModal(false)}
                    className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md"
                  >
                    Upload Asset
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showUpdateModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    ওয়েবসাইট আপডেট ও মেইনটেন্যান্স রিকোয়েস্ট
                  </h3>
                  <p className="text-xs text-slate-500">আপনার ওয়েবসাইটে কী পরিবর্তন করতে চান তা বিস্তারিত লিখুন।</p>
                </div>
                <button onClick={() => setShowUpdateModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
              </div>

              <form onSubmit={handleUpdateSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    আপডেটের ধরণ (Request Type)
                  </label>
                  <select
                    value={updateType}
                    onChange={(e: any) => setUpdateType(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
                  >
                    <option value="product_update">প্রোডাক্ট বা আইটেম আপডেট (Product Update)</option>
                    <option value="homepage_text">হোমপেজ টেক্সট পরিবর্তন (Homepage Text)</option>
                    <option value="new_banner">নতুন ব্যানার বা ছবি (New Banner / Photo)</option>
                    <option value="price_update">দাম বা অফার পরিবর্তন (Price Update)</option>
                    <option value="contact_info">যোগাযোগের তথ্য পরিবর্তন (Contact Info)</option>
                    <option value="bug_report">সমস্যা বা বাগ রিপোর্ট (Bug Report)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    শিরোনাম (Title) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: হোমপেজে নতুন ঈদ ব্যানার ও ১০টি প্রোডাক্ট অ্যাড করা"
                    value={updateTitle}
                    onChange={(e) => setUpdateTitle(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    বিস্তারিত বিবরণ (Description) *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="কী পরিবর্তন করতে হবে, কোন লিংকে বা পেজে করতে হবে তা বিস্তারিত লিখুন..."
                    value={updateDescription}
                    onChange={(e) => setUpdateDescription(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowUpdateModal(false)}
                    className="w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs"
                  >
                    বাতিল করুন
                  </button>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/20"
                  >
                    অনুরোধ জমা দিন
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Sticky Mobile Support Button */}
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2">
          <a
            href="https://wa.me/8801700000000?text=হ্যালো! আমার প্রজেক্ট বা ওয়েবসাইট সম্পর্কে সহায়তা দরকার।"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-2xl font-bold text-xs transition-transform hover:scale-105"
          >
            <span className="w-3 h-3 rounded-full bg-white animate-ping"></span>
            <span>💬 হোয়াটসঅ্যাপ সাপোর্ট</span>
          </a>
          <a
            href="tel:+8801700000000"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-full shadow-2xl font-bold text-xs transition-transform hover:scale-105"
          >
            <span>📞 সরাসরি কল করুন</span>
          </a>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
