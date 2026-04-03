export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-black text-gray-500 py-14" role="contentinfo">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl font-light text-white tracking-widest">山</span>
              <div>
                <div className="text-white text-sm font-medium tracking-wider">InMountain</div>
                <div className="text-gray-600 text-xs tracking-widest">尹山國際</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs text-gray-500">
              AI 工具 · AI 課程 · 網站架設 · 個人形象建立 · CRM · 庫存管理系統
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gray-300 text-xs tracking-widest mb-5">服務項目</h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {['AI 工具開發', 'AI 課程培訓', '網站架設', '個人形象建立', 'CRM 系統', '庫存管理系統'].map((s) => (
                <li key={s}>
                  <a href="#services" className="hover:text-gray-300 transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-gray-300 text-xs tracking-widest mb-5">快速連結</h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {[
                { label: '關於我們', href: '#about' },
                { label: '常見問題', href: '#faq' },
                { label: '免費諮詢', href: '#contact' },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-gray-300 transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <p>© {year} InMountain 尹山國際. All rights reserved.</p>
          <p>Built with Next.js</p>
        </div>
      </div>
    </footer>
  )
}
