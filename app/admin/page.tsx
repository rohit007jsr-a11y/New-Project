'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAgencyStore } from '@/lib/store';
import { 
  Project, 
  Milestone, 
  Task, 
  Invoice, 
  Lead, 
  ProjectMessage, 
  ProjectFile, 
  ActivityLog, 
  UserRole 
} from '@/types';
import { 
  fetchProjectsFromSupabase, 
  fetchMilestonesFromSupabase, 
  fetchTasksFromSupabase, 
  fetchInvoicesFromSupabase, 
  fetchMessagesFromSupabase, 
  fetchFilesFromSupabase, 
  fetchActivityLogsFromSupabase, 
  fetchLeadsFromSupabase 
} from '@/lib/data-service';
import { isSupabaseConfigured } from '@/lib/supabase';
import { 
  Building2, 
  Users, 
  FolderPlus, 
  FilePlus, 
  DollarSign, 
  CheckSquare, 
  MessageSquare, 
  FileText, 
  Activity, 
  TrendingUp, 
  Filter, 
  Plus, 
  Edit3, 
  Trash2, 
  Check, 
  Send, 
  Upload, 
  Search, 
  ShieldCheck, 
  UserCheck, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  Briefcase, 
  Database,
  CreditCard
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'leads' | 'projects' | 'milestones' | 'invoices' | 'payments' | 'messages' | 'files' | 'activity' | 'team'>('overview');
  
  // Modals state
  const [showCreateProjectModal, setShowCreateProjectModal] = useState(false);
  const [showCreateInvoiceModal, setShowCreateInvoiceModal] = useState(false);
  const [showCreateMilestoneModal, setShowCreateMilestoneModal] = useState(false);
  const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);
  const [showConvertLeadModal, setShowConvertLeadModal] = useState<Lead | null>(null);

  // Form states
  const [projName, setProjName] = useState('');
  const [projClientName, setProjClientName] = useState('');
  const [projClientEmail, setProjClientEmail] = useState('');
  const [projService, setProjService] = useState('Custom Web Application');
  const [projBudget, setProjBudget] = useState('1500');
  const [projManager, setProjManager] = useState('Amina Rahman');

  const [invProjectId, setInvProjectId] = useState('');
  const [invAmount, setInvAmount] = useState('500');
  const [invDueDate, setInvDueDate] = useState(() => new Date(Date.now() + 14*24*3600*1000).toISOString().split('T')[0]);

  const [mTitle, setMTitle] = useState('');
  const [mProjectId, setMProjectId] = useState('');
  const [mDescription, setMDescription] = useState('');
  const [mDueDate, setMDueDate] = useState(() => new Date(Date.now() + 7*24*3600*1000).toISOString().split('T')[0]);

  const [tTitle, setTTitle] = useState('');
  const [tMilestoneId, setTMilestoneId] = useState('');
  const [tAssignedTo, setTAssignedTo] = useState('Rahim Chowdhury');

  const [replyMessageText, setReplyMessageText] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState('');

  const { 
    state, 
    createProject, 
    createInvoice, 
    addMilestone, 
    addTask, 
    addMessage, 
    addProjectFile, 
    toggleMilestoneStatus, 
    updateProjectProgress, 
    updateLeadStatus, 
    convertLeadToProject, 
    payInvoice,
    verifyManualPayment
  } = useAgencyStore();

  // Supabase Data
  const [supabaseProjects, setSupabaseProjects] = useState<Project[] | null>(null);
  const [supabaseLeads, setSupabaseLeads] = useState<Lead[] | null>(null);

  useEffect(() => {
    async function loadSupabase() {
      if (isSupabaseConfigured) {
        const [p, l] = await Promise.all([
          fetchProjectsFromSupabase(),
          fetchLeadsFromSupabase()
        ]);
        if (p) setSupabaseProjects(p);
        if (l) setSupabaseLeads(l);
      }
    }
    loadSupabase();
  }, []);

  const projects = supabaseProjects || state.projects;
  const leads = supabaseLeads || state.leads;
  const milestones = state.milestones;
  const tasks = state.tasks;
  const invoices = state.invoices;
  const messages = state.messages;
  const files = state.files;
  const activityLogs = state.activityLogs;

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  // Financial Metrics
  const totalCollected = invoices.filter(i => i.status === 'paid').reduce((a, b) => a + b.amount, 0);
  const totalPending = invoices.filter(i => i.status === 'unpaid').reduce((a, b) => a + b.amount, 0);

  // Handlers
  const handleCreateProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName.trim() || !projClientName.trim()) return;

    createProject({
      client_id: 'usr-client-new',
      client_name: projClientName,
      client_email: projClientEmail,
      service_id: 'srv-custom',
      service_name: projService,
      name: projName,
      description: `Client project for ${projClientName} (${projService})`,
      status: 'Planning',
      progress: 5,
      start_date: new Date().toISOString().split('T')[0],
      estimated_launch_date: new Date(Date.now() + 30*24*3600*1000).toISOString().split('T')[0],
      assigned_manager: projManager
    });

    setProjName('');
    setProjClientName('');
    setProjClientEmail('');
    setShowCreateProjectModal(false);
  };

  const handleCreateInvoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const proj = projects.find(p => p.id === invProjectId) || projects[0];
    if (!proj) return;

    createInvoice({
      project_id: proj.id,
      project_name: proj.name,
      client_id: proj.client_id,
      client_name: proj.client_name,
      client_email: proj.client_email,
      invoice_number: `PH-2026-${Math.floor(100 + Math.random() * 900)}`,
      amount: parseFloat(invAmount) || 500,
      currency: 'USD',
      due_date: invDueDate,
      status: 'unpaid'
    });

    setShowCreateInvoiceModal(false);
  };

  const handleCreateMilestoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const proj = projects.find(p => p.id === mProjectId) || projects[0];
    if (!proj || !mTitle.trim()) return;

    addMilestone({
      project_id: proj.id,
      title: mTitle,
      description: mDescription,
      due_date: mDueDate,
      status: 'pending',
      sort_order: milestones.length + 1
    });

    setMTitle('');
    setMDescription('');
    setShowCreateMilestoneModal(false);
  };

  const handleCreateTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const m = milestones.find(m => m.id === tMilestoneId) || milestones[0];
    if (!m || !tTitle.trim()) return;

    addTask({
      milestone_id: m.id,
      project_id: m.project_id,
      title: tTitle,
      status: 'todo',
      assigned_to: tAssignedTo
    });

    setTTitle('');
    setShowCreateTaskModal(false);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyMessageText.trim() || !activeProject) return;
    addMessage(activeProject.id, replyMessageText);
    setReplyMessageText('');
  };

  return (
    <ProtectedRoute 
      allowedRoles={['admin', 'owner', 'project_manager', 'developer', 'designer', 'support_agent']} 
      title="Admin Agency Control Panel"
    >
      <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
        
        {/* Navigation */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Admin Header */}
        <div className="bg-slate-900 text-white pt-6 pb-4 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-indigo-500/20">
                  <div className="w-full h-full rounded-[14px] bg-slate-900 flex items-center justify-center font-black text-indigo-400 text-lg">
                    HQ
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-black text-white">
                      PartnerHub Executive Control Panel
                    </h1>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {state.user.role.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
                    <span>Logged in as: <strong>{state.user.full_name}</strong></span>
                    <span>•</span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Supabase Staff RLS Active
                    </span>
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowCreateProjectModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  <FolderPlus className="w-4 h-4" />
                  <span>New Project</span>
                </button>
                <button
                  onClick={() => setShowCreateInvoiceModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/20"
                >
                  <FilePlus className="w-4 h-4" />
                  <span>Issue Invoice</span>
                </button>
              </div>
            </div>

            {/* Admin Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pt-6 border-t border-slate-800/80 mt-6 scrollbar-none">
              {[
                { id: 'overview', label: 'Overview Metrics', icon: Building2 },
                { id: 'leads', label: `Leads & Inquiries (${leads.length})`, icon: TrendingUp },
                { id: 'projects', label: `Projects (${projects.length})`, icon: Briefcase },
                { id: 'milestones', label: `Roadmaps & Tasks (${milestones.length})`, icon: CheckSquare },
                { id: 'invoices', label: `Invoices ($${totalCollected})`, icon: DollarSign },
                { id: 'payments', label: `Payment Queue (${state.payments.filter(p => p.status === 'pending').length})`, icon: CreditCard },
                { id: 'messages', label: `Client Messages (${messages.length})`, icon: MessageSquare },
                { id: 'files', label: `Files (${files.length})`, icon: FileText },
                { id: 'activity', label: 'System Audit Logs', icon: Activity },
                { id: 'team', label: `Team (${state.team.length})`, icon: Users },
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
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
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

        {/* Admin Content Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              
              {/* Financial & Operational KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
                  <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase">
                    <span>Collected Revenue</span>
                    <DollarSign className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    ${totalCollected} USD
                  </div>
                  <div className="text-[11px] text-emerald-600 font-semibold">100% Cleared Payments</div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
                  <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase">
                    <span>Accounts Receivable</span>
                    <Clock className="w-5 h-5 text-amber-500" />
                  </div>
                  <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
                    ${totalPending} USD
                  </div>
                  <div className="text-[11px] text-slate-500">{invoices.filter(i => i.status === 'unpaid').length} Pending Invoices</div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
                  <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase">
                    <span>Active Projects</span>
                    <Briefcase className="w-5 h-5 text-blue-500" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {projects.length}
                  </div>
                  <div className="text-[11px] text-blue-600 font-semibold">Across 4 Engineering Teams</div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
                  <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase">
                    <span>New Leads Pipeline</span>
                    <TrendingUp className="w-5 h-5 text-purple-500" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {leads.filter(l => l.status === 'new').length}
                  </div>
                  <div className="text-[11px] text-slate-500">Ready for Conversion</div>
                </div>
              </div>

              {/* Two Columns: Recent Leads Pipeline & Active Project Statuses */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Leads Conversion Column */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      <span>Incoming Client Inquiries</span>
                    </h3>
                    <button onClick={() => setActiveTab('leads')} className="text-xs font-bold text-blue-600 hover:underline">
                      View All Leads
                    </button>
                  </div>

                  <div className="space-y-3">
                    {leads.slice(0, 4).map((l) => (
                      <div key={l.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
                        <div>
                          <div className="font-extrabold text-slate-900 dark:text-white">{l.name} ({l.company || 'Direct'})</div>
                          <div className="text-[11px] text-slate-500">{l.service_name} • Budget: {l.budget_range || '$1,000+'}</div>
                        </div>
                        {l.status === 'new' ? (
                          <button
                            onClick={() => convertLeadToProject(l.id)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-[11px] hover:bg-emerald-700"
                          >
                            Convert to Project
                          </button>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                            {l.status}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Status Overview */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-indigo-600" />
                      <span>Active Engineering Projects</span>
                    </h3>
                    <button onClick={() => setActiveTab('projects')} className="text-xs font-bold text-blue-600 hover:underline">
                      Manage Projects
                    </button>
                  </div>

                  <div className="space-y-4">
                    {projects.map((p) => (
                      <div key={p.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                        <div className="flex justify-between font-bold">
                          <span className="text-slate-900 dark:text-white">{p.name}</span>
                          <span className="text-blue-600">{p.progress}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                          <div className="h-full bg-blue-600 rounded-full" style={{ width: `${p.progress}%` }} />
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-500 pt-1">
                          <span>Client: {p.client_name}</span>
                          <span>Manager: {p.assigned_manager}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* LEADS */}
          {activeTab === 'leads' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Lead Generation & Sales Pipeline
                </h2>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="p-4">Contact</th>
                      <th className="p-4">Requested Service</th>
                      <th className="p-4">Budget</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {leads.map((l) => (
                      <tr key={l.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="p-4">
                          <div className="font-bold text-slate-900 dark:text-white">{l.name}</div>
                          <div className="text-[10px] text-slate-500">{l.email} • {l.company || 'Individual'}</div>
                        </td>
                        <td className="p-4 text-slate-700 dark:text-slate-300 font-medium">
                          {l.service_name}
                        </td>
                        <td className="p-4 font-bold text-slate-900 dark:text-white">
                          {l.budget_range || '$1,000+'}
                        </td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                            l.status === 'converted' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          }`}>
                            {l.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {l.status !== 'converted' ? (
                            <button
                              onClick={() => convertLeadToProject(l.id)}
                              className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                            >
                              Convert to Project
                            </button>
                          ) : (
                            <span className="text-emerald-600 font-bold text-xs">Converted ✓</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Engineering Projects Directory
                </h2>
                <button
                  onClick={() => setShowCreateProjectModal(true)}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Project</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((p) => (
                  <div key={p.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{p.name}</h3>
                        <p className="text-xs text-slate-500">Client: {p.client_name} ({p.client_email})</p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                        {p.status}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span>Progress Update</span>
                        <span>{p.progress}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={p.progress}
                        onChange={(e) => updateProjectProgress(p.id, p.status, parseInt(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                    </div>

                    <div className="pt-2 flex justify-between items-center text-xs text-slate-500">
                      <span>Manager: <strong>{p.assigned_manager}</strong></span>
                      <span>Target: <strong>{p.estimated_launch_date}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MILESTONES & TASKS */}
          {activeTab === 'milestones' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Milestone Roadmaps & Tasks
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowCreateMilestoneModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Milestone</span>
                  </button>
                  <button
                    onClick={() => setShowCreateTaskModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Task</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Milestones List */}
                <div className="space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">Milestones</h3>
                  {milestones.map((m) => (
                    <div key={m.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleMilestoneStatus(m.id)}
                          className={`w-5 h-5 rounded flex items-center justify-center text-white ${
                            m.status === 'completed' ? 'bg-emerald-500' : 'border border-slate-300'
                          }`}
                        >
                          {m.status === 'completed' && <Check className="w-3.5 h-3.5" />}
                        </button>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{m.title}</div>
                          <div className="text-[10px] text-slate-400">Due: {m.due_date}</div>
                        </div>
                      </div>
                      <span className="uppercase text-[10px] font-bold text-blue-600">{m.status}</span>
                    </div>
                  ))}
                </div>

                {/* Tasks List */}
                <div className="space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">Sub-Tasks</h3>
                  {tasks.map((t) => (
                    <div key={t.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                      <div className="font-bold text-slate-900 dark:text-white">{t.title}</div>
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>Assignee: {t.assigned_to || 'Staff'}</span>
                        <span className="uppercase font-bold text-blue-600">{t.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* INVOICES */}
          {activeTab === 'invoices' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Agency Invoices & Financial Ledger
                </h2>
                <button
                  onClick={() => setShowCreateInvoiceModal(true)}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Issue Custom Invoice</span>
                </button>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="p-4">Invoice #</th>
                      <th className="p-4">Client</th>
                      <th className="p-4">Project</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {invoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="p-4 font-bold text-slate-900 dark:text-white">{inv.invoice_number}</td>
                        <td className="p-4">{inv.client_name} ({inv.client_email})</td>
                        <td className="p-4">{inv.project_name || 'Agency Project'}</td>
                        <td className="p-4 font-black">${inv.amount} USD</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                            inv.status === 'paid' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {inv.status === 'unpaid' && (
                            <button
                              onClick={() => payInvoice(inv.id, 'stripe')}
                              className="px-3 py-1 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                            >
                              Mark Paid
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PAYMENT VERIFICATION QUEUE */}
          {activeTab === 'payments' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    পেমেন্ট ভেরিফিকেশন কিউ (bKash / Nagad / Bank)
                  </h2>
                  <p className="text-xs text-slate-500">
                    গ্রাহকদের জমাকৃত ম্যানুয়াল পেমেন্ট ট্রানজেকশন আইডি ও রসিদ যাচাই করে অনুমোদন বা প্রত্যাখ্যান করুন।
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="p-4">গেটওয়ে / মাধ্যম</th>
                      <th className="p-4">গ্রাহক</th>
                      <th className="p-4">পরিমাণ (BDT)</th>
                      <th className="p-4 font-mono">ট্রানজেকশন ID</th>
                      <th className="p-4">স্ট্যাটাস</th>
                      <th className="p-4 text-right">কার্যক্রম (Verify)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {state.payments.map((pay) => (
                      <tr key={pay.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="p-4 font-bold uppercase text-slate-900 dark:text-white">
                          {pay.provider}
                        </td>
                        <td className="p-4">
                          {pay.sender_name} <br/>
                          <span className="text-[10px] text-slate-400 font-mono">{pay.sender_phone}</span>
                        </td>
                        <td className="p-4 font-black text-emerald-600">
                          ৳{pay.amount_bdt.toLocaleString('en-US')}
                        </td>
                        <td className="p-4 font-mono font-bold text-slate-800 dark:text-slate-200">
                          {pay.transaction_id}
                          {pay.screenshot_url && (
                            <div className="text-[10px] text-blue-500 underline mt-0.5">
                              📎 স্ক্রিনশট সংযুক্ত
                            </div>
                          )}
                        </td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                            pay.status === 'verified' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                            pay.status === 'failed' ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300' :
                            'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}>
                            {pay.status}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          {pay.status === 'pending' ? (
                            <>
                              <button
                                onClick={() => verifyManualPayment(pay.id, true, 'Verified by Admin')}
                                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow"
                              >
                                অনুমোদন (Approve)
                              </button>
                              <button
                                onClick={() => verifyManualPayment(pay.id, false, 'Rejected due to invalid TrxID')}
                                className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow"
                              >
                                প্রত্যাখ্যান
                              </button>
                            </>
                          ) : (
                            <span className="text-[11px] text-slate-400 font-medium">যাচাইকৃত</span>
                          )}
                        </td>
                      </tr>
                    ))}
                    {state.payments.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-400">
                          কোনো পেমেন্ট রিকোয়েস্ট জমা পড়েনি।
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MESSAGES */}
          {activeTab === 'messages' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Client Communication Thread
              </h2>

              <div className="space-y-4 max-h-96 overflow-y-auto p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-200 dark:border-slate-800">
                {messages.map((m) => (
                  <div key={m.id} className={`p-4 rounded-2xl text-xs space-y-1 max-w-xl ${
                    m.sender_role !== 'client' ? 'bg-indigo-600 text-white ml-auto' : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border'
                  }`}>
                    <div className="flex justify-between text-[10px] opacity-80 font-bold">
                      <span>{m.sender_name} ({m.sender_role})</span>
                      <span>{new Date(m.created_at).toLocaleTimeString()}</span>
                    </div>
                    <p>{m.message}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendReply} className="flex gap-3">
                <input
                  type="text"
                  placeholder="Reply to client as Staff..."
                  value={replyMessageText}
                  onChange={(e) => setReplyMessageText(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <button type="submit" className="px-6 py-3 bg-indigo-600 text-white font-bold text-xs rounded-xl shadow-md">
                  Send Reply
                </button>
              </form>
            </div>
          )}

          {/* FILES */}
          {activeTab === 'files' && (
            <div className="space-y-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Project Files & Deliverables Repository
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {files.map((f) => (
                  <div key={f.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
                    <div className="font-bold text-xs text-slate-900 dark:text-white">{f.file_name}</div>
                    <div className="text-[10px] text-slate-400">Uploaded by {f.uploaded_by_name} • {f.file_size}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ACTIVITY */}
          {activeTab === 'activity' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                System Audit Trail & Activity Feed
              </h2>
              <div className="space-y-3">
                {activityLogs.map((log) => (
                  <div key={log.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white">{log.actor_name}</span> — <span className="text-indigo-600 font-semibold">{log.action}</span>
                      <div className="text-[10px] text-slate-400">Entity: {log.entity_type} ({log.entity_id})</div>
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">{new Date(log.created_at).toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TEAM */}
          {activeTab === 'team' && (
            <div className="space-y-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Engineering Team Directory
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {state.team.map((member) => (
                  <div key={member.id} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center space-y-3">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      width={64}
                      height={64}
                      className="w-16 h-16 rounded-full mx-auto object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="font-extrabold text-sm text-slate-900 dark:text-white">{member.name}</div>
                      <div className="text-xs text-blue-600 font-bold">{member.role}</div>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Skills: {member.skills?.join(', ')} • {member.availability}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>

        {/* MODALS */}
        {showCreateProjectModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Create New Project</h3>
              <form onSubmit={handleCreateProjectSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Project Name (e.g. Acme SaaS Storefront)"
                  value={projName}
                  onChange={(e) => setProjName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <input
                  type="text"
                  required
                  placeholder="Client Full Name"
                  value={projClientName}
                  onChange={(e) => setProjClientName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <input
                  type="email"
                  required
                  placeholder="Client Email"
                  value={projClientEmail}
                  onChange={(e) => setProjClientEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setShowCreateProjectModal(false)} className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs">
                    Cancel
                  </button>
                  <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md">
                    Create Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showCreateInvoiceModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Issue Custom Invoice</h3>
              <form onSubmit={handleCreateInvoiceSubmit} className="space-y-3">
                <select
                  value={invProjectId}
                  onChange={(e) => setInvProjectId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                >
                  <option value="">Select Target Project</option>
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.client_name})</option>
                  ))}
                </select>
                <input
                  type="number"
                  required
                  placeholder="Amount (USD)"
                  value={invAmount}
                  onChange={(e) => setInvAmount(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <input
                  type="date"
                  required
                  value={invDueDate}
                  onChange={(e) => setInvDueDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setShowCreateInvoiceModal(false)} className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs">
                    Cancel
                  </button>
                  <button type="submit" className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-md">
                    Issue Invoice
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showCreateMilestoneModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Add Milestone</h3>
              <form onSubmit={handleCreateMilestoneSubmit} className="space-y-3">
                <select
                  value={mProjectId}
                  required
                  onChange={(e) => setMProjectId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                >
                  <option value="">Select Project</option>
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Milestone Title (e.g. UI/UX Figma Design Handover)"
                  value={mTitle}
                  onChange={(e) => setMTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <textarea
                  placeholder="Description..."
                  value={mDescription}
                  onChange={(e) => setMDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <input
                  type="date"
                  value={mDueDate}
                  onChange={(e) => setMDueDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setShowCreateMilestoneModal(false)} className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs">
                    Cancel
                  </button>
                  <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md">
                    Save Milestone
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showCreateTaskModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Add Sub-Task</h3>
              <form onSubmit={handleCreateTaskSubmit} className="space-y-3">
                <select
                  value={tMilestoneId}
                  required
                  onChange={(e) => setTMilestoneId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                >
                  <option value="">Select Milestone</option>
                  {milestones.map(m => (
                    <option key={m.id} value={m.id}>{m.title}</option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Task Title (e.g. Setup Supabase Auth Trigger)"
                  value={tTitle}
                  onChange={(e) => setTTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <input
                  type="text"
                  placeholder="Assigned To (e.g. Rahim Chowdhury)"
                  value={tAssignedTo}
                  onChange={(e) => setTAssignedTo(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setShowCreateTaskModal(false)} className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs">
                    Cancel
                  </button>
                  <button type="submit" className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-md">
                    Create Task
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
