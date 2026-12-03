const assistantTitles = [
  "【第1篇】超级助理：一个可以同时操盘8个项目的新型职业模型",
  "【第2篇】我如何用“超级助理模型”操盘多个社群项目：从活动、咨询到供给协同",
  "【第3篇】一场试饮会，是如何被我设计成一个“IP孵化工具”的？",
  "【第4篇】项目合伙人难带？我用“任务卡+角色剧本”解决分歧",
  "【第5篇】我没有团队，却运营着一支高效执行网：超级助理的“云协作方法”",
  "【第6篇】我如何用一套知识OS，构建自己的“个人助理式大脑”？",
  "【第7篇】超级助理的一周，是怎么安排的？任务节奏 × 内容节奏 × 能量节奏全公开",
  "【第8篇】超级助理不靠热情活着，而是靠系统生存",
  "【第9篇】如何打造一款属于你的“超级助理产品”？服务×流程×界面三合一",
  "【第10篇】如何用超级助理模型打造一套“标准产品菜单”？5种打法快速形成产品矩阵",
  "【第11篇】超级助理如何打造“低成本试用场”？从小饭桌、共创会到试饮局的引流转化模型",
  "【第12篇】超级助理的内容系统：如何稳定输出高质量内容而不耗尽自己？",
  "【第13篇】超级助理的私域模型：不打扰、不追着卖，却能稳定成交的关系通路",
  "【第14篇】超级助理的终极模型：如何构建一个“结构驱动型商业系统”？",
  "路线图：超级助理 2.0 四大进阶专题概览",
  "超级助理 × AI：如何打造一位结构型AI助理？",
  "超级助理 × 零成本组织：如何让项目“自动发生”？",
  "超级助理 × 联名模型：如何用一套系统协同多个主理人？",
  "超级助理 × 授权体系：如何复制并授权自己的操作系统？",
  "超级助理 3.0｜模块化事业体雏形：如何从“一个操盘手”变成“一个可复制的事业单元”？",
  "超级助理事业体 × 收入模型设计：结构驱动的多流变现系统",
  "超级助理 × 合伙人制度设计：用角色剧本 + 节奏系统吸引并协同协作者",
  "超级助理授权产品包打包指南：如何把系统变成一个可销售的结构工具？",
  "超级助理 × 城市分舵 / 行业工作室建设指南：如何落地你的系统型事业体？"
];

const columns = [
  {
    id: 'philosophy', path: 'journal/#philosophy',
    zh: ['汉克读哲学','从《倦怠社会》到《把自己作为方法》，带着日常生活里的疑问，沿书架读进哲学。','浏览哲学书架'],
    en: ['Hank Reads Philosophy','Explore questions from everyday life through books including The Burnout Society and Self as Method.','Browse the bookshelves']
  },
  {
    id: 'assistant-os', path: 'journal/assistant-os/',
    zh: ['超级助理 OS','汉克在小报童「超级助理工作室」发表的 24 篇原文，从多项目操盘到授权与城市分舵。','阅读系列文章'],
    en: ['Super Assistant OS','24 original Chinese essays by Hank on managing projects, organizing collaborators and licensing a working system.','Browse the series']
  },
  {
    id: 'ai-native-organization', path: 'journal/ai-native-organization/',
    zh: ['AI 原生组织','当团队里既有同事也有智能体，谁定目标、谁执行、谁验收？从一个项目看人机分工。','阅读组织笔记'],
    en: ['AI-Native Organizations','Who sets the goal, does the work and signs off when people and agents share a project?','Read the organization notes'],
    notes: {
      zh: [
        ['让目标和权限同时落到人','以客户周报为例，项目负责人决定读者是谁、哪些指标值得解释、什么时候发送。智能体可以读取获准使用的项目记录并起草，负责人保留对外发布的决定权。'],
        ['按交付物划分角色','资料助理汇总本周变化并标出来源，分析助理解释偏差，编辑助理整理成稿。每次交接都带上输入、输出和未解决的问题，让下一位接手者知道该查哪里。'],
        ['用验收结果改进协作','负责人逐项核对数字、出处与客户承诺。遇到反复出现的错误，把检查项写回下一期周报模板，并明确由哪个角色在交接前完成。']
      ],
      en: [
        ['Assign ownership and permissions','For a client update, the project lead chooses the audience, metrics and delivery date. Agents can read approved records and draft the update. The lead decides when it goes out.'],
        ['Define roles by what they deliver','A research agent collects changes and sources, an analyst explains deviations, and an editor assembles the draft. Each handoff includes inputs, outputs and unresolved questions.'],
        ['Feed review findings back into the process','The owner checks figures, sources and commitments. When an error repeats, add a check to the next reporting template and assign it to a role before handoff.']
      ]
    }
  }
];

export function columnSection(c) {
  const cards=columns.map(column=>{
    const [title,description,action]=column[c.lang];
    return `<a class="column-card" href="${c.url(column.path)}"><h3>${title}</h3><p>${description}</p><span>${action} <i aria-hidden="true">↗</i></span></a>`;
  }).join('');
  return `<section class="section" id="about"><div class="wrap"><div class="section-heading"><h2>${c.t('nav.about')}</h2></div><div class="column-grid">${cards}</div><div class="inline-links">${c.link('work16/',c.t('nav.research'))}</div></div></section>`;
}

export function columnTitle(id,lang) {
  return columns.find(column=>column.id===id)[lang][0];
}

export function columnArticle(c,id) {
  const column=columns.find(item=>item.id===id);
  const [name,intro]=column[c.lang];
  if (id === 'assistant-os') {
    const zh = c.lang === 'zh';
    const sections = [[0,14,zh?'基础篇':'Foundations'],[14,19,zh?'2.0 进阶专题':'2.0 · Advanced topics'],[19,24,zh?'3.0 事业体':'3.0 · Building a business']];
    const groups = sections.map(([start,end,label]) => {
      const links = assistantTitles.slice(start,end).map((title,i) => {
        const number = String(start+i+1).padStart(2,'0');
        return `<li><a href="${c.url('journal/assistant-os/'+number+'/')}">${title}</a></li>`;
      }).join('');
      return `<section><h2>${label}</h2><ol class="series-list" start="${start+1}">${links}</ol></section>`;
    }).join('');
    return `<main class="section" id="main"><article class="wrap column-article"><a class="text-link" href="${c.url('#about')}">${zh?'返回个人专栏':'Back to Personal Column'}</a><h1>${name}</h1><p class="column-intro">${intro}</p>${groups}</article></main>`;
  }
  return `<main class="section" id="main"><article class="wrap column-article"><a class="text-link" href="${c.url('#about')}">${c.lang==='zh'?'返回个人专栏':'Back to Personal Column'}</a><h1>${name}</h1><p class="column-intro">${intro}</p>${column.notes[c.lang].map(([title,body])=>`<section><h2>${title}</h2><p>${body}</p></section>`).join('')}</article></main>`;
}
