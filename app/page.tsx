const experiences = [
  {
    time: '大一下',
    title: '把高考志愿填报，变成更顺畅的服务流程',
    meta: '50 万粉丝教育区 UP 主团队 · 流程优化 / 群聊运营',
    body: '参与高考志愿填报服务，梳理用户从了解、咨询到填报的关键节点，同时维护群聊秩序与信息触达。第一次意识到：好的体验，往往来自对真实问题的耐心拆解。',
  },
  {
    time: '大一暑假',
    title: '第一次走进 FDE：让公众号工作流自动运转',
    meta: 'FDE 实习 · 公众号自动化工作流',
    body: '以 Forward Deployed Engineer 的方式贴近具体业务，参与公众号自动化工作流项目。从需求理解到流程落地，我开始学习如何在技术、业务和人的使用习惯之间做翻译。',
    href: 'https://github.com/sonnyboy061117-cmd/FDE',
  },
  {
    time: '08 / 2026',
    title: '第一次尝试 AIGC，进入 OPC 全国总决赛',
    meta: 'AIGC 实践 · OPC 全国总决赛',
    body: '从零开始接触 AIGC，并在第一次完整尝试中进入 OPC 全国总决赛。这次经历让我相信，比“准备好了再开始”更重要的，是尽快做出第一个能被看见、被反馈的版本。',
  },
  {
    time: '10 / 2026',
    title: '参加人生第一场黑客松',
    meta: 'Hackathon · 快速协作 / 原型验证',
    body: '在时间有限、信息不完整的环境里，与伙伴快速对齐问题、形成方案并完成交付。黑客松让我更确定，我享受和不同背景的人一起把想法变成现实。',
    href: 'https://github.com/sonnyboy061117-cmd/10.31Hackathon',
  },
  {
    time: '持续发生',
    title: '与 ZARA 导师 coffee chat',
    meta: '世界 500 强从业者交流 · 职业探索',
    body: '通过一次真诚的职业交流，理解大公司里的业务协作、成长路径与判断方式。对我而言，coffee chat 不是索取标准答案，而是主动连接更大的世界。',
  },
];

const projects = [
  {
    index: '01',
    title: 'FDE 公众号自动化工作流',
    type: '实习实践',
    body: '从真实业务需求出发，理解公众号内容与用户运营中的重复流程，并尝试用自动化方式降低沟通与执行成本。',
    href: 'https://github.com/sonnyboy061117-cmd/FDE',
  },
  {
    index: '02',
    title: 'FDE 九阶段全流程项目',
    type: '业务落地',
    body: '围绕保险首次报案材料分流，完成问题挖掘、现场调研、需求定义、方案设计、测试与交接的完整学习闭环。',
    href: 'https://github.com/sonnyboy061117-cmd/fde-interview-navigator1',
  },
  {
    index: '03',
    title: '订单变更影响核对台',
    type: '制造业 Demo',
    body: '将 ERP、MES、WMS 与 CRM 的版本差异整理成可核对的影响清单，帮助业务人员看清变化，并保留人工决策边界。',
    href: 'https://github.com/sonnyboy061117-cmd/huaheng-order-change-impact-demo',
  },
  {
    index: '04',
    title: '开源许可证合规报告',
    type: '开源实践',
    body: '使用 ScanCode Toolkit 扫描开源项目，保留结构化证据并输出许可证义务、风险判断与合规建议。',
    href: 'https://github.com/sonnyboy061117-cmd/open-source-license-compliance-report',
  },
];

export default function Home() {
  return (
    <main id="top">
      <nav className="nav shell" aria-label="主导航">
        <a className="wordmark" href="#top">YWT.</a>
        <div className="navLinks">
          <a href="#story">经历</a>
          <a href="#work">项目</a>
          <a href="#connect">连接</a>
        </div>
      </nav>

      <section className="hero shell">
        <div className="heroIntro">
          <p className="kicker">余文婷 · AI / FDE / 开源实践</p>
          <h1>连接<br />更多的人</h1>
        </div>
        <div className="heroSide">
          <p>我对人如何理解信息、如何协作、如何借助技术抵达彼此感兴趣。</p>
          <p>从教育内容运营到 FDE，从 AIGC 到黑客松，我正在真实项目里学习把问题讲清楚、把流程做顺、把想法落地。</p>
          <a className="textLink" href="#story">向下了解我 ↓</a>
        </div>
        <div className="heroFoot">
          <span>Based in Shanghai</span>
          <span>Open to people, ideas & collaboration</span>
          <span>2026</span>
        </div>
      </section>

      <section className="statement shell" aria-label="个人主张">
        <p>我不想只做一个“会使用工具的人”。</p>
        <p className="muted">我想理解人，理解业务，理解技术怎样真正进入现场。</p>
      </section>

      <section id="story" className="story shell">
        <header className="sectionHead">
          <p className="sectionNo">01</p>
          <div>
            <p className="kicker">MY PATH</p>
            <h2>每一次尝试，<br />都让我靠近真实世界一点。</h2>
          </div>
        </header>
        <div className="timeline">
          {experiences.map((item) => (
            <article className="timelineItem" key={item.time + item.title}>
              <p className="time">{item.time}</p>
              <div className="timelineCopy">
                <p className="meta">{item.meta}</p>
                <h3>{item.title}</h3>
                <p className="body">{item.body}</p>
                {item.href && <a className="textLink" href={item.href} target="_blank" rel="noreferrer">查看相关项目 ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="numbers shell" aria-label="经历数字">
        <div><strong>500K</strong><span>教育区 UP 主团队实践</span></div>
        <div><strong>01</strong><span>次 AIGC 尝试进入全国总决赛</span></div>
        <div><strong>01</strong><span>场人生第一场黑客松</span></div>
      </section>

      <section id="work" className="work shell">
        <header className="sectionHead">
          <p className="sectionNo">02</p>
          <div>
            <p className="kicker">SELECTED WORK</p>
            <h2>把经历，<br />沉淀成可以打开的作品。</h2>
          </div>
        </header>
        <div className="projectList">
          {projects.map((project) => (
            <a className="projectRow" href={project.href} target="_blank" rel="noreferrer" key={project.title}>
              <span className="projectIndex">{project.index}</span>
              <div>
                <p className="meta">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="body">{project.body}</p>
              </div>
              <span className="arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section id="connect" className="connect shell">
        <p className="sectionNo">03</p>
        <div className="connectMain">
          <p className="kicker">LET&apos;S CONNECT</p>
          <h2>目标不是认识<br />“更多账号”，<br />而是遇见更多真实的人。</h2>
          <p>如果你也在做 AI 产品、FDE、教育内容、社群或任何值得被认真解决的事，欢迎来交换想法。</p>
          <a className="connectButton" href="https://github.com/sonnyboy061117-cmd" target="_blank" rel="noreferrer">在 GitHub 找到我 ↗</a>
        </div>
      </section>

      <footer className="footer shell">
        <strong>余文婷 / YU WENTING</strong>
        <span>上海杉达学院 · 开源技术与应用软件专业</span>
        <span>© 2026</span>
      </footer>
    </main>
  );
}

