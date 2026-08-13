import { 
  ServiceCategory, 
  PricingPackage, 
  CaseStudy, 
  FAQ, 
  Testimonial, 
  Project, 
  Lead, 
  Invoice, 
  Milestone, 
  Task, 
  ProjectMessage, 
  TeamMember,
  WebsitePackage,
  PackageAddon,
  PaymentGatewaySettings
} from '@/types';

export const BANGLADESH_DIVISIONS = [
  'ঢাকা (Dhaka)',
  'চট্টগ্রাম (Chattogram)',
  'সিলেট (Sylhet)',
  'রাজশাহী (Rajshahi)',
  'খুলনা (Khulna)',
  'বরিশাল (Barishal)',
  'রংপুর (Rangpur)',
  'ময়মনসিংহ (Mymensingh)'
];

export const ADDITIONAL_AGENCY_SERVICES = [
  {
    icon: 'CreditCard',
    name: 'bKash Merchant API Setup',
    name_bn: 'বিকাশ মার্চেন্ট API ইন্টিগ্রেশন',
    description: 'Automated bKash checkout API integration for your website.',
    description_bn: 'ওয়েবসাইটে সরাসরি অটোমেটেড বিকাশ পেমেন্ট API ইন্টিগ্রেশন।'
  },
  {
    icon: 'Server',
    name: 'SSD Cloud Hosting & Domain',
    name_bn: 'এসএসডি ক্লাউড হোস্টিং ও ডোমেইন',
    description: 'High-speed NVMe hosting server with free SSL security.',
    description_bn: 'উচ্চগতির এনভিএমই হোস্টিং সার্ভার ও ফ্রি এসএসএল সিকিউরিটি।'
  },
  {
    icon: 'Palette',
    name: 'Logo & Banner Design',
    name_bn: 'লোগো ও ব্যানার ডিজাইন',
    description: 'Custom brand logo and promotional website banner graphics.',
    description_bn: 'পেশাদার ব্র্যান্ড লোগো ও ওয়েবসাইটের প্রমোশনাল ব্যানার ডিজাইন।'
  },
  {
    icon: 'Search',
    name: 'Google Technical SEO',
    name_bn: 'গুগল টেকনিক্যাল এসইও',
    description: 'Google Search Console index and local SEO optimization.',
    description_bn: 'গুগল সার্চ কনসোল ইনডেক্স ও লোকাল এসইও অপটিমাইজেশন।'
  }
];

export const BANGLADESH_DISTRICTS = [
  'ঢাকা (Dhaka)', 'গাজীপুর (Gazipur)', 'নারায়ণগঞ্জ (Narayanganj)', 'সাভার (Savar)',
  'চট্টগ্রাম (Chattogram)', 'কুমিল্লা (Cumilla)', 'কক্সবাজার (Cox\'s Bazar)',
  'সিলেট (Sylhet)', 'মৌলভীবাজার (Moulvibazar)',
  'রাজশাহী (Rajshahi)', 'বগুড়া (Bogura)', 'পাবনা (Pabna)',
  'খুলনা (Khulna)', 'যশোর (Jessore)', 'কুষ্টিয়া (Kushtia)',
  'বরিশাল (Barishal)', 'পটুয়াখালী (Patuakhali)',
  'রংপুর (Rangpur)', 'দিনাজপুর (Dinajpur)',
  'ময়মনসিংহ (Mymensingh)', 'জামালপুর (Jamalpur)'
];

