const services = [
  {
    num: '01',
    title: 'AI 工具開發',
    titleEn: 'AI Tool Development',
    desc: '根據企業需求客製化開發 AI 自動化工具，整合 Gemini、Claude、ChatGPT 等大型語言模型，提升工作效率與業務流程自動化。',
    descEn: 'Custom AI automation tools powered by LLMs like Gemini, ChatGPT and Claude to streamline your business workflows.',
    tags: ['ChatGPT 整合', 'Claude API', '流程自動化', 'RAG 系統'],
  },
  {
    num: '02',
    title: 'AI 課程培訓',
    titleEn: 'AI Training & Courses',
    desc: '提供企業內訓與線上課程，涵蓋 AI 工具應用、Prompt Engineering，讓您的團隊快速掌握 AI 競爭力。',
    descEn: 'Corporate and online AI training covering tools and prompt engineering.',
    tags: ['Prompt Engineering', '企業內訓', '線上課程'],
  },
  {
    num: '03',
    title: '網站架設',
    titleEn: 'Website Development',
    desc: '設計並開發高效能企業官網 及 個人網站，同時兼顧使用者體驗與完善的後續維護。',
    descEn: 'Design and develop high-performance company and personal websites, with a focus on user experience and long-term maintenance.',
    tags: ['企業官網', '個人網站', '使用者體驗', '網站維護'],
  },
  {
    num: '04',
    title: '個人形象建立',
    titleEn: 'Personal Branding',
    desc: '幫助個人專業人士建立數位品牌形象，包含個人官網設計、社群媒體策略及內容規劃，打造獨特的個人品牌。',
    descEn: 'Build your personal brand with a professional website, social media strategy, and content planning.',
    tags: ['個人官網', '品牌策略', '社群規劃', '內容行銷'],
  },
  {
    num: '05',
    title: 'CRM 客戶關係管理系統',
    titleEn: 'CRM Development',
    desc: '開發符合企業流程的客製化 CRM 系統，整合銷售管道、客戶追蹤、自動通知與報表分析，提升業務轉換率。',
    descEn: 'Custom CRM systems integrating sales pipelines, customer tracking, auto-notifications, and analytics.',
    tags: ['銷售管道', '客戶追蹤', '自動通知', '數據報表'],
  },
  {
    num: '06',
    title: '庫存管理系統開發',
    titleEn: 'Inventory Management',
    desc: '建立智慧化庫存追蹤平台，支援多倉庫管理、即時庫存警報、進出貨記錄與供應鏈分析，降低營運成本。',
    descEn: 'Smart inventory tracking with multi-warehouse support, real-time alerts, and supply chain analytics.',
    tags: ['多倉庫管理', '即時警報', '進出貨記錄', '供應鏈分析'],
  },
]

const serviceListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'InMountain 尹山國際服務項目',
  itemListElement: services.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.title,
      description: s.desc,
      provider: {
        '@type': 'Organization',
        name: 'InMountain 尹山國際',
      },
    },
  })),
}

export default function Services() {
  return (
    <section id="services" className="py-28 bg-gray-50" aria-labelledby="services-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceListSchema) }}
      />
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-xs text-gray-400 tracking-[0.25em] uppercase mb-4">Our Services</p>
          <h2 id="services-heading" className="text-3xl sm:text-4xl font-light text-black tracking-tight">
            六大核心服務
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl text-sm leading-relaxed">
            從 AI 工具到系統開發，InMountain 尹山國際提供一站式數位解決方案，讓您的企業在 AI 時代保持領先。
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
          {services.map((service) => (
            <article
              key={service.title}
              className="bg-white p-8 hover:bg-gray-50 transition-colors group"
            >
              <p className="text-xs text-gray-300 font-light tracking-widest mb-6">{service.num}</p>
              <h3 className="text-base font-medium text-black mb-1 group-hover:text-gray-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-xs text-gray-400 tracking-wide mb-4">{service.titleEn}</p>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.desc}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 border border-gray-200 text-gray-400 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-black text-black text-sm tracking-widest hover:bg-black hover:text-white transition-colors"
          >
            了解適合您的方案
          </a>
        </div>
      </div>
    </section>
  )
}
