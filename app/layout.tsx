import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LanguageProvider } from '@/lib/language-context';

export const viewport: Viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: {
    template: '%s | PartnerHub Bangladesh',
    default: 'PartnerHub Bangladesh | সাশ্রয়ী ও পেশাদার ওয়েবসাইট তৈরি',
  },
  description: 'বাংলাদেশের ব্যবসার জন্য সহজ, সাশ্রয়ী ও পেশাদার ওয়েবসাইট প্ল্যাটফর্ম। bKash, Nagad, SSLCOMMERZ পেমেন্ট ও বাংলা সাপোর্ট।',
  keywords: [
    'website design bangladesh', 
    'website development bangladesh', 
    'e-commerce website bangladesh', 
    'bkash payment integration website',
    'ওয়েবসাইট তৈরি বাংলাদেশ',
    'অনলাইন শপ ওয়েবসাইট',
    'রেস্টুরেন্ট ওয়েবসাইট',
    'কোচিং সেন্টার ওয়েবসাইট'
  ],
  authors: [{ name: 'PartnerHub Bangladesh' }],
  robots: 'index, follow',
  openGraph: {
    title: 'PartnerHub Bangladesh | পেশাদার ওয়েবসাইট প্ল্যাটফর্ম',
    description: 'বাংলাদেশের অনলাইন শপ, রেস্টুরেন্ট, ডাক্তার, কোচিং সেন্টার ও লোকাল ব্যবসার জন্য সহজ ও সাশ্রয়ী ওয়েবসাইট প্যাকেজ।',
    type: 'website',
    siteName: 'PartnerHub Bangladesh',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PartnerHub Bangladesh',
    description: 'বাংলাদেশের ব্যবসার জন্য সহজ, সাশ্রয়ী ও পেশাদার ওয়েবসাইট।',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="bn" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 font-['Hind_Siliguri',_'Noto_Sans_Bengali',_sans-serif]" suppressHydrationWarning>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
