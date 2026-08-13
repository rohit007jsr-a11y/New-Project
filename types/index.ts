export type UserRole = 
  | 'client' 
  | 'admin' 
  | 'owner' 
  | 'project_manager' 
  | 'designer' 
  | 'developer' 
  | 'support_agent';

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  phone?: string;
  whatsapp?: string;
  business_name?: string;
  business_type?: string;
  division?: string;
  district?: string;
  preferred_language?: 'bn' | 'en';
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export type BusinessType = 
  | 'online_shop'
  | 'restaurant'
  | 'coaching'
  | 'doctor'
  | 'freelancer'
  | 'travel'
  | 'realestate'
  | 'local_service'
  | 'ngo'
  | 'other';

export interface WebsitePackage {
  id: string;
  name_bn: string;
  name_en: string;
  slug: string;
  category: string;
  description_bn: string;
  description_en: string;
  ideal_customer_bn: string;
  ideal_customer_en: string;
  pages_count: number;
  is_responsive: boolean;
  has_admin_panel: boolean;
  has_contact_form: boolean;
  has_whatsapp_button: boolean;
  has_facebook_page_link: boolean;
  has_google_maps: boolean;
  has_seo_basics: boolean;
  hosting_option_bn: string;
  hosting_option_en: string;
  domain_option_bn: string;
  domain_option_en: string;
  delivery_estimate_bn: string;
  delivery_estimate_en: string;
  one_time_price_bdt: number;
  monthly_price_bdt: number;
  features_bn: string[];
  features_en: string[];
  includes_online_shop: boolean;
  includes_payment_gateway: boolean;
  is_published: boolean;
}

export interface PackageAddon {
  id: string;
  name_bn: string;
  name_en: string;
  description_bn: string;
  description_en: string;
  price_bdt: number;
  billing_type: 'one_time' | 'monthly';
  is_active: boolean;
}

export type CategoryFilter = 
  | 'all'
  | 'commerce' 
  | 'business' 
  | 'education' 
  | 'health' 
  | 'portfolio' 
  | 'realestate' 
  | 'travel' 
  | 'community' 
  | 'app';

export interface ServiceCategory {
  id: string;
  name: string;
  name_bn?: string;
  slug: string;
  category: CategoryFilter;
  short_description: string;
  short_description_bn?: string;
  full_description: string;
  full_description_bn?: string;
  target_customer: string;
  target_customer_bn?: string;
  features: string[];
  features_bn?: string[];
  add_ons: string[];
  delivery_range: string;
  starting_price: number;
  icon_name: string;
  is_active: boolean;
  created_at?: string;
}

export interface PricingPackage {
  id: string;
  service_id: string;
  name: 'Starter' | 'Professional' | 'Custom' | string;
  description: string;
  price: number;
  currency: string;
  billing_type: 'one_time' | 'monthly' | 'milestone';
  features: string[];
  is_active: boolean;
}

export type LeadStatus = 'new' | 'contacted' | 'quoted' | 'converted' | 'archived';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  company?: string;
  country?: string;
  business_name?: string;
  business_type?: string;
  division?: string;
  district?: string;
  package_id?: string;
  service_id?: string;
  service_name?: string;
  budget_range?: string;
  budget_range_bdt?: string;
  description: string;
  attachment_url?: string;
  status: LeadStatus;
  created_at: string;
  updated_at?: string;
}

export type ProjectStatus = 
  | 'Inquiry' 
  | 'Quotation' 
  | 'Awaiting payment' 
  | 'Planning' 
  | 'UI/UX design' 
  | 'Development' 
  | 'Client review' 
  | 'Revisions' 
  | 'Testing' 
  | 'Launching' 
  | 'Completed' 
  | 'Maintenance';

export interface Project {
  id: string;
  client_id: string;
  client_name?: string;
  client_email?: string;
  service_id?: string;
  service_name?: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  start_date: string;
  estimated_launch_date: string;
  assigned_manager: string;
  created_at: string;
  updated_at?: string;
}

export interface Milestone {
  id: string;
  project_id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  due_date: string;
  sort_order: number;
  completed_at?: string;
}

export interface Task {
  id: string;
  project_id: string;
  milestone_id?: string;
  title: string;
  description?: string;
  assigned_to?: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  due_date?: string;
  created_at: string;
}

export type InvoiceStatus = 'unpaid' | 'paid' | 'overdue' | 'cancelled';

