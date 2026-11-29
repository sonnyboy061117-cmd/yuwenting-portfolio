const experiences = [
  {
    time: '大一下',
    title: '在 50 万粉丝教育区 UP 主团队，第一次理解“用户体验”',
    meta: '高考志愿填报 · 流程优化 / 群聊运营',
    body: '参与高考志愿填报服务，观察学生和家长从了解信息、提出问题到完成填报的全过程。我做的不只是回复消息，也在思考哪些环节容易让人焦虑、哪些信息应该更早出现、群聊如何保持有效沟通。这段兼职让我第一次意识到，流程设计的终点不是“步骤完整”，而是让一个真实的人更安心地走完它。',
  },
  {
    time: '大一暑假',
    title: '走进 FDE：在业务现场与技术实现之间做翻译',
    meta: 'FDE 实习 · 公众号自动化工作流',
    body: '参与公众号自动化工作流项目，尝试把内容生产、发布和运营中的重复步骤整理成可以被自动执行的流程。比“用了什么工具”更重要的是先理解团队原本怎样工作、真正卡在哪里，再判断哪些部分适合自动化，哪些判断仍然应该留给人。',
    href: 'https://github.com/sonnyboy061117-cmd/FDE',
  },
  {
    time: '08 / 2026',
    title: '第一次尝试 AIGC，就进入 OPC 全国总决赛',
    meta: 'AIGC 实践 · OPC 全国总决赛',
    body: '这是我第一次完整使用 AIGC 做出作品。进入全国总决赛给我的最大鼓励，不是证明自己“已经会了”，而是让我确认：面对陌生领域，先开始、快速做出可反馈的版本，再在真实评价中修正，比等待完全准备好更有效。',
  },
  {
    time: '10 / 2026',
    title: '参加人生第一场黑客松，在有限时间里完成共同创造',
    meta: 'Hackathon · 快速协作 / 原型验证',
    body: '时间有限、信息不完整、队友背景不同，必须快速判断什么最值得做、怎样讲清楚方案、怎样让每个人发挥作用。黑客松让我发现，我享受的不只是完成一个产品，更是和不同的人建立共同语言，然后一起把抽象想法变成可以体验的东西。',
    href: 'https://github.com/sonnyboy061117-cmd/10.31Hackathon',
  },
  {
    time: '持续发生',
    title: '与 ZARA 导师 coffee chat，主动连接更大的世界',
    meta: '世界 500 强从业者交流 · 职业探索',
    body: '通过一次真诚的职业交流，我开始了解成熟企业中的业务协作、个人成长和判断方式。对我而言，coffee chat 不是向别人索取一套标准答案，而是带着自己的问题，与不同经历的人交换视角，也让自己看见原本看不见的可能性。',
  },
];

const projects = [
  {
    index: '01',
    title: 'FDE 公众号自动化工作流',
    type: '实习实践 / 自动化',
    body: '围绕公众号内容与运营流程，识别重复工作、信息断点和人工判断边界。这个项目训练我从真实工作方式出发，而不是先拿技术寻找使用场景。',
    takeaway: '关键词：需求理解、流程拆解、自动化边界',
    href: 'https://github.com/sonnyboy061117-cmd/FDE',
  },
  {
    index: '02',
    title: 'FDE 九阶段全流程项目',
    type: '业务落地 / AI 产品',
    body: '围绕保险首次报案材料分流，从业务挖掘、现场调研和需求定义，一直做到方案设计、构建测试、客户试点与上线交接。项目强调证据、边界与可验收，而不是只展示一个好看的 Demo。',
    takeaway: '关键词：现场调研、需求定义、人机协同、交付闭环',
    href: 'https://github.com/sonnyboy061117-cmd/fde-interview-navigator1',
  },
  {
    index: '03',
    title: '制造业订单变更影响核对台',
    type: '制造业 / 业务 Demo',
    body: '把 ERP、MES、WMS 与 CRM 中的订单版本差异整理成可核对的影响清单，帮助业务人员看见一次变更会触达哪些系统和角色。工具只负责整理与提示，关键确认仍然留给人。',
    takeaway: '关键词：跨系统信息、影响分析、人工确认边界',
    href: 'https://github.com/sonnyboy061117-cmd/huaheng-order-change-impact-demo',
  },
  {
    index: '04',
    title: '企业 AI 报销助手报价与 ROI',
    type: '商业分析 / 企业 AI',
    body: '从人天、模型调用、部署和运维成本推导项目报价，再从客户节省的人工时间和业务收益估算回本周期。它让我开始把“产品能不能做”继续追问为“客户为什么值得买”。',
    takeaway: '关键词：成本结构、产品定价、客户价值、ROI',
    href: 'https://github.com/sonnyboy061117-cmd/enterprise-ai-pricing-roi',
  },
  {
    index: '05',
    title: '开源许可证合规报告',
    type: '开源治理 / 合规',
    body: '使用 ScanCode Toolkit 扫描 Apache Commons Lang，保存结构化证据，并梳理许可证义务、潜在风险与企业使用建议。开源不只是免费获取代码，也意味着理解规则并对使用方式负责。',
    takeaway: '关键词：ScanCode、许可证义务、证据链、风险判断',
    href: 'https://github.com/sonnyboy061117-cmd/open-source-license-compliance-report',
  },
  {
    index: '06',
    title: 'CANN 向量加法学习项目',
    type: '昇腾生态 / 学习项目',
    body: '以向量加法理解 Global Memory、Local Memory、DataCopy、Tiling 和 Ascend C 计算流程，并用 NumPy 参考实现和自动测试验证正确性。仓库诚实说明设备环境边界，不把学习代码包装成虚构的参赛结果。',
    takeaway: '关键词：CANN、Ascend C、可复现测试、学习边界',
    href: 'https://github.com/sonnyboy061117-cmd/cann-vector-add-learning-demo',
  },
];

