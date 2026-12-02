/**
 * Interactive Controller for Zeying Gong's Personal Homepage
 * - Bilingual EN / 中 switcher (default EN, supports ?lang=zh, switches EN/ZH Resume PDF & TrackWAM link)
 * - Publication category filter pills
 * - Light / Dark theme toggle
 */
(function () {
  const LANG_KEY = "zeying-home-lang";
  const THEME_KEY = "zeying-home-theme";
  let currentLang = "en";

  const PAGE_TITLE = {
    en: "Zeying Gong",
    zh: "龚泽颖 (Zeying Gong)"
  };

  const TEXT_EN_TO_ZH = {
    "2022–Present": "2022–至今",
    "Finalist": "决赛入围（Finalist）",
    "IROS 2025 InternUtopia VLN Challenge": "IROS 2025 InternUtopia VLN 国际挑战赛",
    "Top 5 · Shanghai AI Lab": "全球前五 · 上海人工智能实验室",
    "Full Postgraduate Fellowship": "博士及硕士全额奖学金",
    "HKUST (Guangzhou)": "香港科技大学（广州）",
    "Ph.D. & M.Phil. Full Studentship": "博硕全程全额资助",
    "Investors' Choice Award": "最受投资人青睐奖",
    "HKUST INNOTECH": "港科大科创嘉年华（INNOTECH）",
    "Autonomous Retail Robot (Jacobi.ai)": "自主零售补货机器人（雅可比机器人）",
    "Outstanding Individual Award": "优秀个人奖",
    "Service Breakthrough Award": "服务新赛道突破奖",
    "Huawei (Jiangxi Office)": "华为（江西代表处）",
    "Individual Performance Recognition": "个人年度卓越贡献表彰",
    "Team Award · 4G/5G Network Delivery": "团队荣誉 · 4G/5G 网络交付"
  };

  const LINK_LABEL_ZH = [
    [" Paper", " 论文"],
    [" Home", " 主页"],
    [" Code", " 代码"],
    [" Dataset", " 数据集"],
    [" Challenge", " 竞赛主页"],
    [" Patent", " 专利"]
  ];

  const PAPER_DESC_ZH = {
    trackwam: "提出 367M 具身视觉跟踪世界-动作模型，融合空间感知监督与未来条件化流匹配，宇树 Go2 机载推理 100.2 ms。",
    revolvevln: "提出动态演进第一视角记忆框架，通过流式空间表征持续更新场景记忆，支持长程视觉-语言导航。",
    roadinfra: "围绕功能导向系统综述自动驾驶道路基础设施感知，统一几何结构、功能空间与交通规则三类表征。",
    georeader: "提出隐式几何学习框架，为视觉-语言模型注入结构化 3D 空间先验，提升三维空间推理能力。",
    "look-before-you-move": "面向开放世界移动操作的智能体接口对齐监督框架，协同主动视觉采集与高层操作技能。",
    aecnav: "提出主动证据整合框架，降低零样本开放词汇目标导航决策延迟并提升未知场景目标定位精度。",
    sparkvln: "提出双系统动态 VLN 框架，将慢思考 VLM 隐状态逐 Token 流式注入快速流匹配规划器。",
    futurenav: "面向 VLN 的 4B 统一世界-动作模型，联合优化动作策略、正/逆动力学与未来预测，支持宇树 Go2 部署。",
    isarc2026: "面向室内施工现场巡检的 BIM 引导两阶段视觉-语言导航框架，赋能四足机器人跨楼层自主巡检。",
    affordancevla: "通过结构化可供性（Affordance）预测连接视觉、语言与动作控制的统一 VLA 操作框架。",
    ts1m: "构建百万级 454 类交通标志数据集 TS-1M 及诊断性基准，覆盖 CNN/ViT/VLM 评测与实车验证。",
    navthinker: "提出面向社交导航的动作条件世界模型，融合隐式未来推演与轨迹规划，并在宇树 Go2 上实机验证。",
    flux: "基于 Rectified Flow 与 GRPO 的统一导航策略，零样本部署于人形、四足与轮足多形态机器人。",
    ascent: "结合 VLM 与 LLM 的零样本多楼层目标导航框架，通过由粗到细探索完成宇树 Go2 跨楼层实机验证。",
    robosense: "大规模国际机器人感知与导航挑战赛，于 IROS 2025 联合组织并主办 Track 2 社交导航赛道。",
    vla_survey: "系统综述自动驾驶视觉-语言-动作（VLA）模型的方法演进、基准评测与未来研究方向。",
    socialnav_map: "融合行人轨迹预测的动态占据栅格建图框架，实现拥挤人群下的零样本社交导航。",
    bump: "融合几何特征与模型不确定度的边界感知主动学习框架，提升稀疏监督点云语义分割精度。",
    sd_ovon: "面向动态室内场景开放词汇目标导航的语义感知数据集与基准生成流水线。",
    falcon: "面向人群环境的未来感知社交导航框架，通过预测行人轨迹主动规划无碰撞路径。",
    patchmixer: "面向长期时间序列预测的高效纯卷积架构，获社区广泛采用（<strong>引用超 160 次</strong>）。",
    postrainbench: "面向降水预报构建的综合性基准数据集与时空预测模型，推进气象预测研究。",
    isar: "面向无人机集群系统的电磁散射计算建模与多机协同工程应用研究。"
  };

  const BLOCK_ZH = [
    ["#nav-brand", "龚泽颖"],
    ["#nav-about", "简介"],
    ["#nav-news", "动态"],
    ["#nav-highlights", "演示"],
    ["#nav-pubs", "论文"],
    ["#nav-exp", "经历"],
    ["#nav-awards", "服务与荣誉"],

    ["#bio-name", "龚泽颖"],
    ["#bio-alt-name", "Zeying Gong"],
    ["#bio-role", "人工智能方向三年级博士研究生 · 香港科技大学（广州）"],
    ["#bio-p1", '我是<a class="org-inline" href="https://www.hkust-gz.edu.cn/" target="_blank" rel="noopener noreferrer"><img class="inline-org-logo" src="img/logos/hkustgz.png?v=2" alt="">香港科技大学（广州）</a>人工智能方向三年级博士研究生，主导师为 <a href="https://junweiliang.me/" target="_blank" rel="noopener noreferrer">梁俊卫教授</a>，副导师为 <a href="https://www.yingcong.me/" target="_blank" rel="noopener noreferrer">陈颖聪教授</a>（硕士期间副导师为 <a href="https://personal.hkust-gz.edu.cn/lqyang/" target="_blank" rel="noopener noreferrer">杨柳青教授</a>）。我的研究聚焦于通用具身智能，重点关注 VLA 与 WAM，并正深入探索面向自主推理与物理交互的智能体具身系统（Agentic Embodied Systems）；研究强调跨任务与跨本体的泛化能力，并在多种真实机器人平台上进行实机验证。'],
    ["#bio-p2", '我曾在<a class="org-inline" href="https://www.mondorobotics.com/" target="_blank" rel="noopener noreferrer"><img class="inline-org-logo" src="img/logos/mondo_mark.png?v=2" alt="">妙动科技</a>、<a class="org-inline" href="https://www.xiaomiev.com/" target="_blank" rel="noopener noreferrer"><img class="inline-org-logo" src="img/logos/xiaomi_mark.png?v=2" alt="">小米汽车</a>、<a class="org-inline" href="https://om-ai.com/" target="_blank" rel="noopener noreferrer"><img class="inline-org-logo" src="img/logos/omai_mark.png?v=2" alt="">联汇科技</a>与<a class="org-inline" href="https://jacobi.ai/" target="_blank" rel="noopener noreferrer"><img class="inline-org-logo" src="img/logos/jacobi.png?v=3" alt="">雅可比机器人</a>开展具身智能研究；此前曾在<a class="org-inline" href="https://www.huawei.com/" target="_blank" rel="noopener noreferrer"><img class="inline-org-logo" src="img/logos/huawei_mark.png?v=2" alt="">华为</a>担任 5G 网络工程师，作为技术骨干负责江西省高铁 4G/5G 基站交付。本科毕业于<a class="org-inline" href="https://www.sysu.edu.cn/" target="_blank" rel="noopener noreferrer"><img class="inline-org-logo" src="img/logos/sysu.png?v=2" alt="">中山大学</a>电子信息科学与技术专业，导师为 <a href="https://sece.sysu.edu.cn/szll/js/zngz/1408949.htm" target="_blank" rel="noopener noreferrer">饶彬教授</a>。'],
    ["#interest-tags", '<span class="interest-tag">具身智能</span><span class="interest-tag">智能体机器人</span><span class="interest-tag">世界-动作模型</span>'],
    ["#link-resume", '<i class="fas fa-file-lines"></i> 个人简历'],
    ["#link-scholar", '<i class="fas fa-graduation-cap"></i> 谷歌学术'],
    ["#link-github", '<i class="fab fa-github"></i> GitHub'],
    ["#link-email", '<i class="fas fa-envelope"></i> 邮箱'],

    ["#heading-news", "最新动态"],
    ["#news-corl26", '🎉 一篇论文被 <strong>CoRL 2026</strong> 录用。<a class="inline-pill" href="https://openreview.net/forum?id=4M7C3PsA78#discussion" target="_blank" rel="noopener noreferrer"><i class="fas fa-file"></i> AIDA-OWMM</a>'],
    ["#news-iros26", '🚀 两篇论文被 <strong>IROS 2026</strong> 录用。<a class="inline-pill" href="https://zeying-gong.github.io/projects/flux/" target="_blank" rel="noopener noreferrer"><i class="fas fa-home"></i> FLUX</a><a class="inline-pill" href="https://hutslib.github.io/NavThinker.dc.html" target="_blank" rel="noopener noreferrer"><i class="fas fa-home"></i> NavThinker</a>'],
    ["#news-ral26", '🎉 一篇论文被 <strong>RA-L 2026</strong> 录用。<a class="inline-pill" href="https://zeying-gong.github.io/projects/ascent/" target="_blank" rel="noopener noreferrer"><i class="fas fa-home"></i> ASCENT</a><a class="inline-pill" href="https://mp.weixin.qq.com/s/kg4c9H_tS-I4xoJaOW-dXg" target="_blank" rel="noopener noreferrer"><i class="fas fa-newspaper"></i> 视觉语言导航</a>'],

    ["#heading-highlights", "精选机器人演示"],
    ["#subtitle-highlights", "覆盖四足、人形与轮足多形态平台的真机部署与大规模仿真评测"],
    ["#demo-label-real", '<i class="fas fa-robot"></i> 真机实测（Real-World）'],
    ["#demo-label-sim", '<i class="fas fa-cubes"></i> 仿真评测（Simulation）'],
    ["#hl-desc-1", "367M 具身视觉跟踪世界-动作模型，人群/步道/室内场景 100.2 ms 机载实测。"],
    ["#hl-desc-2", "4B 统一世界-动作导航模型，在真实办公场景执行长程语言导航指令。"],
    ["#hl-desc-3", "Rectified Flow + GRPO 统一策略，零样本部署于宇树 G1 人形、Go2 四足与 Go2-W 轮足。"],
    ["#sim-badge-1", "Habitat & Isaac Sim · 具身跟踪"],
    ["#sim-desc-1", "覆盖 EVT-Bench（STT/DT/AT）与 ForkTrack-Bench（STT/DT/BFT）全场景具身视觉跟踪仿真。"],
    ["#sim-badge-2", "Habitat · 视觉语言导航"],
    ["#sim-desc-2", "连续环境 R2R/RxR 视觉-语言导航的第一视角观测与俯视轨迹推演。"],
    ["#sim-badge-3", "Habitat · 社交导航"],
    ["#sim-desc-3", "Social-HM3D/MP3D 拥挤人群环境中预测行人意图的无碰撞社交导航仿真。"],

    ["#heading-pubs", "论文发表"],
    ["#pub-intro-1", "我的研究致力于打造能够在复杂物理环境中理解、推理并行动的<b>通用具身智能体</b>，核心探索<b>面向泛化机器人导航的 VLA 与 WAM</b>，注重跨任务与跨本体的泛化能力；目前正进一步探索<b>面向具身推理与物理交互的智能体范式</b>，将这些能力拓展至移动操作与全身自主交互。"],
    ["#pub-intro-2", "以下按时间倒序列出我的论文工作（* 共同第一作者，<sup>&dagger;</sup> 通讯作者）；浅蓝高亮条目为代表性工作。"],

    ["#heading-exp", "经历与教育"],
    ["#sub-exp", '<i class="fas fa-briefcase"></i> 科研与产业经历'],
    ["#sub-edu", '<i class="fas fa-graduation-cap"></i> 教育背景'],
    ["#exp-mondo", '<div class="timeline-top"><span class="timeline-org">妙动科技（Mondo Robotics）</span><span class="timeline-period">2026.08 – 至今</span></div><div class="timeline-role">算法实习生 <span class="timeline-loc"><i class="fas fa-location-dot" aria-hidden="true"></i>中国深圳</span></div><ul class="timeline-bullets"><li><strong>人形全身移动操作：</strong>研发基于全身运控编码的 Loco-Manipulation 统一世界-语言-动作框架，统一多模态导航与操作控制。</li><li><strong>Agentic 人形自主交互：</strong>融合语言目标、环境感知与物理反馈，实现全身技能自主规划、组合执行与失败恢复。</li></ul>'],
    ["#exp-xiaomi", '<div class="timeline-top"><span class="timeline-org">小米汽车（Xiaomi EV）</span><span class="timeline-period">2026.05 – 2026.08</span></div><div class="timeline-role">算法实习生 <span class="timeline-loc"><i class="fas fa-location-dot" aria-hidden="true"></i>中国北京</span></div><ul class="timeline-bullets"><li><strong>具身导航大模型（FutureNav）：</strong>联合优化动作策略、正/逆动力学与未来视觉状态预测，显式建模动作与空间演化。</li><li><strong>大模型分布式训练与部署：</strong>基于 128 卡 PPU 集群与 DeepSpeed ZeRO-2 训练 4B 模型，取得 R2R/RxR SOTA 并部署于宇树 Go2。</li></ul>'],
    ["#exp-omai", '<div class="timeline-top"><span class="timeline-org">联汇科技（Om AI Research）</span><span class="timeline-period">2025.05 – 2025.12</span></div><div class="timeline-role">算法实习生 <span class="timeline-loc"><i class="fas fa-location-dot" aria-hidden="true"></i>中国杭州</span></div><ul class="timeline-bullets"><li><strong>场馆导览机器人与视觉跟踪：</strong>基于 Qwen2.5-VL 构建实时视觉-语音导览规划器，并开展 TrackWAM 具身视觉跟踪研究。</li><li><strong>人形自主导航系统：</strong>在 ROS 2 下集成 FAST-LIO2 实现宇树 G1 动态避障与点位导航，紧急制动 ≥90%、自主导航 ≥95%。</li></ul>'],
    ["#exp-jacobi", '<div class="timeline-top"><span class="timeline-org">雅可比机器人（Jacobi.ai）</span><span class="timeline-period">2023.05 – 2023.11</span></div><div class="timeline-role">算法实习生 <span class="timeline-loc"><i class="fas fa-location-dot" aria-hidden="true"></i>中国广州</span></div><ul class="timeline-bullets"><li><strong>商超补货机器人研发：</strong>面向零售场景微调 YOLO 商品检测并集成 ROS 室内 SLAM，实现自主避障、目标识别与货架补货。</li><li><strong>大模型具身交互：</strong>基于 LangChain 构建本地知识库交互方案，实机单步准确度 ≥70%、多步约 40%。</li></ul>'],
    ["#exp-huawei", '<div class="timeline-top"><span class="timeline-org">华为（Huawei）</span><span class="timeline-period">2021.08 – 2022.10</span></div><div class="timeline-role">5G 网络工程师 <span class="timeline-loc"><i class="fas fa-location-dot" aria-hidden="true"></i>江西南昌 &amp; 广东东莞</span></div><ul class="timeline-bullets"><li><strong>高铁 4G/5G 网络交付优化：</strong>建立江西省及高铁沿线端到端性能监控体系，助力江西 5G 规模增速居全国第一。</li><li><strong>前沿硬件仿真与现网落地：</strong>对接地区部研发主导 MetaAAU 及 700M 超远覆盖天线性能对标与实测，促成首次商用签单。</li></ul>'],
    ["#edu-phd-head", '<div class="timeline-org">香港科技大学（广州）</div><div class="timeline-period">2024.09 – 至今</div>'],
    ["#edu-phd-body", '<div class="timeline-role">人工智能 · 博士研究生</div><p class="timeline-note">主导师：梁俊卫教授；副导师：陈颖聪教授。</p>'],
    ["#edu-mphil-head", '<div class="timeline-org">香港科技大学（广州）</div><div class="timeline-period">2022.09 – 2024.07</div>'],
    ["#edu-mphil-body", '<div class="timeline-role">人工智能 · 硕士研究生</div><p class="timeline-note">主导师：梁俊卫教授；副导师：杨柳青教授。</p>'],
    ["#edu-bs-head", '<div class="timeline-org">中山大学</div><div class="timeline-period">2017.09 – 2021.07</div>'],
    ["#edu-bs-body", '<div class="timeline-role">电子信息科学与技术 · 工学学士</div><p class="timeline-note">导师：饶彬教授。</p>'],

    ["#heading-awards", "学术服务与荣誉"],
    ["#sub-service", '<i class="fas fa-award"></i> 学术服务与专利'],
    ["#service-card", '<div class="service-row"><span class="service-label"><i class="fas fa-sitemap"></i> 国际赛事联合组织</span><div class="service-val"><a href="https://robosense2025.github.io/track2" target="_blank" rel="noopener noreferrer"><strong>IROS 2025 RoboSense Challenge</strong></a> — Track 2（社交导航赛道）联合组织者</div></div><div class="service-row"><span class="service-label"><i class="fas fa-magnifying-glass"></i> 顶会与顶刊审稿人</span><div class="service-val"><span class="venue-chips"><span class="venue-chip">ICRA</span><span class="venue-chip">IROS</span><span class="venue-chip">IEEE T-ITS</span><span class="venue-chip">IEEE T-ASE</span><span class="venue-chip">IEEE RA-L</span><span class="venue-chip">ACM THRI</span><span class="venue-chip">ICASSP</span></span></div></div><div class="service-row"><span class="service-label"><i class="fas fa-certificate"></i> 专利成果</span><div class="service-val">集群无人机电磁计算发明专利（<a href="https://xueshu.baidu.com/usercenter/paper/show?paperid=1y5h0x901c2406n0rv4n0cg0d5482032&site=xueshu_se" target="_blank" rel="noopener noreferrer">专利链接</a>）</div></div>'],
    ["#sub-honors", '<i class="fas fa-trophy"></i> 精选荣誉'],
    ["#sub-athletics", '<i class="fas fa-person-running"></i> 运动与综合风采'],
    ["#athletics-grid", '<div class="athletics-card"><span class="athletics-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="14.2" cy="8.2" rx="4.6" ry="6" transform="rotate(38 14.2 8.2)"/><path d="M11.6 5.4l5.2 5.4M10.4 8.2l5 5.2M14.3 4.2l-3.6 7.8M17.2 6.8l-3.4 7.4" stroke-width="1.05" opacity="0.65"/><path d="M10.2 13.4l-5.6 6.2" stroke-width="2.2"/><circle cx="19.5" cy="17.2" r="1.7" fill="currentColor" stroke="none"/></svg></span><div><div class="athletics-title">校园壁球赛冠军 · 港科广</div><div class="athletics-sub">2023 · 香港科技大学（广州）</div></div></div><div class="athletics-card"><span class="athletics-icon" aria-hidden="true"><i class="fas fa-person-running"></i></span><div><div class="athletics-title">大学生马拉松联赛完赛 · 中山大学站</div><div class="athletics-sub">2018 · 中国大学生体育协会 &amp; 阿里体育</div></div></div>'],
    ["#footer-copy", "© 2026 龚泽颖（Zeying Gong）· 更新于 2026 年 12 月"],
    ["#footer-top", "返回顶部 ↑"]
  ];

  const blockSnaps = new Map();
  const paperDescSnaps = new Map();
  const exactSnaps = new Map();
  const linkSnaps = new Map();

  function norm(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  function snapshotAll() {
    BLOCK_ZH.forEach(([sel, zhHtml]) => {
      const el = document.querySelector(sel);
      if (el && !blockSnaps.has(sel)) {
        blockSnaps.set(sel, { el, enHtml: el.innerHTML, zhHtml });
      }
    });

    Object.entries(PAPER_DESC_ZH).forEach(([id, zhHtml]) => {
      const titleEl = document.getElementById(id);
      if (!titleEl) return;
      const item = titleEl.closest(".pub-item");
      const p = item && item.querySelector(".pub-desc");
      if (p && !paperDescSnaps.has(id)) {
        paperDescSnaps.set(id, { el: p, enHtml: p.innerHTML, zhHtml });
      }
    });

    document.querySelectorAll("#awards-table span").forEach((el) => {
      if (exactSnaps.has(el) || el.children.length > 0) return;
      const t = norm(el.textContent);
      if (TEXT_EN_TO_ZH[t]) {
        exactSnaps.set(el, { enHtml: el.innerHTML, zhText: TEXT_EN_TO_ZH[t] });
      }
    });

    document.querySelectorAll("#pub-table a.pub-link").forEach((a) => {
      if (linkSnaps.has(a)) return;
      const html = a.innerHTML;
      for (const [enPart, zhPart] of LINK_LABEL_ZH) {
        if (html.includes(enPart)) {
          linkSnaps.set(a, {
            enHtml: html,
            zhHtml: html.replace(enPart, zhPart),
            enHref: a.getAttribute("href"),
            zhHref: a.getAttribute("data-zh-href") || a.getAttribute("href")
          });
          break;
        }
      }
    });
  }

  function updateToggleUI(lang) {
    const btn = document.getElementById("lang-toggle");
    if (!btn) return;
    btn.setAttribute("aria-label", lang === "zh" ? "Switch to English" : "切换为中文");
    const enSpan = btn.querySelector("[data-lang-opt='en']");
    const zhSpan = btn.querySelector("[data-lang-opt='zh']");
    if (enSpan) enSpan.classList.toggle("active", lang === "en");
    if (zhSpan) zhSpan.classList.toggle("active", lang === "zh");
  }

  function syncUrl(lang) {
    try {
      const url = new URL(window.location.href);
      if (lang === "zh") url.searchParams.set("lang", "zh");
      else url.searchParams.delete("lang");
      window.history.replaceState(null, "", url.toString());
    } catch {}
  }

  function applyLang(lang, { persist = false, updateUrl = false } = {}) {
    currentLang = lang === "zh" ? "zh" : "en";
    snapshotAll();

    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = PAGE_TITLE[currentLang];

    blockSnaps.forEach(({ el, enHtml, zhHtml }) => {
      el.innerHTML = currentLang === "zh" ? zhHtml : enHtml;
    });

    paperDescSnaps.forEach(({ el, enHtml, zhHtml }) => {
      el.innerHTML = currentLang === "zh" ? zhHtml : enHtml;
    });

    exactSnaps.forEach(({ enHtml, zhText }, el) => {
      el.innerHTML = currentLang === "zh" ? zhText : enHtml;
    });

    linkSnaps.forEach(({ enHtml, zhHtml, enHref, zhHref }, a) => {
      a.innerHTML = currentLang === "zh" ? zhHtml : enHtml;
      a.setAttribute("href", currentLang === "zh" ? zhHref : enHref);
    });

    document.querySelectorAll(".filter-label").forEach((span) => {
      const val = span.getAttribute(currentLang === "zh" ? "data-zh" : "data-en");
      if (val) span.textContent = val;
    });

    const resumeLink = document.getElementById("link-resume");
    if (resumeLink) {
      resumeLink.setAttribute(
        "href",
        currentLang === "zh" ? "CV/龚泽颖_简历_202612.pdf" : "CV/Zeying_Gong_Resume_EN.pdf"
      );
    }

    updateToggleUI(currentLang);

    if (persist) {
      try { localStorage.setItem(LANG_KEY, currentLang); } catch {}
    }
    if (updateUrl) syncUrl(currentLang);
  }

  function resolveInitialLang() {
    try {
      const q = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
      if (q === "zh" || q === "zh-cn" || q === "cn") return "zh";
      if (q === "en") return "en";
    } catch {}
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch {}
    return "en";
  }

  function applyTheme(theme, persist = false) {
    const isDark = theme === "dark";
    if (isDark) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      const icon = btn.querySelector("i");
      if (icon) icon.className = isDark ? "fas fa-sun" : "fas fa-moon";
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("title", isDark ? "Light mode" : "Dark mode");
    }
    if (persist) {
      try { localStorage.setItem(THEME_KEY, isDark ? "dark" : "light"); } catch {}
    }
  }

  function initFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll("#pub-table .pub-item");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        items.forEach((item) => {
          const tags = (item.getAttribute("data-tags") || "").split(/\s+/);
          const show = filter === "all" || tags.includes(filter);
          item.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "dark") applyTheme("dark", false);
    } catch {}

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        applyTheme(isDark ? "light" : "dark", true);
      });
    }

    initFilters();

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLang(currentLang === "en" ? "zh" : "en", { persist: true, updateUrl: true });
      });
    }

    const initLang = resolveInitialLang();
    if (initLang === "zh") {
      applyLang("zh");
    } else {
      updateToggleUI("en");
    }
  });
})();
