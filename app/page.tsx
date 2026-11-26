const projects = [
  { label: 'FDE 实训', title: '卡尔德保险九阶段全流程项目', summary: '围绕首次报案材料分流，完成业务挖掘、现场调研、方案设计、测试评估和上线交接的完整学习闭环。', href: 'https://github.com/sonnyboy061117-cmd/fde-interview-navigator1', tone: 'navy' },
  { label: '制造业 Demo', title: '订单变更影响核对台', summary: '把 ERP、MES、WMS 与 CRM 的版本差异整理成只读影响清单，明确人工确认边界。', href: 'https://github.com/sonnyboy061117-cmd/huaheng-order-change-impact-demo', tone: 'teal' },
  { label: '开源合规', title: 'Apache Commons Lang 许可证扫描', summary: '使用 ScanCode Toolkit 完成 735 个文件的扫描，保留结构化证据并输出合规分析报告。', href: 'https://github.com/sonnyboy061117-cmd/open-source-license-compliance-report', tone: 'gold' },
  { label: '企业报价', title: 'AI 报销助手报价与 ROI', summary: '从人天、Token、部署和运维成本推导首年报价，并完成客户收益与回本周期测算。', href: 'https://github.com/sonnyboy061117-cmd/enterprise-ai-pricing-roi', tone: 'paper' },
];
const skills = ['AI 产品原型', '前端页面实现', '业务需求分析', '技术文档', '开源合规', '成本与 ROI 测算'];
export default function Home() {
  return <main>
    <nav className="nav shell" aria-label="主导航"><a className="brand" href="#top" aria-label="返回首页">YW</a><div className="navLinks"><a href="#about">关于我</a><a href="#projects">项目</a><a href="https://github.com/sonnyboy061117-cmd" target="_blank" rel="noreferrer">GitHub</a></div></nav>
    <section id="top" className="hero shell"><div className="heroCopy"><p className="eyebrow">上海杉达学院 · 开源技术与应用软件专业</p><h1>余文婷</h1><p className="lead">我关注 AI 产品、业务问题拆解与可验证的开源实践，用清晰的文档和可运行的原型把想法落到实处。</p><div className="actions"><a className="primary" href="#projects">查看项目</a><a className="secondary" href="https://github.com/sonnyboy061117-cmd" target="_blank" rel="noreferrer">访问 GitHub</a></div></div><div className="heroMark" aria-hidden="true"><span>YU</span><span>WEN</span><span>TING</span></div></section>
    <section id="about" className="about shell"><div><p className="sectionIndex">01 / PROFILE</p><h2>在项目里学习，也把学习整理成作品</h2></div><div className="aboutBody"><p>目前的作品覆盖 FDE 场景分析、制造业业务 Demo、开源许可证合规和企业 AI 报价。每个项目都保留问题边界、实现过程与验收材料，方便他人理解和复核。</p><div className="skills" aria-label="技能方向">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></section>
    <section id="projects" className="projects shell"><div className="sectionHead"><div><p className="sectionIndex">02 / SELECTED WORK</p><h2>代表项目</h2></div><p>所有项目均可在 GitHub 公开查看</p></div><div className="projectGrid">{projects.map((project,index)=><a className={'projectCard '+project.tone} href={project.href} target="_blank" rel="noreferrer" key={project.title}><div className="cardTop"><span>{project.label}</span><span>0{index+1}</span></div><div><h3>{project.title}</h3><p>{project.summary}</p></div><span className="cardLink">打开项目 ↗</span></a>)}</div></section>
    <section className="course shell"><p className="sectionIndex">03 / NOW</p><div><h2>2026 秋季学习重点</h2><p>持续完善开源项目文档、协作记录与发布材料，同时学习昇腾 CANN 算子开发基础。</p></div><a href="https://github.com/sonnyboy061117-cmd" target="_blank" rel="noreferrer">查看学习记录</a></section>
    <footer className="footer shell"><div><strong>余文婷</strong><span>班级 f250118</span></div><p>Personal portfolio · 2026</p></footer>
  </main>;
}

