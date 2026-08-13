import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { 
  Project, 
  Milestone, 
  Task, 
  Invoice, 
  Payment, 
  ProjectMessage, 
  ProjectFile, 
  Lead, 
  ActivityLog, 
  AppNotification, 
  UserProfile 
} from '@/types';

// Activity Logger helper
export async function logActivity(
  actorId: string,
  actorName: string,
  action: string,
  entityType: string,
  entityId: string,
  metadata?: Record<string, unknown>
): Promise<ActivityLog> {
  const newLog: ActivityLog = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    actor_id: actorId,
    actor_name: actorName,
    action,
    entity_type: entityType,
    entity_id: entityId,
    metadata,
    created_at: new Date().toISOString()
  };

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('activity_logs').insert([{
        actor_id: actorId,
        actor_name: actorName,
        action,
        entity_type: entityType,
        entity_id: entityId,
        metadata
      }]);
    } catch (e) {
      console.warn('Supabase activity log insert fallback:', e);
    }
  }

  return newLog;
}

// Fetch Projects respecting Supabase RLS
export async function fetchProjectsFromSupabase(): Promise<Project[] | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetch projects error:', error.message);
      return null;
    }
    return data as Project[];
  } catch (e) {
    console.error('Failed fetching projects from Supabase:', e);
    return null;
  }
}

// Fetch Milestones respecting Supabase RLS
export async function fetchMilestonesFromSupabase(projectId?: string): Promise<Milestone[] | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    let query = supabase.from('milestones').select('*').order('sort_order', { ascending: true });
    if (projectId) query = query.eq('project_id', projectId);
    const { data, error } = await query;
    if (error) return null;
    return data as Milestone[];
  } catch (e) {
    return null;
  }
}

// Fetch Tasks respecting Supabase RLS
export async function fetchTasksFromSupabase(projectId?: string): Promise<Task[] | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    let query = supabase.from('tasks').select('*').order('created_at', { ascending: false });
    if (projectId) query = query.eq('project_id', projectId);
    const { data, error } = await query;
    if (error) return null;
    return data as Task[];
  } catch (e) {
    return null;
  }
}

// Fetch Invoices respecting Supabase RLS
export async function fetchInvoicesFromSupabase(): Promise<Invoice[] | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('invoices')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) return null;
    return data as Invoice[];
  } catch (e) {
    return null;
  }
}

// Fetch Payments respecting Supabase RLS
export async function fetchPaymentsFromSupabase(): Promise<Payment[] | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('payments')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) return null;
    return data as Payment[];
  } catch (e) {
    return null;
  }
}

// Fetch Messages respecting Supabase RLS
export async function fetchMessagesFromSupabase(projectId?: string): Promise<ProjectMessage[] | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    let query = supabase.from('project_messages').select('*').order('created_at', { ascending: true });
    if (projectId) query = query.eq('project_id', projectId);
    const { data, error } = await query;
    if (error) return null;
    return data as ProjectMessage[];
  } catch (e) {
    return null;
  }
}

// Fetch Files respecting Supabase RLS
export async function fetchFilesFromSupabase(projectId?: string): Promise<ProjectFile[] | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    let query = supabase.from('project_files').select('*').order('created_at', { ascending: false });
    if (projectId) query = query.eq('project_id', projectId);
    const { data, error } = await query;
    if (error) return null;
    return data as ProjectFile[];
  } catch (e) {
    return null;
  }
}

// Fetch Activity Logs respecting Supabase RLS
export async function fetchActivityLogsFromSupabase(): Promise<ActivityLog[] | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('activity_logs')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) return null;
    return data as ActivityLog[];
  } catch (e) {
    return null;
  }
}

// Fetch Leads (Staff only RLS)
export async function fetchLeadsFromSupabase(): Promise<Lead[] | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) return null;
    return data as Lead[];
  } catch (e) {
    return null;
  }
}
