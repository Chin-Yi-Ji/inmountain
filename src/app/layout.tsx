import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const SITE_URL = 'https://www.inmountain.com.tw'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'InMountain 尹山國際 | AI 工具・AI 課程・網站架設・CRM・庫存管理系統',
    template: '%s | InMountain 尹山國際',
  },
  description:
    'InMountain 尹山國際提供 AI 工具開發、AI 課程培訓、企業網站架設、個人品牌形象建立、CRM 客戶關係管理系統及庫存管理系統開發，幫助企業數位轉型、提升競爭力。',
  keywords: [
    'InMountain',
    '尹山國際',
    'AI 工具',
    'AI 課程',
    '網站架設',
    '個人形象建立',
    'CRM 系統',
    '庫存管理系統',
    '企業數位轉型',
    '台灣 AI 顧問',
    'AI tools Taiwan',
    'website development Taiwan',
    'CRM development',
    'personal branding',
  ],
  authors: [{ name: 'InMountain 尹山國際', url: SITE_URL }],
  creator: 'InMountain 尹山國際',
  publisher: 'InMountain 尹山國際',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_TW',
    alternateLocale: 'en_US',
    url: SITE_URL,
    siteName: 'InMountain 尹山國際',
    title: 'InMountain 尹山國際 | AI 工具・AI 課程・網站架設・CRM・庫存管理系統',
    description:
      'InMountain 尹山國際提供 AI 工具開發、AI 課程培訓、企業網站架設、個人品牌形象建立、CRM 及庫存管理系統，助企業數位轉型。',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'InMountain 尹山國際 - AI 解決方案與數位轉型',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InMountain 尹山國際 | AI 工具・AI 課程・網站架設',
    description:
      'InMountain 尹山國際提供 AI 工具、課程、網站架設、CRM 及庫存管理系統，助企業數位轉型。',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      'zh-TW': SITE_URL,
      'en-US': `${SITE_URL}/en`,
    },
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'InMountain 尹山國際',
  alternateName: ['InMountain', '尹山國際'],
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    'InMountain 尹山國際提供 AI 工具開發、AI 課程培訓、企業網站架設、個人品牌形象建立、CRM 客戶關係管理系統及庫存管理系統開發。',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    availableLanguage: ['Chinese', 'English'],
  },
  sameAs: [],
  offers: [
    { '@type': 'Offer', name: 'AI 工具開發', description: '客製化 AI 工具，提升企業自動化效率' },
    { '@type': 'Offer', name: 'AI 課程培訓', description: '企業 AI 應用課程，讓團隊快速上手 AI' },
    { '@type': 'Offer', name: '網站架設', description: '企業官網、電商、Landing Page 開發' },
    { '@type': 'Offer', name: '個人形象建立', description: '個人品牌官網與數位形象規劃' },
    { '@type': 'Offer', name: 'CRM 系統開發', description: '客製化客戶關係管理系統' },
    { '@type': 'Offer', name: '庫存管理系統開發', description: '智慧化庫存追蹤與管理平台' },
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'InMountain 尹山國際',
  url: SITE_URL,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#1a6fc4" />
        <meta name="google" content="notranslate" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
