const values = [
  {
    title: '穩如山，動如流',
    desc: '以扎實的技術為基石，因應每個企業的獨特需求提供客製化解決方案。',
  },
  {
    title: '以人為本',
    desc: '深入了解您的業務痛點，從人的需求出發設計系統，確保技術真正服務於人。',
  },
  {
    title: '持續創新',
    desc: '緊跟 AI 與科技趨勢，持續為客戶引入最新、最有效的數位解決方案。',
  },
]

export default function About() {
  return (
    <section id="about" className="py-28 bg-white" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left: Text */}
          <div>
            <p className="text-xs text-gray-400 tracking-[0.25em] uppercase mb-4">About Us</p>
            <h2 id="about-heading" className="text-3xl sm:text-4xl font-light text-black tracking-tight mb-8">
              關於 InMountain<br />尹山國際
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-5">
              InMountain 尹山國際是一家專注於 AI 應用與數位轉型的科技服務公司。「山」象徵我們對技術的深度積累與穩定可靠；「尹」代表我們的專業治理與客製精神。
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              我們相信，AI 不只是工具，更是企業下一個成長引擎。無論是開發智慧 AI 工具、架設高轉換率官網、建立個人品牌，還是打造符合業務流程的 CRM 與庫存管理系統，InMountain 都是您最可靠的數位夥伴。
            </p>
            <p className="text-gray-400 text-sm leading-relaxed border-l border-gray-200 pl-4">
              InMountain International is a technology services company focused on AI applications and digital transformation.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-6 py-3 bg-black text-white text-sm tracking-wider hover:bg-gray-800 transition-colors"
              >
                聯絡我們
              </a>
              <a
                href="#services"
                className="px-6 py-3 border border-gray-300 text-gray-600 text-sm tracking-wider hover:border-black hover:text-black transition-colors"
              >
                查看服務
              </a>
            </div>
          </div>

          {/* Right: Values */}
          <div className="flex flex-col divide-y divide-gray-100">
            {values.map((v, i) => (
              <div key={v.title} className="py-8 first:pt-0">
                <p className="text-xs text-gray-300 tracking-widest mb-3">0{i + 1}</p>
                <h3 className="text-base font-medium text-black mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