export const INITIAL_WEBSITE_PACKAGES: WebsitePackage[] = [
  {
    id: 'pkg-bd-1',
    name_bn: 'স্টার্টার বিজনেস ওয়েবসাইট',
    name_en: 'Starter Business Website',
    slug: 'starter-business-website',
    category: 'business',
    description_bn: 'ছোট ব্যবসা ও নতুন উদ্যোক্তাদের জন্য সহজ ও সাশ্রয়ী ৫ পেজের ওয়েবসাইট।',
    description_en: 'Simple and affordable 5-page website for small businesses and new entrepreneurs.',
    ideal_customer_bn: 'ছোট দোকান, স্থানীয় সার্ভিস, হোম বিজনেস, ব্যক্তিগত সেবা প্রদানকারী',
    ideal_customer_en: 'Small shops, local service providers, home businesses, personal services',
    pages_count: 5,
    is_responsive: true,
    has_admin_panel: false,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর ফ্রি ফাস্ট হাই-স্পিড হোস্টিং',
    hosting_option_en: '1 Year Free Fast High-Speed Hosting',
    domain_option_bn: '.com / .xyz ডোমেইন ১ বছর অন্তর্ভুক্ত',
    domain_option_en: '.com / .xyz Domain Included for 1 Year',
    delivery_estimate_bn: '৩ - ৫ দিন',
    delivery_estimate_en: '3 - 5 Days',
    one_time_price_bdt: 4500,
    monthly_price_bdt: 500,
    features_bn: [
      '৫টি কাস্টম পেজ (হোম, আমাদের সম্পর্কে, সেবা, গ্যালারি, যোগাযোগ)',
      'মোবাইল, ট্যাবলেট ও কম্পিউটার রেসপনসিভ ডিজাইন',
      'WhatsApp ও সরাসরি কল বাটন ইন্টিগ্রেশন',
      'ফেসবুক পেজ ও সোশ্যাল মিডিয়া লিঙ্ক সংযোগ',
      'গুগল ম্যাপে লোকেশন মার্কিং ও কন্টাক্ট ফরম',
      '১ বছর ফ্রি হোস্টিং ও ডোমেইন সুবিধা'
    ],
    features_en: [
      '5 Custom Pages (Home, About, Services, Gallery, Contact)',
      'Mobile, Tablet and Desktop Responsive Layout',
      'WhatsApp & Direct Phone Call Button Integration',
      'Facebook Page & Social Media Links Integration',
      'Google Maps Location Pin & Contact Inquiry Form',
      '1 Year Free High-Speed Hosting & Domain'
    ],
    includes_online_shop: false,
    includes_payment_gateway: false,
    is_published: true
  },
  {
    id: 'pkg-bd-2',
    name_bn: 'প্রফেশনাল বিজনেস ওয়েবসাইট',
    name_en: 'Professional Business Website',
    slug: 'professional-business-website',
    category: 'business',
    description_bn: 'মাঝারি প্রতিষ্ঠান ও এজেন্সির জন্য ৮-১২ পেজের এডভান্সড ডাইনামিক ওয়েবসাইট।',
    description_en: 'Advanced dynamic 8-12 page website for growing enterprises and agencies.',
    ideal_customer_bn: 'কর্পোরেট প্রতিষ্ঠান, এজেন্সি, কনসালটেন্সি, গ্রুপ অব কোম্পানিজ',
    ideal_customer_en: 'Corporate companies, agencies, consultancies, enterprise groups',
    pages_count: 10,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর প্রিমিয়াম এসএসডি হোস্টিং',
    hosting_option_en: '1 Year Premium SSD Cloud Hosting',
    domain_option_bn: '.com ডোমেইন ১ বছর অন্তর্ভুক্ত',
    domain_option_en: '.com Domain Included for 1 Year',
    delivery_estimate_bn: '৭ - ১০ দিন',
    delivery_estimate_en: '7 - 10 Days',
    one_time_price_bdt: 8500,
    monthly_price_bdt: 800,
    features_bn: [
      '১০টি পর্যন্ত কাস্টম পেজ ও ব্লগ/সংবাদ সেকশন',
      'অ্যাডমিন প্যানেল (সহজে কনটেন্ট পরিবর্তন করার সুবিধা)',
      'WhatsApp ও ফেসবুক মেসেঞ্জার লাইভ চ্যাট',
      'গুগল সার্চ ইঞ্জিন অপটিমাইজেশন (SEO Basics)',
      'কাস্টম সার্ভিস পোর্টাফোলিও ও ক্লায়েন্ট টেস্টিমোনিয়াল',
      '৩ মাস ফ্রি মেইনটেন্যান্স ও টেকনিক্যাল সাপোর্ট'
    ],
    features_en: [
      'Up to 10 Custom Pages with Blog/News Engine',
      'Easy Admin Panel to Update Content & Photos',
      'WhatsApp & Facebook Messenger Live Chat Widget',
      'Google Search Engine Optimization (SEO Basics)',
      'Custom Service Portfolio & Client Showcase',
      '3 Months Free Maintenance & Technical Support'
    ],
    includes_online_shop: false,
    includes_payment_gateway: false,
    is_published: true
  },
  {
    id: 'pkg-bd-3',
    name_bn: 'অনলাইন শপ / ই-কমার্স ওয়েবসাইট',
    name_en: 'Online Shop Website',
    slug: 'online-shop-website',
    category: 'commerce',
    description_bn: 'বিকাশ, নগদ ও ক্যাশ অন ডেলিভারি পেমেন্টসহ সম্পূর্ণ ই-কমার্স ই-শপ।',
    description_en: 'Full-featured online shop with bKash, Nagad, SSLCOMMERZ, and COD checkout.',
    ideal_customer_bn: 'ফেসবুক পেজ সেলার, ক্লোদিং ব্র্যান্ড, গ্যাজেট শপ, গ্রোসারী, কসমেটিক্স শপ',
    ideal_customer_en: 'Facebook page sellers, clothing brands, electronics stores, organic groceries',
    pages_count: 12,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর হাই-পারফরম্যান্স ই-কমার্স হোস্টিং',
    hosting_option_en: '1 Year High-Performance E-commerce Hosting',
    domain_option_bn: '.com ডোমেইন ১ বছর অন্তর্ভুক্ত',
    domain_option_en: '.com Domain Included for 1 Year',
    delivery_estimate_bn: '৭ - ১২ দিন',
    delivery_estimate_en: '7 - 12 Days',
    one_time_price_bdt: 12500,
    monthly_price_bdt: 1200,
    features_bn: [
      'অনলিমিটেড প্রোডাক্ট আপলোড ও ক্যাটাগরি ম্যানেজমেন্ট',
      'বিকাশ, নগদ, রকেট, কার্ড ও ক্যাশ অন ডেলিভারি (COD) পেমেন্ট',
      'কাস্টমার কার্ট, শপিং ব্যাগ ও অটোমেটেড ইনভয়েস সিস্টেম',
      'অর্ডার ট্র্যাকিং ও কাস্টমার ড্যাশবোর্ড',
      'ডিসকাউন্ট কুপন ও প্রমোশনাল ব্যানার সিস্টেম',
      'অ্যাডমিন প্যানেল থেকে ইনভেন্টরি ও সেলস রিপোর্ট'
    ],
    features_en: [
      'Unlimited Product Listings & Category Taxonomy',
      'bKash, Nagad, Rocket, SSLCOMMERZ & COD Gateway Checkout',
      'Shopping Cart, Dynamic Checkout & Invoice Receipts',
      'Order Status Tracking & Customer Account Dashboard',
      'Discount Coupon Codes & Banner Manager',
      'Admin Panel for Inventory, Stock & Order Management'
    ],
    includes_online_shop: true,
    includes_payment_gateway: true,
    is_published: true
  },
  {
    id: 'pkg-bd-4',
    name_bn: 'রেস্টুরেন্ট ও ক্যাফে ওয়েবসাইট',
    name_en: 'Restaurant & Cafe Website',
    slug: 'restaurant-website',
    category: 'business',
    description_bn: 'ডিজিটাল কিউআর মেনু, টেবিল বুকিং ও অনলাইন ফুড অর্ডার ওয়েবসাইট।',
    description_en: 'Digital QR menu, table reservation, and online food ordering website.',
    ideal_customer_bn: 'রেস্টুরেন্ট, ক্যাফে, ফাস্ট ফুড শপ, বেকারী, ক্লাউড কিচেন',
    ideal_customer_en: 'Restaurants, cafes, fast food joints, bakeries, cloud kitchens',
    pages_count: 6,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর ফাস্ট ক্লাউড হোস্টিং',
    hosting_option_en: '1 Year Fast Cloud Hosting',
    domain_option_bn: '.com ডোমেইন ১ বছর অন্তর্ভুক্ত',
    domain_option_en: '.com Domain Included for 1 Year',
    delivery_estimate_bn: '৫ - ৭ দিন',
    delivery_estimate_en: '5 - 7 Days',
    one_time_price_bdt: 7500,
    monthly_price_bdt: 700,
    features_bn: [
      'ছবিসহ ডিজিটাল মেনু ও ক্যাটাগরি প্যানেল',
      'অনলাইন টেবিল বুকিং ও সিট রিজার্ভেশন ফরম',
      'টেক-অ্যাওয়ে ও হোম ডেলিভারি অর্ডার সিস্টেম (WhatsApp অর্ডার)',
      'কাস্টমার রিভিউ ও ফুড গ্যালারি',
      'গুগল ম্যাপস অ্যাড্রেস পিন ও ওপেনিং আওয়ারস'
    ],
    features_en: [
      'Digital Food Menu with Categories & Photos',
      'Online Table Reservation System',
      'Takeaway & Home Delivery Ordering via WhatsApp',
      'Customer Reviews Showcase & Photo Gallery',
      'Google Maps Location Pin & Opening Hours'
    ],
    includes_online_shop: true,
    includes_payment_gateway: true,
    is_published: true
  },
  {
    id: 'pkg-bd-5',
    name_bn: 'কোচিং সেন্টার ও অনলাইন ক্লাস ওয়েবসাইট',
    name_en: 'Coaching Center Website',
    slug: 'coaching-center-website',
    category: 'education',
    description_bn: 'অনলাইন কোর্স ভর্তি, অনলাইন ফি প্রদান ও রুটিনসহ শিক্ষা প্রতিষ্ঠান ওয়েবসাইট।',
    description_en: 'Student admission, online fee collection, course modules and class schedule site.',
    ideal_customer_bn: 'কোচিং সেন্টার, ট্রেনিং ইনস্টিটিউট, ভর্তি প্রস্তুতি সেন্টার, অনলাইন টিউটর',
    ideal_customer_en: 'Coaching centers, training institutes, admission academies, online tutors',
    pages_count: 8,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর প্রিমিয়াম এডুকেশন হোস্টিং',
    hosting_option_en: '1 Year Premium Education Hosting',
    domain_option_bn: '.com / .edu.bd সাপোর্টসহ ডোমেইন',
    domain_option_en: '.com / .edu.bd Compatible Domain',
    delivery_estimate_bn: '৬ - ৮ দিন',
    delivery_estimate_en: '6 - 8 Days',
    one_time_price_bdt: 8500,
    monthly_price_bdt: 800,
    features_bn: [
      'অনলাইন ব্যাচ ভর্তি ও রেজিস্ট্রেশন ফরম',
      'বিকাশ/নগদের মাধ্যমে অনলাইন কোর্স ফি গ্রহণ',
      'রুটিন, নোটিশ বোর্ড ও রেজাল্ট প্রকাশনা প্যানেল',
      'শিক্ষক প্রোফাইল ও সাফল্য কাহিনী গ্যালারি',
      'অ্যাডমিন প্যানেল থেকে স্টুডেন্ট লিস্ট ডাউনলোড'
    ],
    features_en: [
      'Online Batch Admission & Student Registration',
      'Online Course Fee Payment via bKash/Nagad',
      'Class Routine, Notice Board & Result Publication',
      'Teacher Profiles & Success Student Stories',
      'Admin Panel Student List Export'
    ],
    includes_online_shop: false,
    includes_payment_gateway: true,
    is_published: true
  },
  {
    id: 'pkg-bd-6',
    name_bn: 'ডাক্তার ও ক্লিনিক ওয়েবসাইট',
    name_en: 'Doctor and Clinic Website',
    slug: 'doctor-clinic-website',
    category: 'health',
    description_bn: 'অনলাইন চেম্বার অ্যাপয়েন্টমেন্ট বুকিং, সময়সূচি ও সিরিয়াল ম্যানেজমেন্ট ওয়েবসাইট।',
    description_en: 'Online chamber appointment booking, schedule, and patient serial management website.',
    ideal_customer_bn: 'ডাক্তার, বিশেষজ্ঞ চিকিৎসক, ডেন্টাল ক্লিনিক, ডায়াগনস্টিক সেন্টার, ফিজিওথেরাপি',
    ideal_customer_en: 'Doctors, specialist consultants, dental clinics, diagnostic centers',
    pages_count: 6,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর হাই-সিকিউরিটি হোস্টিং',
    hosting_option_en: '1 Year High-Security Hosting',
    domain_option_bn: '.com ডোমেইন ১ বছর অন্তর্ভুক্ত',
    domain_option_en: '.com Domain Included for 1 Year',
    delivery_estimate_bn: '৪ - ৬ দিন',
    delivery_estimate_en: '4 - 6 Days',
    one_time_price_bdt: 6500,
    monthly_price_bdt: 600,
    features_bn: [
      'অনলাইন রোগী সিরিয়াল বুকিং ফরম',
      'চেম্বার সময়সূচি ও সপ্তাহের দিনভিত্তিক শিডিউল',
      'রোগীর সাথে WhatsApp এ সরাসরি মেসেজিং ও বুকিং নিশ্চিতকরণ',
      'সেবা সমূহের তালিকা ও চিকিৎসা খরচ চার্ট',
      'গুগল ম্যাপে চেম্বার লোকেশন ও হেল্পলাইন নাম্বার'
    ],
    features_en: [
      'Online Patient Serial Appointment Booking',
      'Chamber Schedule & Weekly Availability Tracker',
      'WhatsApp Patient Direct Booking Confirmation',
      'Medical Services List & Consultation Charges',
      'Google Maps Chamber Location & Helpline'
    ],
    includes_online_shop: false,
    includes_payment_gateway: false,
    is_published: true
  },
  {
    id: 'pkg-bd-7',
    name_bn: 'ফ্রিল্যান্সার পোর্টফোলিও ওয়েবসাইট',
    name_en: 'Freelancer Portfolio Website',
    slug: 'freelancer-portfolio-website',
    category: 'portfolio',
    description_bn: 'কাজ পাওয়ার জন্য প্রফেশনাল পার্সোনাল ব্র্যান্ড পোর্টফোলিও ও সিভি ওয়েবসাইট।',
    description_en: 'Professional personal brand portfolio and CV website to land clients.',
    ideal_customer_bn: 'ওয়েব ডেভেলপার, গ্রাফিক ডিজাইনার, ডিজিটাল মার্কেটার, কন্টেন্ট রাইটার, ভিডিও এডিটর',
    ideal_customer_en: 'Web developers, graphic designers, digital marketers, writers, video editors',
    pages_count: 4,
    is_responsive: true,
    has_admin_panel: false,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: false,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর ফাস্ট আল্ট্রা-স্পিড হোস্টিং',
    hosting_option_en: '1 Year Ultra-Fast Hosting',
    domain_option_bn: '.com / .me ডোমেইন অন্তর্ভুক্ত',
    domain_option_en: '.com / .me Domain Included',
    delivery_estimate_bn: '২ - ৪ দিন',
    delivery_estimate_en: '2 - 4 Days',
    one_time_price_bdt: 3500,
    monthly_price_bdt: 400,
    features_bn: [
      'আকর্ষণীয় হিরো সেকশন ও স্কিল শোকেস',
      'প্রজেক্ট গ্যালারি ও লাইভ ডেমো লিঙ্ক',
      'ক্লায়েন্ট রিভিউ ও সাফল্যগাথা',
      'ডাউনলোডযোগ্য PDF সিভি/রেজুমে বাটন',
      'কন্টাক্ট ফরম ও সরাসরি ক্লায়েন্ট ইনকোয়ারি ক্যাচ'
    ],
    features_en: [
      'Eye-Catching Hero Banner & Skill Matrix',
      'Interactive Project Showcase Gallery with Live Demo Links',
      'Client Testimonials & Upwork/Fiverr Badge Showcase',
      'Downloadable PDF Resume / CV Button',
      'Contact Inquiry Form & Direct Messaging'
    ],
    includes_online_shop: false,
    includes_payment_gateway: false,
    is_published: true
  },
  {
    id: 'pkg-bd-8',
    name_bn: 'রিয়েল এস্টেট ও প্রপার্টি ওয়েবসাইট',
    name_en: 'Real Estate Website',
    slug: 'real-estate-website',
    category: 'realestate',
    description_bn: 'ফ্ল্যাট, জমি ও প্রপার্টি কেনাবেচা ও ভাড়ার জন্য ফিল্টারসহ ডাইনামিক পোর্টাল।',
    description_en: 'Property buy/sell/rent listing portal with location and price filters.',
    ideal_customer_bn: 'রিয়েল এস্টেট কোম্পানি, প্রপার্টি এজেন্ট, ফ্ল্যাট ও ল্যান্ড ডেভেলপার, বাড়িওয়ালা',
    ideal_customer_en: 'Real estate companies, property agents, flat developers, landlords',
    pages_count: 10,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর উচ্চ ধারণক্ষমতাসম্পন্ন ক্লাউড হোস্টিং',
    hosting_option_en: '1 Year High Capacity Cloud Hosting',
    domain_option_bn: '.com ডোমেইন অন্তর্ভুক্ত',
    domain_option_en: '.com Domain Included',
    delivery_estimate_bn: '৭ - ১০ দিন',
    delivery_estimate_en: '7 - 10 Days',
    one_time_price_bdt: 10500,
    monthly_price_bdt: 1000,
    features_bn: [
      'লোকেশন, বাজেট ও স্কয়ার ফিট ফিল্টারসহ প্রপার্টি সার্চ',
      'ছবি, ভিডিও ও ফ্লোর প্ল্যান গ্যালারি',
      'এজেন্ট বুকিং ও সাইট ভিজিট ইনকোয়ারি ফরম',
      'অ্যাডমিন প্যানেল থেকে নতুন প্রপার্টি অ্যাড ও এডিট সুবিধা',
      'গুগল ম্যাপস লোকেশন ইনটিগ্রেশন'
    ],
    features_en: [
      'Property Search Filter by Location, Budget & Sqft',
      'HD Photo Gallery, Video Tours & Floor Plans',
      'Schedule Property Site Visit Inquiry Form',
      'Easy Admin Panel to List & Manage Properties',
      'Google Maps Location Integration'
    ],
    includes_online_shop: false,
    includes_payment_gateway: false,
    is_published: true
  },
  {
    id: 'pkg-bd-9',
    name_bn: 'ট্রাভেল এজেন্সি ও ট্যুর প্যাকেজ ওয়েবসাইট',
    name_en: 'Travel Agency Website',
    slug: 'travel-agency-website',
    category: 'travel',
    description_bn: 'ট্যুর প্যাকেজ প্রদর্শন, বুকিং ও ভিসা প্রসেসিং ইনকোয়ারি ওয়েবসাইট।',
    description_en: 'Tour package showcase, booking, and visa consultation inquiry website.',
    ideal_customer_bn: 'ট্রাভেল এজেন্সি, ট্যুর অপারেটর, উমরাহ ট্রাভেলস, এয়ার টিকিট এজেন্ট',
    ideal_customer_en: 'Travel agencies, tour operators, Umrah travels, air ticket agents',
    pages_count: 8,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর প্রিমিয়াম ক্লাউড হোস্টিং',
    hosting_option_en: '1 Year Premium Cloud Hosting',
    domain_option_bn: '.com ডোমেইন ১ বছর অন্তর্ভুক্ত',
    domain_option_en: '.com Domain Included for 1 Year',
    delivery_estimate_bn: '৬ - ৯ দিন',
    delivery_estimate_en: '6 - 9 Days',
    one_time_price_bdt: 9500,
    monthly_price_bdt: 900,
    features_bn: [
      'দেশ ও বিদেশভিত্তিক ট্যুর প্যাকেজ ডিরেক্টরি',
      'প্যাকেজ ডিটেইলস, আইটিনেরারি (ভ্রমণ পরিকল্পনা) ও খরচ',
      'অনলাইন সিট বুকিং ও ভিসা ইনকোয়ারি ফরম',
      'বিকাশ/নগদ এ বুকিং অ্যাডভান্স পেমেন্ট গ্রহণ',
      'হোটেল ও এয়ার টিকেট হেল্পডেস্ক তথ্য'
    ],
    features_en: [
      'Domestic & International Tour Package Listings',
      'Detailed Itinerary, Inclusions & Price Breakdown',
      'Online Booking & Visa Assistance Inquiry Form',
      'Advance Deposit Payment via bKash/Nagad',
      'Hotel & Flight Ticket Helpdesk'
    ],
    includes_online_shop: false,
    includes_payment_gateway: true,
    is_published: true
  },
  {
    id: 'pkg-bd-10',
    name_bn: 'লোকাল সার্ভিস ও রিপেয়ার শপ ওয়েবসাইট',
    name_en: 'Local Service Website',
    slug: 'local-service-website',
    category: 'business',
    description_bn: 'ইলেকট্রিশিয়ান, প্লাম্বিং, এসি সার্ভিস ও লোকাল সার্ভিসের জন্য বুকিং সাইট।',
    description_en: 'Service booking website for local repair shops, AC services, plumbers, etc.',
    ideal_customer_bn: 'এসি সার্ভিস, মেকানিক শপ, প্লাম্বিং সার্ভিস, হোম ক্লিন-আপ, ড্রাইভিং স্কুল',
    ideal_customer_en: 'AC repair shops, mechanics, plumbing services, home cleaning, driving schools',
    pages_count: 5,
    is_responsive: true,
    has_admin_panel: false,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর ফাস্ট হোস্টিং',
    hosting_option_en: '1 Year Fast Hosting',
    domain_option_bn: '.com ডোমেইন অন্তর্ভুক্ত',
    domain_option_en: '.com Domain Included',
    delivery_estimate_bn: '৩ - ৫ দিন',
    delivery_estimate_en: '3 - 5 Days',
    one_time_price_bdt: 4500,
    monthly_price_bdt: 500,
    features_bn: [
      'সেবা সমূহের মূল্য তালিকা ও সার্ভিস ক্যাটাগরি',
      'সরাসরি জরুরী কল বাটন ও WhatsApp চ্যাট',
      'সার্ভিস টেকনিশিয়ান রিকোয়েস্ট ফরম',
      'এলাকা ভিত্তিক সার্ভিস কভারেজ ম্যাপ',
      'কাস্টমার রিভিউ ও গুগল ম্যাপস পিন'
    ],
    features_en: [
      'Services Price List & Category Showcase',
      'Direct Emergency Call Button & WhatsApp Chat',
      'Service Technician Request Booking Form',
      'Area-wise Coverage Map Showcase',
      'Customer Reviews & Google Maps Location Pin'
    ],
    includes_online_shop: false,
    includes_payment_gateway: false,
    is_published: true
  },
  {
    id: 'pkg-bd-11',
    name_bn: 'স্কুল ও শিক্ষা প্রতিষ্ঠান ওয়েবসাইট',
    name_en: 'School and Education Website',
    slug: 'school-education-website',
    category: 'education',
    description_bn: 'স্কুল, কলেজ ও মাদ্রাসার জন্য সরকারি ফরম্যাট অনুযায়ী ডাইনামিক পোর্টাল।',
    description_en: 'Government formatted dynamic website for schools, colleges, and madrasahs.',
    ideal_customer_bn: 'হাই স্কুল, প্রাইমারি স্কুল, কলেজ, ক্যাডেট একাডেমি, মাদ্রাসা',
    ideal_customer_en: 'High schools, primary schools, colleges, academies, madrasahs',
    pages_count: 12,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর গভর্নমেন্ট গ্রেড হাই-স্পিড হোস্টিং',
    hosting_option_en: '1 Year Education Grade Hosting',
    domain_option_bn: '.edu.bd / .com সাপোর্টসহ ডোমেইন',
    domain_option_en: '.edu.bd / .com Compatible Domain',
    delivery_estimate_bn: '৭ - ১২ দিন',
    delivery_estimate_en: '7 - 12 Days',
    one_time_price_bdt: 12000,
    monthly_price_bdt: 1000,
    features_bn: [
      'প্রতিষ্ঠান প্রধানের বাণী, পরিচালনা পর্ষদ ও শিক্ষক পরিচিতি',
      'নোটিশ বোর্ড (PDF ডাউনলোডসহ) ও একাদেমিক ক্যালেন্ডার',
      'ভর্তি নির্দেশিকা, সিলেবাস ও রুটিন প্রকাশনা',
      'ফটো ও ভিডিও গ্যালারি, সুবর্ণ জয়ন্তী ও বার্ষিক ক্রীড়া',
      'সহজ ব্যাকএন্ড অ্যাডমিন প্যানেল'
    ],
    features_en: [
      'Principal Statement, Managing Committee & Faculty List',
      'Notice Board with PDF Downloads & Academic Calendar',
      'Admission Circulars, Syllabus & Routine Publication',
      'Photo & Video Gallery for Events & Annual Sports',
      'Simple Backend Admin Panel'
    ],
    includes_online_shop: false,
    includes_payment_gateway: false,
    is_published: true
  },
  {
    id: 'pkg-bd-12',
    name_bn: 'এনজিও ও সামাজিক সংগঠন ওয়েবসাইট',
    name_en: 'NGO and Community Website',
    slug: 'ngo-community-website',
    category: 'community',
    description_bn: 'অনলাইন অনুদান (Donation) সংগ্রহ ও প্রজেক্ট প্রদর্শনের জন্য এনজিও ওয়েবসাইট।',
    description_en: 'NGO website for showcasing charity projects and collecting online donations.',
    ideal_customer_bn: 'এনজিও, চ্যারিটি ফাউন্ডেশন, ব্লাড ব্যাংক, সমাজসেবা ক্লাব, ট্রাস্ট',
    ideal_customer_en: 'NGOs, charitable foundations, blood banks, community clubs, trusts',
    pages_count: 8,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর প্রিমিয়াম ক্লাউড হোস্টিং',
    hosting_option_en: '1 Year Premium Cloud Hosting',
    domain_option_bn: '.org / .org.bd / .com ডোমেইন',
    domain_option_en: '.org / .org.bd / .com Domain',
    delivery_estimate_bn: '৫ - ৮ দিন',
    delivery_estimate_en: '5 - 8 Days',
    one_time_price_bdt: 7500,
    monthly_price_bdt: 700,
    features_bn: [
      'চলমান প্রজেক্ট ও রিলিপ কার্যক্রমের চিত্র প্রদর্শনী',
      'বিকাশ, নগদ ও ব্যাংক অ্যাকাউন্টে ডোনেশন ইনস্ট্রাকশন',
      'স্বেচ্ছাসেবক (Volunteer) অনলাইন রেজিস্ট্রেশন ফরম',
      'বার্ষিক রিপোর্ট (PDF) ও অডিট রিপোর্ট সেকশন',
      'সোশ্যাল মিডিয়া ইনটিগ্রেশন'
    ],
    features_en: [
      'Ongoing Projects & Relief Work Showcase',
      'bKash, Nagad & Bank Online Donation Instructions',
      'Online Volunteer Registration Form',
      'Annual PDF Reports & Audit Transparencies',
      'Social Media Live Feed Integration'
    ],
    includes_online_shop: false,
    includes_payment_gateway: true,
    is_published: true
  },
  {
    id: 'pkg-bd-13',
    name_bn: 'স্পোর্টস ক্লাব ও ফ্যান পোর্টাল',
    name_en: 'Sports Club Website',
    slug: 'sports-club-website',
    category: 'community',
    description_bn: 'ক্রিকেট/ফুটবল ক্লাব, ফ্যান মেম্বারশিপ ও ম্যাচ টিকেট বুকিং ওয়েবসাইট।',
    description_en: 'Cricket/football club portal with member registration and match updates.',
    ideal_customer_bn: 'স্পোর্টস ক্লাব, টুর্নামেন্ট আয়োজক, একাডেমি, ফ্যান ক্লাব',
    ideal_customer_en: 'Sports clubs, tournament organizers, sports academies, fan clubs',
    pages_count: 6,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: '১ বছর হাই-স্পিড হোস্টিং',
    hosting_option_en: '1 Year High-Speed Hosting',
    domain_option_bn: '.com ডোমেইন ১ বছর অন্তর্ভুক্ত',
    domain_option_en: '.com Domain Included for 1 Year',
    delivery_estimate_bn: '৫ - ৭ দিন',
    delivery_estimate_en: '5 - 7 Days',
    one_time_price_bdt: 6500,
    monthly_price_bdt: 600,
    features_bn: [
      'ম্যাচ শিডিউল, পয়েন্ট টেবিল ও স্কোর বোর্ড',
      'খেলোয়াড় স্কোয়াড ও প্লেয়ার প্রোফাইল',
      'অনলাইন মেম্বারশিপ রেজিস্ট্রেশন ফরম',
      'ফটো গ্যালারি ও ভিডিও হাইলাইটস',
      'স্পন্সর ব্যানার শোকেস'
    ],
    features_en: [
      'Match Schedules, Points Table & Score Board',
      'Player Squad & Profile Directory',
      'Online Fan Membership Registration',
      'Photo Gallery & Match Video Highlights',
      'Sponsor Logo & Banner Showcase'
    ],
    includes_online_shop: false,
    includes_payment_gateway: false,
    is_published: true
  },
  {
    id: 'pkg-bd-14',
    name_bn: 'কাস্টম ওয়েব অ্যাপ্লিকেশন',
    name_en: 'Custom Web Application',
    slug: 'custom-web-application',
    category: 'app',
    description_bn: 'নির্দিষ্ট ব্যবসার জটিল চাহিদা অনুযায়ী কাস্টম সফটওয়্যার ও ব্যাকএন্ড সিস্টেম।',
    description_en: 'Bespoke web application engineered for unique business workflows.',
    ideal_customer_bn: 'স্টার্টআপ, ডায়াগনস্টিক ল্যাব, ডেলিভারি এজেন্সি, কাস্টম পোর্টাল',
    ideal_customer_en: 'Startups, diagnostic labs, parcel logistics, custom portals',
    pages_count: 15,
    is_responsive: true,
    has_admin_panel: true,
    has_contact_form: true,
    has_whatsapp_button: true,
    has_facebook_page_link: true,
    has_google_maps: true,
    has_seo_basics: true,
    hosting_option_bn: 'Dedicated Cloud Run / VPS সার্ভার কনফিগারেশন',
    hosting_option_en: 'Dedicated Cloud Run / VPS Server Architecture',
    domain_option_bn: 'কাস্টম ডোমেইন ও এসএসএল সার্টিফিকেট',
    domain_option_en: 'Custom Domain & SSL Certificate Included',
    delivery_estimate_bn: '১৫ - ৩০ দিন',
    delivery_estimate_en: '15 - 30 Days',
    one_time_price_bdt: 25000,
    monthly_price_bdt: 2500,
    features_bn: [
      'Next.js, Node.js ও PostgreSQL ব্যাকএন্ড আর্কিটেকচার',
      'কাস্টম রোল পারমিশন (Admin, Manager, Customer)',
      'API ইনটিগ্রেশন ও রিয়েলটাইম নোটিফিকেশন',
      'রিপোর্ট এক্সপোর্ট (Excel, PDF Invoices)',
      '১ বছর পূর্ণ টেকনিক্যাল SLA সাপেক্ষে সাপোর্ট'
    ],
    features_en: [
      'Next.js, Node.js & PostgreSQL Cloud Architecture',
      'Custom Role-Based Access Control (Admin, Staff, Client)',
      'API Integrations & Real-Time Notification Trigger',
      'Data Analytics & Automated PDF/Excel Reports',
      '1 Year Full SLA Maintenance & Support'
    ],
    includes_online_shop: true,
    includes_payment_gateway: true,
    is_published: true
  }
];

