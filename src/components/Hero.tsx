export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-white"
      aria-label="首頁主視覺"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-32 w-full">
        <div className="max-w-3xl">
          {/* Label */}
          <p className="text-xs text-gray-400 tracking-[0.25em] uppercase mb-10">
            AI 數位轉型 · Digital Transformation
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-black leading-[1.1] tracking-tight mb-8">
            讓 AI 成為<br />
            你的競爭優勢
          </h1>

          <p className="text-gray-400 text-sm tracking-[0.2em] mb-10">
            InMountain 尹山國際
          </p>

          <p className="text-gray-600 text-base leading-relaxed max-w-xl mb-3">
            我們提供 AI 工具開發、AI 課程培訓、企業網站架設、個人品牌形象建立、CRM 客戶關係管理及庫存管理系統，協助企業加速數位轉型。
          </p>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xl mb-12">
            We help businesses accelerate digital transformation with AI tools, training, web development, personal branding, CRM and inventory systems.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#services"
              className="px-8 py-3.5 bg-black text-white text-sm tracking-widest hover:bg-gray-800 transition-colors"
            >
              探索服務
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 border border-gray-300 text-gray-700 text-sm tracking-widest hover:border-black hover:text-black transition-colors"
            >
              免費諮詢
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 pt-10 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl">
          {[
            { num: '10+', label: '服務企業' },
            { num: '6', label: '核心服務' },
            { num: 'AI', label: '驅動解決方案' },
            { num: '100%', label: '客製化開發' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-light text-black tracking-wide">{stat.num}</div>
              <div className="text-gray-400 text-xs tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
