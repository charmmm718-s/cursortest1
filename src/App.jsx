import './App.css'

const repertoire = [
  {
    title: '牡丹亭',
    genre: '昆曲',
    description: '以婉转水磨腔讲述杜丽娘与柳梦梅的梦中情缘，尽显东方浪漫。',
  },
  {
    title: '霸王别姬',
    genre: '京剧',
    description: '唱念做打交织楚汉风云，虞姬剑舞与西楚悲歌震撼人心。',
  },
  {
    title: '梁山伯与祝英台',
    genre: '越剧',
    description: '柔美唱腔铺陈一段千古爱情，细腻身段诉尽离合悲欢。',
  },
]

const shows = [
  { date: '06.08', title: '端午雅集折子戏专场', place: '兰心剧场' },
  { date: '06.16', title: '青年名家京昆赏析夜', place: '海上梨园' },
  { date: '06.29', title: '沉浸式戏曲导赏课', place: '云锦小剧场' },
]

const masters = [
  '梅派雍容',
  '程派幽咽',
  '荀派俏丽',
  '尚派刚健',
]

function App() {
  return (
    <main className="site-shell">
      <nav className="topbar" aria-label="主导航">
        <a className="brand" href="#home" aria-label="梨园雅集首页">
          <span className="brand-mark">旦</span>
          梨园雅集
        </a>
        <div className="nav-links">
          <a href="#repertoire">经典剧目</a>
          <a href="#calendar">演出日历</a>
          <a href="#heritage">戏曲美学</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">国风戏曲 · 梨园新声</p>
          <h1>一方舞台，唱尽千年风雅。</h1>
          <p className="hero-text">
            探索京昆越黄等中国戏曲之美，了解经典剧目、名家流派与城市演出，
            让古老声腔在当代继续回响。
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#calendar">
              查看近期演出
            </a>
            <a className="secondary-button" href="#heritage">
              了解戏曲美学
            </a>
          </div>
        </div>

        <div className="stage-card" aria-label="戏曲舞台装饰卡片">
          <div className="curtain curtain-left" />
          <div className="curtain curtain-right" />
          <div className="mask">净</div>
          <p>锣鼓点起，水袖翻飞</p>
        </div>
      </section>

      <section className="section intro-section">
        <div>
          <p className="eyebrow">为什么爱戏曲</p>
          <h2>唱腔、身段、服饰与程式，构成东方舞台的独特语言。</h2>
        </div>
        <p>
          戏曲不是遥远的古董，而是可听、可看、可体验的生活美学。
          从一声亮嗓到一个亮相，从蟒袍水袖到脸谱色彩，每一个细节都承载着故事与情感。
        </p>
      </section>

      <section className="section" id="repertoire">
        <div className="section-heading">
          <p className="eyebrow">Repertoire</p>
          <h2>经典剧目</h2>
        </div>
        <div className="card-grid">
          {repertoire.map((item) => (
            <article className="opera-card" key={item.title}>
              <span>{item.genre}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section calendar-section" id="calendar">
        <div className="section-heading">
          <p className="eyebrow">Calendar</p>
          <h2>近期演出</h2>
        </div>
        <div className="show-list">
          {shows.map((show) => (
            <article className="show-item" key={show.title}>
              <time dateTime={`2026-${show.date.replace('.', '-')}`}>{show.date}</time>
              <div>
                <h3>{show.title}</h3>
                <p>{show.place}</p>
              </div>
              <a href="#home" aria-label={`预约 ${show.title}`}>
                预约
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section heritage-section" id="heritage">
        <div className="heritage-copy">
          <p className="eyebrow">Heritage</p>
          <h2>流派风华，各有千秋</h2>
          <p>
            生旦净丑四功五法，既讲究严谨程式，也鼓励演员在传承中生发新意。
            梨园雅集精选流派关键词，帮助观众快速进入戏曲审美现场。
          </p>
        </div>
        <div className="master-tags">
          {masters.map((master) => (
            <span key={master}>{master}</span>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