export const INITIAL_PACKAGE_ADDONS: PackageAddon[] = [
  {
    id: 'addon-1',
    name_bn: '.com ডোমেইন রেজিস্ট্রি (১ বছর)',
    name_en: '.com Domain Registration (1 Year)',
    description_bn: 'আপনার পছন্দের ব্র্যান্ড নামে ডট কম ডোমেইন।',
    description_en: '.com domain under your chosen brand name.',
    price_bdt: 1200,
    billing_type: 'one_time',
    is_active: true
  },
  {
    id: 'addon-2',
    name_bn: 'ফাস্ট এসএসডি হোস্টিং (১ বছর)',
    name_en: 'Fast SSD Hosting (1 Year)',
    description_bn: 'দ্রুত গতির এনভিএমই হোস্টিং ও ফ্রি এসএসএল।',
    description_en: 'Ultra-fast NVMe hosting with free SSL certificate.',
    price_bdt: 2500,
    billing_type: 'one_time',
    is_active: true
  },
  {
    id: 'addon-3',
    name_bn: 'বিকাশ ও নগদ অটোমেটেড পেমেন্ট গেটওয়ে',
    name_en: 'bKash & Nagad Automated Payment Gateway',
    description_bn: 'সরাসরি মার্চেন্ট পেমেন্ট এপিআই সংযোগ।',
    description_en: 'Direct merchant payment API integration.',
    price_bdt: 3000,
    billing_type: 'one_time',
    is_active: true
  },
  {
    id: 'addon-4',
    name_bn: 'WhatsApp চ্যাট বাটন ও অটো রিপ্লাই',
    name_en: 'WhatsApp Live Chat & Instant Connect',
    description_bn: 'ওয়েবসাইটে সরাসরি কাস্টমার মেসেজিং।',
    description_en: 'Direct customer messaging widget on website.',
    price_bdt: 1000,
    billing_type: 'one_time',
    is_active: true
  },
  {
    id: 'addon-5',
    name_bn: 'লোগো ও সোশ্যাল মিডিয়া ব্যানার ডিজাইন',
    name_en: 'Logo & Social Media Banner Design',
    description_bn: 'পেশাদার ব্র্যান্ড লোগো ও ৫টি ব্যানার।',
    description_en: 'Professional brand logo and 5 social banners.',
    price_bdt: 2000,
    billing_type: 'one_time',
    is_active: true
  },
  {
    id: 'addon-6',
    name_bn: 'মাসিক ব্যাকআপ ও সিকিউরিটি সার্ভিস (১ বছর)',
    name_en: 'Monthly Maintenance & Security Support (1 Year)',
    description_bn: 'ওয়েবসাইট নিরাপদ রাখা ও আপডেট সেবা।',
    description_en: 'Ongoing security patches, updates & backups.',
    price_bdt: 500,
    billing_type: 'monthly',
    is_active: true
  },
  {
    id: 'addon-7',
    name_bn: 'এন্ড্রয়েড অ্যাপ (Web-to-App Companion)',
    name_en: 'Android App (Web-to-App Companion)',
    description_bn: 'প্লে-স্টোরে আপলোড উপযোগী অ্যান্ড্রয়েড অ্যাপ।',
    description_en: 'Play-Store ready APK companion app.',
    price_bdt: 5000,
    billing_type: 'one_time',
    is_active: true
  }
];

