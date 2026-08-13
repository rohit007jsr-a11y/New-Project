'use client';

import { useState, useEffect } from 'react';
import { 
  Lead, 
  Project, 
  Milestone, 
  Task, 
  Invoice, 
  Payment, 
  ProjectMessage, 
  ProjectFile, 
  UserProfile, 
  UserRole, 
  ServiceCategory, 
  PricingPackage, 
  CaseStudy, 
  FAQ, 
  Testimonial, 
  TeamMember,
  AppNotification,
  ActivityLog,
  WebsitePackage,
  WebsiteUpdateRequest,
  PaymentGatewaySettings
} from '@/types';
import { 
  INITIAL_SERVICES, 
  INITIAL_PACKAGES, 
  INITIAL_CASE_STUDIES, 
  INITIAL_FAQS, 
  INITIAL_TESTIMONIALS, 
  INITIAL_TEAM, 
  INITIAL_LEADS, 
  INITIAL_PROJECTS, 
  INITIAL_MILESTONES, 
  INITIAL_TASKS, 
  INITIAL_INVOICES, 
  INITIAL_MESSAGES,
  INITIAL_WEBSITE_PACKAGES,
  DEFAULT_PAYMENT_GATEWAY_SETTINGS
} from '@/lib/data/initialData';

const LOCAL_STORAGE_KEY = 'partnerhub_bd_db_v2';

interface AppState {
  user: UserProfile;
  services: ServiceCategory[];
  packages: PricingPackage[];
  websitePackages: WebsitePackage[];
  caseStudies: CaseStudy[];
  faqs: FAQ[];
  testimonials: Testimonial[];
  team: TeamMember[];
  leads: Lead[];
  projects: Project[];
  milestones: Milestone[];
  tasks: Task[];
  invoices: Invoice[];
  payments: Payment[];
  updateRequests: WebsiteUpdateRequest[];
  paymentSettings: PaymentGatewaySettings;
  messages: ProjectMessage[];
  files: ProjectFile[];
  notifications: AppNotification[];
  activityLogs: ActivityLog[];
}