export interface Invoice {
  id: string;
  project_id: string;
  project_name?: string;
  client_id: string;
  client_name?: string;
  client_email?: string;
  invoice_number: string;
  amount: number;
  amount_bdt?: number;
  currency: string;
  due_date: string;
  status: InvoiceStatus;
  created_at: string;
}

export type PaymentProvider = 'bkash' | 'nagad' | 'rocket' | 'sslcommerz' | 'bank' | 'cod' | 'stripe' | 'manual';
export type PaymentStatus = 'pending' | 'verified' | 'failed' | 'cancelled' | 'refunded';

export interface Payment {
  id: string;
  invoice_id?: string;
  project_id?: string;
  client_id: string;
  amount_bdt: number;
  provider: PaymentProvider;
  payment_method: string;
  transaction_id?: string;
  sender_name?: string;
  sender_phone?: string;
  screenshot_url?: string;
  status: PaymentStatus;
  verified_by?: string;
  verified_at?: string;
  notes?: string;
  paid_at?: string;
  created_at: string;
}

export type UpdateRequestType = 
  | 'homepage_text'
  | 'product_update'
  | 'price_update'
  | 'contact_info'
  | 'new_photo'
  | 'new_banner'
  | 'blog_post'
  | 'new_page'
  | 'domain_change'
  | 'hosting_support'
  | 'payment_gateway'
  | 'bug_report';

export type UpdateRequestStatus = 
  | 'submitted'
  | 'under_review'
  | 'in_progress'
  | 'waiting_for_customer'
  | 'completed'
  | 'rejected';

export interface WebsiteUpdateRequest {
  id: string;
  customer_id: string;
  project_id: string;
  request_type: UpdateRequestType;
  title: string;
  description: string;
  attachment_url?: string;
  status: UpdateRequestStatus;
  assigned_to?: string;
  admin_note?: string;
  created_at: string;
  updated_at?: string;
}

export interface SupportTicket {
  id: string;
  customer_id: string;
  project_id?: string;
  subject: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  assigned_to?: string;
  created_at: string;
  updated_at?: string;
}

export interface ProjectMessage {
  id: string;
  project_id: string;
  sender_id: string;
  sender_name: string;
  sender_role: UserRole;
  recipient_id?: string;
  message: string;
  attachment_url?: string;
  read_at?: string;
  created_at: string;
}

export interface ProjectFile {
  id: string;
  project_id: string;
  uploaded_by: string;
  uploaded_by_name: string;
  file_name: string;
  file_url: string;
  file_type: string;
  file_size: string;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  content: string;
  avatar_url: string;
  rating: number;
  is_published: boolean;
  created_at: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  title_bn?: string;
  slug: string;
  category: CategoryFilter;
  summary: string;
  summary_bn?: string;
  challenge: string;
  solution: string;
  features: string[];
  technology: string[];
  image_url: string;
  is_demo: boolean;
  is_published: boolean;
  created_at: string;
}

export interface FAQ {
  id: string;
  question: string;
  question_bn?: string;
  question_en?: string;
  answer: string;
  answer_bn?: string;
  answer_en?: string;
  category: string;
  is_published: boolean;
  sort_order: number;
}

export interface ActivityLog {
  id: string;
  actor_id: string;
  actor_name: string;
  action: string;
  entity_type: string;
  entity_id: string;
  metadata?: Record<string, unknown>;
  created_at: string;
}

export interface AppNotification {
  id: string;
  user_id: string;
  title_bn: string;
  title_en: string;
  message_bn: string;
  message_en: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  read_at?: string;
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  skills: string[];
  availability: 'Full-time' | 'Part-time' | 'Contract';
  active_status: boolean;
}

export interface PaymentGatewaySettings {
  bkash_enabled: boolean;
  bkash_merchant_number: string;
  nagad_enabled: boolean;
  nagad_merchant_number: string;
  rocket_enabled: boolean;
  rocket_merchant_number: string;
  sslcommerz_enabled: boolean;
  sslcommerz_store_id: string;
  sslcommerz_mode: 'test' | 'live';
  bank_transfer_enabled: boolean;
  bank_account_details: string;
  cod_enabled: boolean;
  show_demo_content: boolean;
}

export interface AIBriefResponse {
  summary: string;
  recommended_category: string;
  suggested_sitemap: string[];
  suggested_features: string[];
  tech_stack: string[];
  estimated_timeline: string;
  estimated_cost_range: string;
  discovery_questions: string[];
  quotation_summary: string;
  notice: string;
}