export const INITIAL_SERVICES: ServiceCategory[] = INITIAL_WEBSITE_PACKAGES.map(p => ({
  id: p.id,
  name: p.name_en,
  name_bn: p.name_bn,
  slug: p.slug,
  category: p.category as any,
  short_description: p.description_en,
  short_description_bn: p.description_bn,
  full_description: `${p.description_en} Ideal for: ${p.ideal_customer_en}.`,
  full_description_bn: `${p.description_bn} উপযোগী: ${p.ideal_customer_bn}।`,
  target_customer: p.ideal_customer_en,
  target_customer_bn: p.ideal_customer_bn,
  features: p.features_en,
  features_bn: p.features_bn,
  add_ons: ['Domain & Hosting', 'bKash Gateway', 'WhatsApp Chat', 'Logo Design'],
  delivery_range: p.delivery_estimate_bn,
  starting_price: p.one_time_price_bdt,
  icon_name: 'Globe',
  is_active: true
}));

export const INITIAL_PACKAGES: PricingPackage[] = INITIAL_WEBSITE_PACKAGES.map(p => ({
  id: p.id,
  service_id: p.id,
  name: p.name_en,
  description: p.description_bn,
  price: p.one_time_price_bdt,
  currency: 'BDT',
  billing_type: 'one_time',
  features: p.features_bn,
  is_active: true
}));