const beliefs = [
  {
    number: '01',
    title: '先理解问题，再选择工具',
    body: '我不想因为会使用某个模型或框架，就把所有问题都变成技术问题。真正有效的方案，应该从用户、流程和业务现场开始。',
  },
  {
    number: '02',
    title: '让人保留最终判断',
    body: '自动化适合整理、提醒和减少重复劳动，但高风险判断不应该因为“可以自动”就被轻易交出去。我的项目会尽量写清人机边界。',
  },
  {
    number: '03',
    title: '作品应该能被别人理解',
    body: '一个只有作者能运行的项目还不是完整作品。我重视 README、过程记录、测试、证据和验收入口，因为它们决定别人能否继续使用和讨论。',
  },
  {
    number: '04',
    title: '通过共同做事建立连接',
    body: '我想认识的不是更多账号，而是更多有真实问题、愿意交换观点、愿意一起行动的人。连接不是目的本身，共同创造才是。',
  },
];

export default function Home() {
  return (
    <main id="top">
      <nav className="nav shell" aria-label="主导航">
        <a className="wordmark" href="#top">YWT.</a>
        <div className="navLinks">
          <a href="#about">关于</a>
          <a href="#story">经历</a>
          <a href="#work">作品</a>
          <a href="#ideas">想法</a>
          <a href="#connect">连接</a>
        </div>
      </nav>

      <section className="hero shell">
        <div className="heroIntro">
          <p className="kicker">余文婷 · AI / FDE / 开源实践</p>
          <h1>连接<br />更多的人</h1>
        </div>
        <div className="heroSide">
          <p className="heroLead">我对人如何理解信息、如何协作，以及技术如何真正进入生活和业务现场感兴趣。</p>
          <p>从高考志愿填报流程优化与社群运营，到 FDE 实习、AIGC 全国总决赛和第一次黑客松，我正在一段段真实经历里形成自己的答案。</p>
          <a className="textLink" href="#about">继续认识我 ↓</a>
        </div>
        <div className="heroFoot">
          <span>Based in Shanghai</span>
          <span>Open to people, ideas & collaboration</span>
          <span>2026</span>
        </div>
      </section>

      <section id="about" className="about shell">
        <p className="sectionNo">00 / ABOUT</p>
        <div className="aboutContent">
          <h2>我是余文婷。<br />我还在很早的起点，<br />但已经开始主动走进现场。</h2>
          <div className="aboutColumns">
            <p>我就读于上海杉达学院开源技术与应用软件专业。相比只在课堂里记住概念，我更喜欢通过一个具体问题开始：一个填报流程为什么让人焦虑？一个公众号团队哪里存在重复劳动？一份订单发生变化时，哪些角色会受到影响？</p>
            <p>这些问题把我带向 AI 产品、FDE、业务分析、自动化与开源实践。我并不把自己限定成某一种岗位，而是在训练一种能力：进入陌生场景，听懂不同人的语言，找到真正值得解决的问题，再把方案做成可以验证、可以讨论的东西。</p>
            <p>我的长期目标是连接更多的人。不是简单扩大社交数量，而是认识来自不同领域、拥有真实经验和问题的人，通过交流与共同做事，不断拓宽自己理解世界的边界。</p>
          </div>
        </div>
      </section>

      <section className="statement shell" aria-label="个人主张">
        <p>我不想只做一个“会使用工具的人”。</p>
        <p className="muted">我想理解人，理解业务，也理解技术怎样真正进入现场。</p>
      </section>

      <section id="story" className="story shell">
        <header className="sectionHead">
          <p className="sectionNo">01 / EXPERIENCE</p>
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
        <div><strong>06</strong><span>个持续公开的代表项目</span></div>
      </section>

      <section id="work" className="work shell">
        <header className="sectionHead">
          <p className="sectionNo">02 / WORK</p>
          <div>
            <p className="kicker">SELECTED WORK</p>
            <h2>把经历，<br />沉淀成可以打开的作品。</h2>
            <p className="sectionIntro">这些项目不只呈现结果，也尽量保留问题从哪里来、为什么这样判断、哪些边界不能越过，以及别人如何复现和验收。</p>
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
                <p className="takeaway">{project.takeaway}</p>
              </div>
              <span className="arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section id="ideas" className="ideas shell">
        <header className="sectionHead">
          <p className="sectionNo">03 / IDEAS</p>
          <div>
            <p className="kicker">WHAT I BELIEVE</p>
            <h2>我正在形成的<br />四个判断。</h2>
          </div>
        </header>
        <div className="beliefGrid">
          {beliefs.map((belief) => (
            <article className="belief" key={belief.number}>
              <span>{belief.number}</span>
              <h3>{belief.title}</h3>
              <p>{belief.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="connect" className="connect shell">
        <p className="sectionNo">04 / CONNECT</p>
        <div className="connectMain">
          <p className="kicker">LET&apos;S CONNECT</p>
          <h2>目标不是认识<br />更多账号，<br />而是遇见更多真实的人。</h2>
          <p>如果你在做 AI 产品、FDE、教育内容、社群、开源项目，或者正在认真解决一个还没有标准答案的问题，欢迎来交换想法。也许一次对话，就是下一次共同创造的开始。</p>
          <div className="connectActions">
            <a className="connectButton" href="https://github.com/sonnyboy061117-cmd" target="_blank" rel="noreferrer">在 GitHub 找到我 ↗</a>
            <a className="textLink" href="#top">回到顶部 ↑</a>
          </div>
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