const DEFAULT_CLIENT_USER: UserProfile = {
  id: 'usr-client-1',
  full_name: 'তানভীর হোসেন (Tanvir Hossain)',
  email: 'tanvir@fashionhouse.bd',
  phone: '01711000111',
  whatsapp: '01711000111',
  business_name: 'গ্রিনফিল্ড ফ্যাশন হাউস',
  business_type: 'online_shop',
  division: 'ঢাকা (Dhaka)',
  district: 'ঢাকা (Dhaka)',
  preferred_language: 'bn',
  role: 'client',
  avatar_url: 'https://picsum.photos/seed/bdclient/150/150',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

const DEFAULT_ADMIN_USER: UserProfile = {
  id: 'usr-admin-1',
  full_name: 'শাহরিয়ার আহমেদ (PartnerHub Admin)',
  email: 'support@partnerhub.bd',
  phone: '01700999888',
  whatsapp: '01700999888',
  division: 'ঢাকা (Dhaka)',
  district: 'ঢাকা (Dhaka)',
  role: 'owner',
  avatar_url: 'https://picsum.photos/seed/bdowner/150/150',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

export function useAgencyStore() {
  const [state, setState] = useState<AppState>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved state:', e);
        }
      }
    }
    return {
      user: DEFAULT_CLIENT_USER,
      services: INITIAL_SERVICES,
      packages: INITIAL_PACKAGES,
      websitePackages: INITIAL_WEBSITE_PACKAGES,
      caseStudies: INITIAL_CASE_STUDIES,
      faqs: INITIAL_FAQS,
      testimonials: INITIAL_TESTIMONIALS,
      team: INITIAL_TEAM,
      leads: INITIAL_LEADS,
      projects: INITIAL_PROJECTS,
      milestones: INITIAL_MILESTONES,
      tasks: INITIAL_TASKS,
      invoices: INITIAL_INVOICES,
      payments: [
        {
          id: 'pay-bd-001',
          invoice_id: 'inv-bd-101',
          project_id: 'proj-bd-1',
          client_id: 'usr-client-1',
          amount_bdt: 6250,
          provider: 'bkash',
          payment_method: 'bKash Merchant Payment',
          transaction_id: 'TRX9827361BD',
          sender_name: 'তানভীর হোসেন',
          sender_phone: '01711000111',
          status: 'verified',
          verified_by: 'usr-admin-1',
          verified_at: '2026-08-01T12:00:00Z',
          paid_at: '2026-08-01T12:00:00Z',
          created_at: '2026-08-01T12:00:00Z'
        }
      ],
      updateRequests: [
        {
          id: 'req-1',
          customer_id: 'usr-client-1',
          project_id: 'proj-bd-1',
          request_type: 'product_update',
          title: 'নতুন ১০টি থ্রি-পিস কাপড়ের ছবি ও দাম যোগ করা',
          description: 'আমরা নতুন ঈদ কালেকশনের ছবি ড্রপবক্সে আপলোড করেছি। ওয়েবসাইটের নতুন কালেকশন সেকশনে প্রোডাক্টগুলো অ্যাড করে দিন।',
          status: 'in_progress',
          assigned_to: 'আমিনা রহমান',
          created_at: '2026-08-06T14:00:00Z'
        }
      ],
      paymentSettings: DEFAULT_PAYMENT_GATEWAY_SETTINGS,
      messages: INITIAL_MESSAGES,
      files: [
        {
          id: 'file-bd-1',
          project_id: 'proj-bd-1',
          uploaded_by: 'tm-2',
          uploaded_by_name: 'আমিনা রহমান',
          file_name: 'Greenfield_Ecommerce_Layout_Preview.pdf',
          file_url: '#',
          file_type: 'application/pdf',
          file_size: '1.8 MB',
          created_at: '2026-08-03T11:00:00Z'
        }
      ],
      notifications: [
        {
          id: 'notif-bd-1',
          user_id: 'usr-client-1',
          title_bn: 'পেমেন্ট অনুমোদিত হয়েছে',
          title_en: 'Payment Verified',
          message_bn: 'আপনার বিকাশ ৬,২৫০ টাকা জমা রসিদ যাচাইকরণ সম্পন্ন হয়েছে।',
          message_en: 'Your bKash deposit of BDT 6,250 has been verified.',
          type: 'success',
          created_at: '2026-08-01T12:00:00Z'
        }
      ],
      activityLogs: [
        {
          id: 'act-bd-1',
          actor_id: 'usr-admin-1',
          actor_name: 'শাহরিয়ার আহমেদ',
          action: 'Created Project',
          entity_type: 'project',
          entity_id: 'proj-bd-1',
          metadata: { name: 'গ্রিনফিল্ড ফ্যাশন হাউস ই-কমার্স শপ' },
          created_at: '2026-08-01T11:00:00Z'
        }
      ]
    };
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  const switchUserRole = (role: UserRole) => {
    if (role === 'client') {
      setState(prev => ({ ...prev, user: DEFAULT_CLIENT_USER }));
    } else {
      setState(prev => ({ ...prev, user: { ...DEFAULT_ADMIN_USER, role } }));
    }
  };

  const addLead = (leadData: Omit<Lead, 'id' | 'status' | 'created_at'>) => {
    const newLead: Lead = {
      ...leadData,
      id: `lead-${Date.now()}`,
      status: 'new',
      created_at: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      leads: [newLead, ...prev.leads],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          user_id: 'usr-admin-1',
          title_bn: 'নতুন কাস্টমার কোটেশন রিকোয়েস্ট',
          title_en: 'New Inquiry Received',
          message_bn: `${newLead.name} (${newLead.business_name || 'নতুন ব্যবসা'}) কোটেশন পাঠিয়েছেন।`,
          message_en: `Inquiry from ${newLead.name} (${newLead.business_name || 'Direct'}).`,
          type: 'info',
          created_at: new Date().toISOString()
        },
        ...prev.notifications
      ]
    }));
    return newLead;
  };

  const submitManualPayment = (paymentData: {
    projectId?: string;
    invoiceId?: string;
    amountBDT: number;
    provider: Payment['provider'];
    paymentMethod: string;
    transactionId: string;
    senderName: string;
    senderPhone: string;
    screenshotUrl?: string;
    notes?: string;
  }) => {
    const newPayment: Payment = {
      id: `pay-${Date.now()}`,
      project_id: paymentData.projectId,
      invoice_id: paymentData.invoiceId,
      client_id: state.user.id,
      amount_bdt: paymentData.amountBDT,
      provider: paymentData.provider,
      payment_method: paymentData.paymentMethod,
      transaction_id: paymentData.transactionId,
      sender_name: paymentData.senderName,
      sender_phone: paymentData.senderPhone,
      screenshot_url: paymentData.screenshotUrl,
      notes: paymentData.notes,
      status: 'pending',
      created_at: new Date().toISOString()
    };

    setState(prev => ({
      ...prev,
      payments: [newPayment, ...prev.payments],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          user_id: 'usr-admin-1',
          title_bn: 'নতুন পেমেন্ট যাচাইকরণ প্রয়োজন',
          title_en: 'New Payment Pending Verification',
          message_bn: `${paymentData.senderName} (${paymentData.provider.toUpperCase()}) ৳${paymentData.amountBDT} টাকা পেমেন্ট জমা দিয়েছেন। ট্রানজেকশন ID: ${paymentData.transactionId}`,
          message_en: `Manual payment of BDT ${paymentData.amountBDT} submitted via ${paymentData.provider}. Trx: ${paymentData.transactionId}`,
          type: 'warning',
          created_at: new Date().toISOString()
        },
        ...prev.notifications
      ]
    }));
    return newPayment;
  };

  const verifyManualPayment = (paymentId: string, approve: boolean, adminNotes?: string) => {
    const pay = state.payments.find(p => p.id === paymentId);
    if (!pay) return;

    const updatedStatus = approve ? 'verified' : 'failed';

    setState(prev => ({
      ...prev,
      payments: prev.payments.map(p => p.id === paymentId ? {
        ...p,
        status: updatedStatus,
        verified_by: state.user.id,
        verified_at: new Date().toISOString(),
        notes: adminNotes || p.notes,
        paid_at: approve ? new Date().toISOString() : undefined
      } : p),
      invoices: pay.invoice_id && approve
        ? prev.invoices.map(i => i.id === pay.invoice_id ? { ...i, status: 'paid' } : i)
        : prev.invoices,
      notifications: [
        {
          id: `notif-${Date.now()}`,
          user_id: pay.client_id,
          title_bn: approve ? 'পেমেন্ট সফলভাবে অনুমোদিত' : 'পেমেন্ট জমা প্রত্যাখ্যাত হয়েছে',
          title_en: approve ? 'Payment Verified Successfully' : 'Payment Submission Rejected',
          message_bn: approve 
            ? `আপনার ৳${pay.amount_bdt} টাকা (${pay.provider.toUpperCase()}) পেমেন্ট গৃহীত হয়েছে।`
            : `আপনার পেমেন্ট রিকোয়েস্ট যাচাই করা যায়নি। ট্রানজেকশন ID পুনারায় পরীক্ষা করুন।`,
          message_en: approve 
            ? `Your payment of BDT ${pay.amount_bdt} via ${pay.provider} has been approved.`
            : `Payment verification failed. Please check transaction ID.`,
          type: approve ? 'success' : 'alert',
          created_at: new Date().toISOString()
        },
        ...prev.notifications
      ]
    }));
  };

  const addWebsiteUpdateRequest = (requestData: Omit<WebsiteUpdateRequest, 'id' | 'customer_id' | 'status' | 'created_at'>) => {
    const newReq: WebsiteUpdateRequest = {
      ...requestData,
      id: `req-${Date.now()}`,
      customer_id: state.user.id,
      status: 'submitted',
      created_at: new Date().toISOString()
    };

    setState(prev => ({
      ...prev,
      updateRequests: [newReq, ...prev.updateRequests],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          user_id: 'usr-admin-1',
          title_bn: 'ওয়েবসাইট আপডেট আবেদন এসেছে',
          title_en: 'New Website Update Request',
          message_bn: `${requestData.title} — গ্রাহক প্রজেক্ট আপডেটের জন্য আবেদন করেছেন।`,
          message_en: `Update request submitted: ${requestData.title}`,
          type: 'info',
          created_at: new Date().toISOString()
        },
        ...prev.notifications
      ]
    }));
    return newReq;
  };

  const updateWebsiteRequestStatus = (requestId: string, status: WebsiteUpdateRequest['status'], adminNote?: string) => {
    setState(prev => ({
      ...prev,
      updateRequests: prev.updateRequests.map(r => r.id === requestId ? {
        ...r,
        status,
        admin_note: adminNote || r.admin_note,
        updated_at: new Date().toISOString()
      } : r)
    }));
  };

  const updatePaymentSettings = (settings: Partial<PaymentGatewaySettings>) => {
    setState(prev => ({
      ...prev,
      paymentSettings: { ...prev.paymentSettings, ...settings }
    }));
  };

  const convertLeadToProject = (leadId: string) => {
    const lead = state.leads.find(l => l.id === leadId);
    if (!lead) return;

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      client_id: state.user.id,
      client_name: lead.name,
      client_email: lead.email,
      service_id: lead.package_id || 'pkg-bd-1',
      service_name: lead.business_name || 'ওয়েবসাইট প্রজেক্ট',
      name: `${lead.business_name || lead.name} ওয়েবসাইট`,
      description: lead.description,
      status: 'Planning',
      progress: 10,
      start_date: new Date().toISOString().split('T')[0],
      estimated_launch_date: new Date(Date.now() + 10*24*3600*1000).toISOString().split('T')[0],
      assigned_manager: 'আমিনা রহমান',
      created_at: new Date().toISOString()
    };

    const depositInvoice: Invoice = {
      id: `inv-${Date.now()}`,
      project_id: newProject.id,
      project_name: newProject.name,
      client_id: newProject.client_id,
      client_name: newProject.client_name,
      client_email: newProject.client_email,
      invoice_number: `PHBD-2026-${Math.floor(100 + Math.random() * 900)}`,
      amount: 4000,
      currency: 'BDT',
      due_date: new Date(Date.now() + 3*24*3600*1000).toISOString().split('T')[0],
      status: 'unpaid',
      created_at: new Date().toISOString()
    };

    setState(prev => ({
      ...prev,
      leads: prev.leads.map(l => l.id === leadId ? { ...l, status: 'converted' } : l),
      projects: [newProject, ...prev.projects],
      invoices: [depositInvoice, ...prev.invoices]
    }));
  };

  const addMessage = (projectId: string, messageText: string, attachmentUrl?: string) => {
    const newMessage: ProjectMessage = {
      id: `msg-${Date.now()}`,
      project_id: projectId,
      sender_id: state.user.id,
      sender_name: state.user.full_name,
      sender_role: state.user.role,
      message: messageText,
      attachment_url: attachmentUrl,
      created_at: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage]
    }));
  };

  const updateProjectProgress = (projectId: string, status: Project['status'], progress: number) => {
    setState(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === projectId ? { ...p, status, progress, updated_at: new Date().toISOString() } : p)
    }));
  };

  const createInvoice = (invoiceData: Omit<Invoice, 'id' | 'created_at'>) => {
    const newInv: Invoice = {
      ...invoiceData,
      id: `inv-${Date.now()}`,
      created_at: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      invoices: [newInv, ...prev.invoices]
    }));
  };

  const addProjectFile = (projectId: string, fileName: string, fileUrl: string, fileSize: string, fileType: string) => {
    const newFile: ProjectFile = {
      id: `file-${Date.now()}`,
      project_id: projectId,
      uploaded_by: state.user.id,
      uploaded_by_name: state.user.full_name,
      file_name: fileName,
      file_url: fileUrl,
      file_size: fileSize,
      file_type: fileType,
      created_at: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      files: [newFile, ...prev.files]
    }));
  };

  const toggleMilestoneStatus = (milestoneId: string) => {
    setState(prev => ({
      ...prev,
      milestones: prev.milestones.map(m => {
        if (m.id === milestoneId) {
          const nextStatus = m.status === 'completed' ? 'in_progress' : 'completed';
          return {
            ...m,
            status: nextStatus,
            completed_at: nextStatus === 'completed' ? new Date().toISOString() : undefined
          };
        }
        return m;
      })
    }));
  };

  const addActivityLog = (action: string, entityType: string, entityId: string, metadata?: Record<string, unknown>) => {
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      actor_id: state.user.id,
      actor_name: state.user.full_name,
      action,
      entity_type: entityType,
      entity_id: entityId,
      metadata,
      created_at: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      activityLogs: [newLog, ...prev.activityLogs]
    }));
    return newLog;
  };

  const createProject = (projectData: Omit<Project, 'id' | 'created_at'>) => {
    const newProj: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
      created_at: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      projects: [newProj, ...prev.projects]
    }));
    addActivityLog('Created Project', 'project', newProj.id, { name: newProj.name });
    return newProj;
  };

  const addMilestone = (milestoneData: Omit<Milestone, 'id'>) => {
    const newM: Milestone = {
      ...milestoneData,
      id: `m-${Date.now()}`
    };
    setState(prev => ({
      ...prev,
      milestones: [...prev.milestones, newM]
    }));
    return newM;
  };

  const addTask = (taskData: Omit<Task, 'id' | 'created_at'>) => {
    const newT: Task = {
      ...taskData,
      id: `t-${Date.now()}`,
      created_at: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      tasks: [...prev.tasks, newT]
    }));
    return newT;
  };

  const updateTaskStatus = (taskId: string, status: Task['status']) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === taskId ? { ...t, status } : t)
    }));
  };

  const updateLeadStatus = (leadId: string, status: Lead['status']) => {
    setState(prev => ({
      ...prev,
      leads: prev.leads.map(l => l.id === leadId ? { ...l, status } : l)
    }));
  };

  const markNotificationRead = (id: string) => {
    setState(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => n.id === id ? { ...n, read_at: new Date().toISOString() } : n)
    }));
  };

  const payInvoice = (invoiceId: string, _method: string = 'manual') => {
    setState(prev => ({
      ...prev,
      invoices: prev.invoices.map(i => i.id === invoiceId ? { ...i, status: 'paid' } : i)
    }));
  };

  return {
    state,
    switchUserRole,
    addLead,
    submitManualPayment,
    verifyManualPayment,
    addWebsiteUpdateRequest,
    updateWebsiteRequestStatus,
    updatePaymentSettings,
    convertLeadToProject,
    addMessage,
    updateProjectProgress,
    createInvoice,
    payInvoice,
    addProjectFile,
    toggleMilestoneStatus,
    addActivityLog,
    createProject,
    addMilestone,
    addTask,
    updateTaskStatus,
    updateLeadStatus,
    markNotificationRead
  };
}