export const INITIAL_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    title: 'Dhaka Fashion Shop — E-commerce Concept',
    title_bn: 'ঢাকা ফ্যাশন শপ — ই-কমার্স কনসেপ্ট',
    slug: 'dhaka-fashion-shop',
    category: 'commerce',
    summary: 'Demonstration concept for a Bengali clothing store with bKash checkout and Facebook catalog integration.',
    summary_bn: 'বিকাশ পেমেন্ট ও ফেসবুক পেজ ক্যাটাগরি সংযুক্ত অনলাইন ক্লোদিং স্টোরের নমুনা ডিজাইন কনসেপ্ট।',
    challenge: 'Demonstrates handling local Bangladesh delivery locations and mobile banking payments.',
    solution: 'Integrated bKash merchant routing, invoice generation, and district/division dropdown selector.',
    features: ['bKash & COD checkout', 'Invoice PDF generation', 'District location dropdown', 'WhatsApp order notification'],
    technology: ['Next.js', 'TypeScript', 'Tailwind CSS', 'bKash Gateway', 'Supabase'],
    image_url: 'https://picsum.photos/seed/dhakafashion/800/500',
    is_demo: true,
    is_published: true,
    created_at: '2026-05-10'
  },
  {
    id: 'cs-2',
    title: 'Sylhet Resort & Dining — Hospitality Concept',
    title_bn: 'সিলেট রিসোর্ট ও ডাইনিং — হসপিটালিটি কনসেপ্ট',
    slug: 'sylhet-resort-dining',
    category: 'business',
    summary: 'Sample concept for room booking and restaurant table reservation in Sylhet.',
    summary_bn: 'সিলেটের রিসোর্ট রুম বুকিং ও ক্যাফে টেবিল রিজার্ভেশনের জন্য তৈরি ডেমো ডিজাইন কনসেপ্ট।',
    challenge: 'Exemplifies mobile-first navigation for tourists and local family weekend bookings.',
    solution: 'Built interactive calendar selector, advance deposit checkout, and helpline connect.',
    features: ['Interactive calendar booking', 'Advance payment via Nagad', 'QR Menu view', 'Google Maps direction'],
    technology: ['React', 'Node.js', 'Tailwind CSS'],
    image_url: 'https://picsum.photos/seed/sylhetresort/800/500',
    is_demo: true,
    is_published: true,
    created_at: '2026-06-01'
  },
  {
    id: 'cs-3',
    title: 'Excellence Coaching Center — Education Concept',
    title_bn: 'এক্সিলেন্স কোচিং সেন্টার — এডুকেশন কনসেপ্ট',
    slug: 'excellence-coaching',
    category: 'education',
    summary: 'Sample concept for coaching center batch enrollment, routine and online fee collection.',
    summary_bn: 'অনলাইন ভর্তি, ব্যাচ রুটিন ও কোর্স ফি প্রদানের জন্য তৈরি শিক্ষামূলক ওয়েবসাইট ডেমো কনসেপ্ট।',
    challenge: 'Demonstrates student portal registration and mobile banking fee verification.',
    solution: 'Created student dashboard, routine notice board, and class syllabus download.',
    features: ['Online batch admission', 'Routine notice board', 'PDF syllabus download', 'bKash fee checkout'],
    technology: ['Next.js', 'Supabase', 'Tailwind CSS'],
    image_url: 'https://picsum.photos/seed/coachingdemo/800/500',
    is_demo: true,
    is_published: true,
    created_at: '2026-07-01'
  }
];

