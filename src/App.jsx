const salmonWays = [
  {
    title: '经典刺身',
    tag: '清爽原味',
    time: '5 分钟',
    description: '厚切冰鲜三文鱼，搭配现磨山葵、低盐酱油和紫苏叶，突出鱼肉本身的油脂香气。',
    pairing: '配柚子醋或气泡清酒',
  },
  {
    title: '香煎柠檬三文鱼',
    tag: '外脆内嫩',
    time: '15 分钟',
    description: '鱼皮朝下小火煎至酥脆，出锅前淋柠檬汁和黄油蒜香汁，适合做正餐主菜。',
    pairing: '配烤芦笋和土豆泥',
  },
  {
    title: '照烧三文鱼饭',
    tag: '便当首选',
    time: '20 分钟',
    description: '用酱油、味醂、蜂蜜收成亮泽酱汁，盖在热米饭上，再撒海苔碎和芝麻。',
    pairing: '配温泉蛋和小黄瓜',
  },
  {
    title: '牛油果三文鱼沙拉',
    tag: '轻食低负担',
    time: '10 分钟',
    description: '把烟熏三文鱼、牛油果、芝麻菜和小番茄混合，加入橄榄油黑醋汁。',
    pairing: '配全麦面包或藜麦',
  },
  {
    title: '三文鱼寿司卷',
    tag: '聚会小食',
    time: '25 分钟',
    description: '寿司饭铺上海苔，卷入三文鱼、黄瓜条、奶油奶酪和蟹籽，切块后更精致。',
    pairing: '配姜片和芥末酱油',
  },
  {
    title: '味噌三文鱼汤',
    tag: '暖胃鲜汤',
    time: '18 分钟',
    description: '三文鱼骨或鱼块与豆腐、海带芽同煮，关火后化开味噌，汤味鲜甜不腻。',
    pairing: '配葱花和七味粉',
  },
  {
    title: '三文鱼塔可',
    tag: '墨西哥风味',
    time: '20 分钟',
    description: '煎香三文鱼碎，放入玉米饼，叠加卷心菜丝、酸奶酱和辣椒莎莎。',
    pairing: '配青柠和香菜',
  },
  {
    title: '烟熏三文鱼贝果',
    tag: '早午餐',
    time: '8 分钟',
    description: '烤热贝果，抹奶油奶酪，夹烟熏三文鱼、酸豆、红洋葱和莳萝。',
    pairing: '配黑咖啡或冰茶',
  },
  {
    title: '三文鱼奶油意面',
    tag: '浓郁满足',
    time: '22 分钟',
    description: '用淡奶油、帕玛森和黑胡椒做酱，拌入煎熟三文鱼块和菠菜。',
    pairing: '配白葡萄酒和沙拉',
  },
  {
    title: '空气炸锅三文鱼',
    tag: '省心快手',
    time: '12 分钟',
    description: '用盐、黑胡椒、蜂蜜芥末腌制后空气炸，表面焦香，内部保持多汁。',
    pairing: '配玉米粒和时蔬',
  },
];

const tips = [
  '刺身建议选择可生食级三文鱼，并全程冷藏。',
  '煎烤前用厨房纸吸干水分，鱼皮更容易酥脆。',
  '调味先从少量盐和酸味开始，避免盖过鱼肉鲜味。',
];

function App() {
  return (
    <main>
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">Salmon Guide</p>
          <h1>三文鱼十种吃法</h1>
          <p className="hero__intro">
            从刺身到热食，从工作日快手餐到周末聚会小食，一页收齐三文鱼的灵感吃法。
          </p>
          <div className="hero__actions">
            <a href="#ways" className="button button--primary">
              查看吃法
            </a>
            <a href="#tips" className="button button--ghost">
              料理小贴士
            </a>
          </div>
        </div>
        <div className="hero__card" aria-label="三文鱼料理概览">
          <span className="hero__emoji" role="img" aria-label="三文鱼">
            🍣
          </span>
          <strong>10</strong>
          <span>种风味搭配</span>
        </div>
      </section>

      <section className="intro" aria-label="网站简介">
        <div>
          <span>适合场景</span>
          <strong>早午餐 / 便当 / 晚餐 / 聚会</strong>
        </div>
        <div>
          <span>料理难度</span>
          <strong>从 5 分钟到 25 分钟</strong>
        </div>
        <div>
          <span>核心口味</span>
          <strong>鲜甜、油润、清爽、焦香</strong>
        </div>
      </section>

      <section id="ways" className="section">
        <div className="section__heading">
          <p className="eyebrow">Recipe Ideas</p>
          <h2>选择今天想吃的三文鱼</h2>
          <p>每张卡片都包含做法方向、预计时间和推荐搭配，方便快速决定菜单。</p>
        </div>

        <div className="way-grid">
          {salmonWays.map((way, index) => (
            <article className="way-card" key={way.title}>
              <div className="way-card__top">
                <span className="way-card__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="way-card__tag">{way.tag}</span>
              </div>
              <h3>{way.title}</h3>
              <p>{way.description}</p>
              <div className="way-card__meta">
                <span>{way.time}</span>
                <span>{way.pairing}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="tips" className="tips">
        <div>
          <p className="eyebrow">Cooking Notes</p>
          <h2>让三文鱼更好吃的关键</h2>
        </div>
        <ul>
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
