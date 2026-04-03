'use client'

import { useState } from 'react'

const services = [
  'AI 工具開發',
  'AI 課程培訓',
  '網站架設',
  '個人形象建立',
  'CRM 系統開發',
  '庫存管理系統開發',
  '其他 / 綜合諮詢',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`【InMountain 諮詢申請】${form.service}`)
    const body = encodeURIComponent(
      `姓名：${form.name}\nEmail：${form.email}\n電話：${form.phone || '未填寫'}\n感興趣的服務：${form.service}\n\n需求說明：\n${form.message || '未填寫'}`
    )
    window.location.href = `mailto:powerjelly.tw@gmail.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-28 bg-white" aria-labelledby="contact-heading">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div>
            <p className="text-xs text-gray-400 tracking-[0.25em] uppercase mb-4">Contact Us</p>
            <h2 id="contact-heading" className="text-3xl sm:text-4xl font-light text-black tracking-tight mb-6">
              免費諮詢
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-10">
              無論您是想導入 AI 工具、架設官網，還是開發 CRM 或庫存系統，歡迎留下聯絡方式，我們將在 24 小時內與您聯繫，提供免費初步諮詢。
            </p>

            <div className="flex flex-col gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-3">
                <span className="text-xs tracking-widest text-gray-300 w-14">Email</span>
                <a href="mailto:powerjelly.tw@gmail.com" className="hover:text-black transition-colors">powerjelly.tw@gmail.com</a>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs tracking-widest text-gray-300 w-14">Line</span>
                <a href="https://line.me/ti/p/~allen82218" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">allen82218</a>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs tracking-widest text-gray-300 w-14">Location</span>
                <span>台灣</span>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col gap-2 text-xs text-gray-400 tracking-wide">
              <span>免費初步諮詢</span>
              <span>無壓力報價</span>
              <span>24 小時內回覆</span>
            </div>
          </div>

          {/* Right: Form */}
          <div className="border border-gray-200 p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <p className="text-xs text-gray-400 tracking-widest mb-4">RECEIVED</p>
                <h3 className="text-lg font-light text-black mb-2">已收到您的訊息</h3>
                <p className="text-gray-400 text-sm">感謝您的信任，我們會盡快與您聯繫</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <p className="text-sm text-gray-600 tracking-wide mb-1">填寫諮詢表單</p>

                <div>
                  <label className="block text-xs text-gray-400 tracking-wider mb-1.5" htmlFor="name">
                    姓名 <span className="text-gray-300">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="您的姓名"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-gray-800 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 tracking-wider mb-1.5" htmlFor="email">
                    Email <span className="text-gray-300">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-gray-800 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 tracking-wider mb-1.5" htmlFor="phone">
                    電話
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="0912-345-678"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-gray-800 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 tracking-wider mb-1.5" htmlFor="service">
                    感興趣的服務 <span className="text-gray-300">*</span>
                  </label>
                  <select
                    id="service"
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 text-sm text-gray-600 focus:outline-none focus:border-gray-800 transition-colors bg-white"
                  >
                    <option value="">請選擇服務</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 tracking-wider mb-1.5" htmlFor="message">
                    需求說明
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="請簡述您的需求或問題"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-gray-800 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-black text-white text-sm tracking-widest hover:bg-gray-800 transition-colors mt-1"
                >
                  送出諮詢申請
                </button>
                <p className="text-xs text-gray-300 text-center">
                  提交即代表您同意我們在回覆諮詢目的下使用您的聯絡資料。
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