export const INITIAL_FAQS: FAQ[] = [
  {
    id: 'faq-1',
    question: 'ওয়েবসাইট তৈরি করতে কত দিন সময় লাগে?',
    question_bn: 'ওয়েবসাইট তৈরি করতে কত দিন সময় লাগে?',
    answer: 'সাধারণ বিজনেস ও পোর্টফোলিও ওয়েবসাইট ৩ থেকে ৫ দিনের মধ্যে তৈরি করা হয়। ই-কমার্স অনলাইন শপ ও এডুকেশন পোর্টাল ৭ থেকে ১০ দিনের মধ্যে সম্পূর্ণ প্রস্তুত করে ডোমেইন ও হোস্টিং ডেলিভারি দেওয়া হয়।',
    answer_bn: 'সাধারণ বিজনেস ও পোর্টফোলিও ওয়েবসাইট ৩ থেকে ৫ দিনের মধ্যে তৈরি করা হয়। ই-কমার্স অনলাইন শপ ও এডুকেশন পোর্টাল ৭ থেকে ১০ দিনের মধ্যে সম্পূর্ণ প্রস্তুত করে ডোমেইন ও হোস্টিং ডেলিভারি দেওয়া হয়।',
    category: 'সময়সীমা',
    is_published: true,
    sort_order: 1
  },
  {
    id: 'faq-2',
    question: 'পেমেন্ট কীভাবে করতে হয়? বিকাশ বা নগদে কি পেমেন্ট করা যাবে?',
    question_bn: 'পেমেন্ট কীভাবে করতে হয়? বিকাশ বা নগদে কি পেমেন্ট করা যাবে?',
    answer: 'হ্যাঁ, আপনি বিকাশ (bKash), নগদ (Nagad), রকেট (Rocket), ব্যাংক ট্রান্সফার বা ক্রেডিট/ডেবিট কার্ডের মাধ্যমে পেমেন্ট করতে পারবেন। সাধারণত প্রজেক্ট শুরু করার সময় ৫০% অ্যাডভান্স এবং প্রজেক্ট ডেলিভারির সময় বাকী ৫০% পরিশোধ করতে হয়।',
    answer_bn: 'হ্যাঁ, আপনি বিকাশ (bKash), নগদ (Nagad), রকেট (Rocket), ব্যাংক ট্রান্সফার বা ক্রেডিট/ডেবিট কার্ডের মাধ্যমে পেমেন্ট করতে পারবেন। সাধারণত প্রজেক্ট শুরু করার সময় ৫০% অ্যাডভান্স এবং প্রজেক্ট ডেলিভারির সময় বাকী ৫০% পরিশোধ করতে হয়।',
    category: 'পেমেন্ট',
    is_published: true,
    sort_order: 2
  },
  {
    id: 'faq-3',
    question: 'ওয়েবসাইটের হোস্টিং ও ডোমেইন কি বিনামূল্যে পাবো?',
    question_bn: 'ওয়েবসাইটের হোস্টিং ও ডোমেইন কি বিনামূল্যে পাবো?',
    answer: 'আমাদের প্রতিটি প্যাকেজের সাথেই ১ম বছরের জন্য ফাস্ট হাই-স্পিড হোস্টিং এবং .com ডোমেইন বিনামূল্যে অন্তর্ভুক্ত থাকে। পরবর্তী বছর থেকে শুধু সাধারণ বাৎসরিক রিনিউয়াল চার্জ প্রযোজ্য।',
    answer_bn: 'আমাদের প্রতিটি প্যাকেজের সাথেই ১ম বছরের জন্য ফাস্ট হাই-স্পিড হোস্টিং এবং .com ডোমেইন বিনামূল্যে অন্তর্ভুক্ত থাকে। পরবর্তী বছর থেকে শুধু সাধারণ বাৎসরিক রিনিউয়াল চার্জ প্রযোজ্য।',
    category: 'ডোমেইন ও হোস্টিং',
    is_published: true,
    sort_order: 3
  },
  {
    id: 'faq-4',
    question: 'আমি টেকনিক্যাল না হলেও কি ওয়েবসাইটের ছবি ও তথ্য পরিবর্তন করতে পারব?',
    question_bn: 'আমি টেকনিক্যাল না হলেও কি ওয়েবসাইটের ছবি ও তথ্য পরিবর্তন করতে পারব?',
    answer: 'হ্যাঁ! আমাদের ওয়েবসাইটে সহজ অ্যাডমিন প্যানেল এবং কাস্টমার ড্যাশবোর্ড সুবিধা থাকে। আপনি কোনো কোডিং না জেনেই নিজের মোবাইল বা কম্পিউটার থেকে পণ্য, দাম, ছবি ও লেখা পরিবর্তন করতে পারবেন। এছাড়াও আমরা আপনাকে ব্যবহার করার ফ্রি ভিডিও গাইড প্রদান করি।',
    answer_bn: 'হ্যাঁ! আমাদের ওয়েবসাইটে সহজ অ্যাডমিন প্যানেল এবং কাস্টমার ড্যাশবোর্ড সুবিধা থাকে। আপনি কোনো কোডিং না জেনেই নিজের মোবাইল বা কম্পিউটার থেকে পণ্য, দাম, ছবি ও লেখা পরিবর্তন করতে পারবেন। এছাড়াও আমরা আপনাকে ব্যবহার করার ফ্রি ভিডিও গাইড প্রদান করি।',
    category: 'মেইনটেন্যান্স',
    is_published: true,
    sort_order: 4
  },
  {
    id: 'faq-5',
    question: 'ওয়েবসাইট ডেলিভারির পর যদি কোনো সমস্যা হয় বা সাহায্যের প্রয়োজন হয়?',
    question_bn: 'ওয়েবসাইট ডেলিভারির পর যদি কোনো সমস্যা হয় বা সাহায্যের প্রয়োজন হয়?',
    answer: 'আমাদের রয়েছে নিবেদিত বাংলা টেকনিক্যাল সাপোর্ট টিম। আপনি কাস্টমার ড্যাশবোর্ড থেকে আপডেট রিকোয়েস্ট পাঠাতে পারবেন অথবা আমাদের WhatsApp / হেল্পলাইনে সরাসরি যোগাযোগ করতে পারবেন। সকল প্যাকেজেই ৩ মাস থেকে ১ বছর পর্যন্ত ফ্রি মেইনটেন্যান্স সাপোর্ট অন্তর্ভুক্ত।',
    answer_bn: 'আমাদের রয়েছে নিবেদিত বাংলা টেকনিক্যাল সাপোর্ট টিম। আপনি কাস্টমার ড্যাশবোর্ড থেকে আপডেট রিকোয়েস্ট পাঠাতে পারবেন অথবা আমাদের WhatsApp / হেল্পলাইনে সরাসরি যোগাযোগ করতে পারবেন। সকল প্যাকেজেই ৩ মাস থেকে ১ বছর পর্যন্ত ফ্রি মেইনটেন্যান্স সাপোর্ট অন্তর্ভুক্ত।',
    category: 'সহায়তা',
    is_published: true,
    sort_order: 5
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'শাহরিয়ার আহমেদ (Shahriar Ahmed)',
    email: 'support@partnerhub.bd',
    role: 'owner',
    avatar: 'https://picsum.photos/seed/bdowner/200/200',
    skills: ['ওয়েবসাইট আর্কিটেকচার', 'ক্লায়েন্ট রিলেশন', 'সাপোর্ট'],
    availability: 'Full-time',
    active_status: true
  },
  {
    id: 'tm-2',
    name: 'আমিনা রহমান (Amina Rahman)',
    email: 'amina@partnerhub.bd',
    role: 'project_manager',
    avatar: 'https://picsum.photos/seed/bdpm/200/200',
    skills: ['প্রজেক্ট ট্র্যাকিং', 'বাংলা সাপোর্ট', 'ডিজাইন রিভিউ'],
    availability: 'Full-time',
    active_status: true
  }
];

