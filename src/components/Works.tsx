const works = [
  {
    category: '企業',
    items: [
      {
        title: '辛藝術',
        titleEn: 'Hsin Art Gallery',
        desc: '藝術畫廊官網，結合展覽資訊與作品瀏覽。',
        url: 'https://www.hsinartgallery.com/',
      },
      {
        title: '黑武士羽球',
        titleEn: 'Dark Warriors Badminton',
        desc: '羽球品牌官網，產品展示與選購指南。',
        url: 'https://www.darkwarriorsbadminton.com/',
      },
    ],
  },
  {
    category: '個人',
    items: [
      {
        title: '桃園羽球教練 Lun',
        titleEn: 'Badminton Coach Lun · Taoyuan',
        desc: '個人品牌形象網站，課程介紹與預約系統。',
        url: 'https://taoyuan-badmintion-coach-lun.zeabur.app/',
      },
      {
        title: '高雄羽球教練 Chan',
        titleEn: 'Badminton Coach Chan · Kaohsiung',
        desc: '個人品牌形象網站，課程介紹與聯絡資訊。',
        url: 'https://kaohsiung-badminton-coach-chan.zeabur.app/',
      },
    ],
  },
]

export default function Works() {
  return (
    <section id="works" className="py-28 bg-white" aria-labelledby="works-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-xs text-gray-400 tracking-[0.25em] uppercase mb-4">Portfolio</p>
          <h2 id="works-heading" className="text-3xl sm:text-4xl font-light text-black tracking-tight">
            作品集
          </h2>
          <p className="mt-4 text-gray-500 text-sm leading-relaxed max-w-xl">
            部分合作案例，點擊可前往實際網站。
          </p>
        </div>

        <div className="flex flex-col gap-16">
          {works.map((group) => (
            <div key={group.category}>
              <p className="text-xs text-gray-300 tracking-[0.2em] uppercase mb-6">{group.category}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-100">
                {group.items.map((item) => (
                  <a
                    key={item.title}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white p-8 hover:bg-gray-50 transition-colors block"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-medium text-black mb-1 group-hover:text-gray-500 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-400 tracking-wide mb-4">{item.titleEn}</p>
                        <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                      <svg
                        className="w-4 h-4 text-gray-300 flex-shrink-0 mt-1 group-hover:text-black transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    </div>
                    <p className="mt-5 text-xs text-gray-300 group-hover:text-gray-400 transition-colors tracking-wide truncate">
                      {item.url}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
