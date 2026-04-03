'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'InMountain 尹山國際提供哪些服務？',
    a: 'InMountain 尹山國際提供六大核心服務：AI 工具開發、AI 課程培訓、企業網站架設、個人形象建立、CRM 客戶關係管理系統開發，以及庫存管理系統開發。所有服務均可依企業需求客製化。',
  },
  {
    q: 'AI 工具開發適合哪些企業？',
    a: '任何希望提升效率、自動化重複流程的企業都適合。從中小企業到大型集團，我們可根據您的業務痛點設計 AI 自動化工具，例如客服機器人、文件分析系統、銷售助理等。',
  },
  {
    q: 'AI 課程適合什麼程度的學員？',
    a: '我們的 AI 課程分為入門、進階兩個層級，無需程式設計背景也能參加。課程涵蓋 AI 工具應用、Prompt Engineering 技巧及 AI 行銷策略，適合企業主、行銷人員、業務及各職能人員。',
  },
  {
    q: '網站架設需要多久時間？',
    a: '依專案複雜度而定：Landing Page 約 1–2 週，企業官網約 3–6 週，電商平台約 6–12 週。我們採用敏捷開發模式，確保每個里程碑都能準時交付。',
  },
  {
    q: 'CRM 或庫存管理系統可以與現有系統整合嗎？',
    a: '可以。我們的系統均提供 API 介接，可與現有的 ERP、電商平台、會計系統等進行整合，確保資料流暢互通，無需重新建置現有基礎設施。',
  },
  {
    q: '如何開始與 InMountain 合作？',
    a: '填寫下方聯絡表單或直接傳訊息給我們，我們將安排免費初步諮詢，了解您的需求後提供客製化方案與報價，整個流程透明且無任何隱藏費用。',
  },
  {
    q: 'What services does InMountain offer in English?',
    a: 'InMountain offers AI tool development, AI training courses, website development, personal branding, CRM systems, and inventory management systems. All services are available in both Traditional Chinese and English.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-28 bg-gray-50" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="mb-14">
          <p className="text-xs text-gray-400 tracking-[0.25em] uppercase mb-4">FAQ</p>
          <h2 id="faq-heading" className="text-3xl sm:text-4xl font-light text-black tracking-tight">
            常見問題
          </h2>
          <p className="mt-4 text-gray-400 text-sm">
            找不到答案？歡迎直接<a href="#contact" className="text-black underline underline-offset-4">聯絡我們</a>。
          </p>
        </div>

        <div className="divide-y divide-gray-200">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                className="w-full text-left py-5 flex items-start justify-between gap-6 text-sm text-gray-800 hover:text-black transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="leading-relaxed">{faq.q}</span>
                <span className="flex-shrink-0 text-gray-400 mt-0.5 text-base leading-none">
                  {open === i ? '−' : '+'}
                </span>
              </button>
              {open === i && (
                <div className="pb-5 text-gray-500 text-sm leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