export const DEFAULT_PAYMENT_GATEWAY_SETTINGS: PaymentGatewaySettings = {
  bkash_enabled: true,
  bkash_merchant_number: '01700000111',
  nagad_enabled: true,
  nagad_merchant_number: '01800000222',
  rocket_enabled: true,
  rocket_merchant_number: '01900000333',
  sslcommerz_enabled: true,
  sslcommerz_store_id: 'partnerhub_bd_test',
  sslcommerz_mode: 'test',
  bank_transfer_enabled: true,
  bank_account_details: 'Bank: Dutch-Bangla Bank PLC\nAccount Name: PartnerHub Bangladesh\nAccount No: 110.120.34567\nBranch: Gulshan Branch, Dhaka',
  cod_enabled: true,
  show_demo_content: false
};

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-bd-101',
    name: 'তানভীর হোসেন',
    email: 'tanvir@fashionhouse.bd',
    phone: '01711000111',
    whatsapp: '01711000111',
    business_name: 'গ্রিনফিল্ড ফ্যাশন হাউস',
    business_type: 'online_shop',
    division: 'ঢাকা (Dhaka)',
    district: 'ঢাকা (Dhaka)',
    package_id: 'pkg-bd-3',
    budget_range_bdt: '৳১০,০০০ - ৳১৫,০০০',
    description: 'আমরা কাপড়ের নতুন ফেসবুক পেজ চালুর পাশাপাশি নিজস্ব অনলাইন শপ তৈরি করতে চাই যেখানে বিকাশ ও নগদ পেমেন্ট থাকবে।',
    status: 'converted',
    created_at: '2026-08-01T10:00:00Z'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-bd-1',
    client_id: 'usr-client-1',
    client_name: 'তানভীর হোসেন',
    client_email: 'tanvir@fashionhouse.bd',
    service_id: 'pkg-bd-3',
    service_name: 'অনলাইন শপ / ই-কমার্স ওয়েবসাইট',
    name: 'গ্রিনফিল্ড ফ্যাশন হাউস ই-কমার্স শপ',
    description: 'বিকাশ, নগদ ও ক্যাশ অন ডেলিভারিসহ অনলাইন শপ ওয়েবসাইট প্রজেক্ট।',
    status: 'Development',
    progress: 60,
    start_date: '2026-08-01',
    estimated_launch_date: '2026-08-20',
    assigned_manager: 'আমিনা রহমান',
    created_at: '2026-08-01T11:00:00Z'
  }
];

export const INITIAL_MILESTONES: Milestone[] = [
  {
    id: 'm-1',
    project_id: 'proj-bd-1',
    title: 'ব্যবসার তথ্য ও ক্যাটাগরি কনফিগারেশন',
    description: 'লোগো, ফেসবুক পেজ লিঙ্ক, ফোন নাম্বার ও প্রোডাক্ট ক্যাটাগরি সেটআপ।',
    status: 'completed',
    due_date: '2026-08-05',
    sort_order: 1,
    completed_at: '2026-08-04'
  },
  {
    id: 'm-2',
    project_id: 'proj-bd-1',
    title: 'অনলাইন শপ লেআউট ও পেমেন্ট ইন্টিগ্রেশন',
    description: 'বিকাশ, নগদ ও ক্যাশ অন ডেলিভারি চেকআউট সিস্টেম তৈরি।',
    status: 'in_progress',
    due_date: '2026-08-15',
    sort_order: 2
  },
  {
    id: 'm-3',
    project_id: 'proj-bd-1',
    title: 'প্রোডাক্ট আপলোড ও কাস্টমার ড্যাশবোর্ড QA',
    description: '৫০টি স্যাম্পল কাপড় আপলোড ও টেস্ট অর্ডার চেক।',
    status: 'pending',
    due_date: '2026-08-18',
    sort_order: 3
  },
  {
    id: 'm-4',
    project_id: 'proj-bd-1',
    title: 'ডোমেইন লাইভ ও অ্যাডমিন ভিডিও গাইড',
    description: 'ডোমেইন কানেক্ট করে সরাসরি কাস্টমারদের ব্যবহারের জন্য প্রস্তুতকরণ।',
    status: 'pending',
    due_date: '2026-08-20',
    sort_order: 4
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 't-1',
    project_id: 'proj-bd-1',
    milestone_id: 'm-2',
    title: 'বিকাশ মার্চেন্ট ও পার্সোনাল নম্বরের ইনস্ট্রাকশন লেআউট তৈরি',
    assigned_to: 'আমিনা রহমান',
    status: 'in_progress',
    due_date: '2026-08-14',
    created_at: '2026-08-08'
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-bd-101',
    project_id: 'proj-bd-1',
    project_name: 'গ্রিনফিল্ড ফ্যাশন হাউস ই-কমার্স শপ',
    client_id: 'usr-client-1',
    client_name: 'তানভীর হোসেন',
    client_email: 'tanvir@fashionhouse.bd',
    invoice_number: 'PHBD-2026-001',
    amount: 6250,
    currency: 'BDT',
    due_date: '2026-08-05',
    status: 'paid',
    created_at: '2026-08-01'
  },
  {
    id: 'inv-bd-102',
    project_id: 'proj-bd-1',
    project_name: 'গ্রিনফিল্ড ফ্যাশন হাউস ই-কমার্স শপ',
    client_id: 'usr-client-1',
    client_name: 'তানভীর হোসেন',
    client_email: 'tanvir@fashionhouse.bd',
    invoice_number: 'PHBD-2026-002',
    amount: 6250,
    currency: 'BDT',
    due_date: '2026-08-20',
    status: 'unpaid',
    created_at: '2026-08-10'
  }
];

export const INITIAL_MESSAGES: ProjectMessage[] = [
  {
    id: 'msg-1',
    project_id: 'proj-bd-1',
    sender_id: 'tm-2',
    sender_name: 'আমিনা রহমান (প্রজেক্ট ম্যানেজার)',
    sender_role: 'project_manager',
    message: 'পার্টনারহাব বাংলাদেশে আপনাকে স্বাগতম! আপনার ই-কমার্স ওয়েবসাইটের প্রথম খসড়া ডিজাইন সম্পন্ন হয়েছে। অনুগ্রহ করে প্রজেক্ট রিভিউ সেকশনে চেক করুন।',
    created_at: '2026-08-02T10:30:00Z'
  }
];
