/* Shared navigation, localization and static-page rendering for GitHub Pages. */
(() => {
  const root = document.body.dataset.root || "";
  const page = document.body.dataset.page || "home";
  const slug = document.body.dataset.project;
  const projects = window.PORTFOLIO_PROJECTS;
  const text = {
    en: {
      home: "Home", projects: "Projects", research: "Research", about: "About", contact: "Contact",
      theme: "Theme", auto: "Auto", light: "Light", dark: "Dark", menu: "Menu",
      intro: "Computer Science student · Applied AI and software",
      headline: "Building AI research into <em>usable systems.</em>",
      hero: "I am Phan Ton Loc Nguyen. My work connects vision-language models, NLP and computer vision with software, APIs, cloud services and embedded devices.",
      explore: "Explore projects", researchLink: "Read research", featured: "Featured work",
      featuredText: "A short route into my research and engineering projects.",
      viewAll: "View all projects", researchHighlights: "Research highlights",
      researchText: "Three published papers, a two-author graduation thesis and academic studies.",
      profile: "Computer Science · IUH", grad: "Expected graduation", gpa: "GPA / 4.00",
      catalogTitle: "Project catalog", catalogText: "Research, prototypes and software systems. Each project appears once and may belong to several fields.",
      search: "Search name, technology or topic", results: "projects", noResults: "No projects match these filters.",
      all: "All projects", ai: "AI / Machine Learning", nlp: "NLP / LLM / VLM", cv: "Computer Vision",
      software: "Software Engineering", iot: "IoT / Embedded / Cloud", researchFilter: "Research",
      detail: "View case study", back: "Back to projects", overview: "Overview", methods: "Methods and evidence",
      tech: "Technology", visual: "System flow", gallery: "Interface gallery", source: "Evidence and links",
      diagramCaption: "Simplified system flow based on the documented project architecture.",
      chartSource: "Source and scope", macro: "Macro F1", micro: "Micro F1",
      researchTitle: "Research and publications", published: "Published papers", thesis: "Graduation thesis",
      studies: "Academic studies", firstAuthor: "First author · Four-author paper",
      fourthAuthor: "Fourth author · Six-author paper", secondAuthor: "Second author · Five-author paper",
      thesisText: "An Empirical Study of Parameter-Efficient Fine-Tuning Strategies for Vision-Language Models in Single- and Multi-Image Vietnamese Infographic Question Answering. Two-author graduation thesis, December 2026. I performed all technical work; the thesis is not a sole-author publication.",
      studiesText: "The Robust Multi-Label IE and ViHOS work are coursework/reproduction studies, not confirmed peer-reviewed publications.",
      aboutTitle: "About me", aboutLead: "I build and evaluate applied AI systems, then connect them to software people can use.",
      aboutBody: "I study Computer Science at the Industrial University of Ho Chi Minh City. My work ranges from PEFT and VLM experiments to computer vision, APIs, embedded hardware and serverless web applications. I value honest evaluation, clear technical boundaries and dependable integration.",
      education: "Education", degree: "Computer Science engineering degree program", expected: "Expected November 2027",
      skills: "Technical areas", certs: "Certifications", mos: "Microsoft Office Specialist: Word 2019 Associate, Excel 2019 Associate, PowerPoint 2019 Associate.",
      interests: "Professional interests", interestsBody: "Applied AI, NLP, vision-language models, computer vision, software engineering, IoT and scientific research.",
      contactTitle: "Contact", contactLead: "Open to 2027 AI and software engineering internship opportunities.",
      email: "Email", github: "GitHub", orcid: "ORCID", portfolio: "Portfolio",
      aboutLink: "More about me", contactLink: "Get in touch",
      copy: "Phan Ton Loc Nguyen", close: "Close image", imageHint: "Select to enlarge image",
      unavailable: "No public source link is provided for this private or academic project."
    },
    vi: {
      home: "Trang chủ", projects: "Dự án", research: "Nghiên cứu", about: "Giới thiệu", contact: "Liên hệ",
      theme: "Giao diện", auto: "Tự động", light: "Sáng", dark: "Tối", menu: "Menu",
      intro: "Sinh viên Khoa học máy tính · AI ứng dụng và phần mềm",
      headline: "Đưa nghiên cứu AI thành <em>hệ thống có thể sử dụng.</em>",
      hero: "Tôi là Phan Tôn Lộc Nguyên. Công việc của tôi kết nối mô hình thị giác-ngôn ngữ, NLP và thị giác máy tính với phần mềm, API, cloud và thiết bị nhúng.",
      explore: "Khám phá dự án", researchLink: "Xem nghiên cứu", featured: "Dự án nổi bật",
      featuredText: "Lối vào ngắn gọn tới các dự án nghiên cứu và kỹ thuật của tôi.",
      viewAll: "Xem toàn bộ dự án", researchHighlights: "Nghiên cứu nổi bật",
      researchText: "Ba bài báo đã công bố, một khóa luận hai tác giả và các nghiên cứu học thuật.",
      profile: "Khoa học máy tính · IUH", grad: "Dự kiến tốt nghiệp", gpa: "GPA / 4.00",
      catalogTitle: "Danh mục dự án", catalogText: "Nghiên cứu, nguyên mẫu và hệ thống phần mềm. Mỗi dự án xuất hiện một lần và có thể thuộc nhiều lĩnh vực.",
      search: "Tìm tên, công nghệ hoặc chủ đề", results: "dự án", noResults: "Không có dự án phù hợp.",
      all: "Tất cả", ai: "AI / Học máy", nlp: "NLP / LLM / VLM", cv: "Thị giác máy tính",
      software: "Kỹ thuật phần mềm", iot: "IoT / Nhúng / Cloud", researchFilter: "Nghiên cứu",
      detail: "Xem case study", back: "Trở về dự án", overview: "Tổng quan", methods: "Phương pháp và minh chứng",
      tech: "Công nghệ", visual: "Luồng hệ thống", gallery: "Thư viện giao diện", source: "Minh chứng và liên kết",
      diagramCaption: "Luồng hệ thống giản lược dựa trên kiến trúc được mô tả trong tài liệu dự án.",
      chartSource: "Nguồn và phạm vi", macro: "F1 macro", micro: "F1 micro",
      researchTitle: "Nghiên cứu và công bố", published: "Bài báo đã công bố", thesis: "Khóa luận tốt nghiệp",
      studies: "Nghiên cứu học thuật", firstAuthor: "Tác giả đầu · Bài báo bốn tác giả",
      fourthAuthor: "Tác giả thứ tư · Bài báo sáu tác giả", secondAuthor: "Tác giả thứ hai · Bài báo năm tác giả",
      thesisText: "An Empirical Study of Parameter-Efficient Fine-Tuning Strategies for Vision-Language Models in Single- and Multi-Image Vietnamese Infographic Question Answering. Khóa luận hai tác giả, tháng 12/2026. Tôi thực hiện toàn bộ phần kỹ thuật; đây không phải công trình một tác giả.",
      studiesText: "Robust Multi-Label IE và ViHOS là nghiên cứu học phần/tái hiện, chưa có chứng cứ là bài báo bình duyệt đã công bố.",
      aboutTitle: "Giới thiệu", aboutLead: "Tôi xây dựng và đánh giá hệ thống AI ứng dụng, rồi kết nối với phần mềm có thể sử dụng.",
      aboutBody: "Tôi học Khoa học máy tính tại Trường Đại học Công nghiệp Thành phố Hồ Chí Minh. Công việc trải từ thực nghiệm PEFT và VLM đến thị giác máy tính, API, thiết bị nhúng và ứng dụng web serverless. Tôi chú trọng đánh giá trung thực, phạm vi kỹ thuật rõ ràng và tích hợp tin cậy.",
      education: "Học vấn", degree: "Chương trình kỹ sư Khoa học máy tính", expected: "Dự kiến tháng 11/2027",
      skills: "Lĩnh vực kỹ thuật", certs: "Chứng chỉ", mos: "Microsoft Office Specialist: Word 2019 Associate, Excel 2019 Associate, PowerPoint 2019 Associate.",
      interests: "Định hướng nghề nghiệp", interestsBody: "AI ứng dụng, NLP, mô hình thị giác-ngôn ngữ, thị giác máy tính, kỹ thuật phần mềm, IoT và nghiên cứu khoa học.",
      contactTitle: "Liên hệ", contactLead: "Sẵn sàng cho cơ hội thực tập AI và kỹ thuật phần mềm năm 2027.",
      email: "Email", github: "GitHub", orcid: "ORCID", portfolio: "Portfolio",
      aboutLink: "Xem thêm về tôi", contactLink: "Liên hệ",
      copy: "Phan Tôn Lộc Nguyên", close: "Đóng ảnh", imageHint: "Chọn để phóng to",
      unavailable: "Dự án private hoặc học thuật này không có liên kết source công khai."
    }
  };
  const categories = ["all", "ai", "nlp", "cv", "software", "iot", "research"];
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const saved = (key, fallback) => { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* browser storage can be disabled */ } };
  let lang = saved("portfolioLanguage", "en") === "vi" ? "vi" : "en";
  let theme = ["auto", "light", "dark"].includes(saved("portfolioTheme", "auto")) ? saved("portfolioTheme", "auto") : "auto";
  const t = key => text[lang][key] || key;
  const route = path => root + path;
  const projectUrl = p => route("projects/" + p.slug + "/");
  const link = (label, href, external = false) => '<a href="' + escape(href) + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : "") + '>' + escape(label) + '</a>';
  const headingVi = {
    "Problem":"Bài toán", "Research design":"Thiết kế nghiên cứu", "My contribution":"Đóng góp của tôi",
    "Application engineering":"Kỹ thuật ứng dụng", "Limits":"Giới hạn", "Method":"Phương pháp",
    "Results and interpretation":"Kết quả và diễn giải", "Scope":"Phạm vi", "Architecture":"Kiến trúc",
    "Research system":"Hệ thống nghiên cứu", "My evidenced contribution":"Đóng góp có minh chứng",
    "Published results and limits":"Kết quả công bố và giới hạn", "Research scope":"Phạm vi nghiên cứu",
    "My documented role":"Vai trò được ghi nhận", "Results and caution":"Kết quả và lưu ý",
    "Architecture and limits":"Kiến trúc và giới hạn", "Product":"Sản phẩm", "Implementation":"Hiện thực",
    "Problem and solution":"Bài toán và giải pháp", "Implementation and role":"Hiện thực và vai trò",
    "Study workflow":"Quy trình nghiên cứu"
  };

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    document.querySelector("#themeToggle").textContent = t(theme);
    document.querySelector("#themeToggle").setAttribute("aria-label", t("theme") + ": " + t(theme));
  }
  function header() {
    const nav = ["home", "projects", "research", "about", "contact"].map(key => {
      const target = key === "home" ? route("") : route(key + "/");
      const active = page === key || (page === "project" && key === "projects");
      return '<a href="' + target + '"' + (active ? ' aria-current="page"' : "") + '>' + t(key) + '</a>';
    }).join("");
    return '<a class="skip-link" href="#mainContent">Skip to content</a><header class="site-header"><div class="container nav-inner"><a class="brand" href="' + route("") + '">Loc Nguyen<span>.</span></a><nav id="mainNav" class="main-nav" aria-label="Main navigation">' + nav + '</nav><div class="nav-controls"><button id="themeToggle" class="control" type="button"></button><div class="lang-controls" aria-label="Language"><button type="button" data-lang="en">EN</button><button type="button" data-lang="vi">VI</button></div><button id="menuToggle" class="control menu-button" type="button" aria-controls="mainNav" aria-expanded="false">' + t("menu") + '</button></div></div></header>';
  }
  function footer() {
    return '<footer class="site-footer"><div class="container footer-inner"><span>© ' + new Date().getFullYear() + ' ' + t("copy") + '</span><span>' +
      link(t("github"), "https://github.com/ptlocnguyen", true) + link(t("orcid"), "https://orcid.org/0009-0002-4621-4533", true) +
      '</span></div></footer>';
  }
  function diagram(p, compact = false) {
    const nodes = p.diagram || [];
    const count = nodes.length;
    const width = 740, box = 145, gap = (width - count * box) / (count + 1);
    const parts = nodes.map((name, i) => {
      const x = gap + i * (box + gap);
      const arrow = i < count - 1 ? '<path d="M ' + (x + box + 7) + ' 90 H ' + (x + box + gap - 13) + '" stroke="currentColor" stroke-width="2" marker-end="url(#arrow)"/>' : "";
      const lines = [];
      name.split(" ").forEach(word => {
        const current = lines.length - 1;
        if (current < 0 || (lines[current] + " " + word).length > 13) lines.push(word);
        else lines[current] += " " + word;
      });
      const cx = x + box / 2;
      const label = lines.map((line, lineIndex) => '<tspan x="' + cx + '" dy="' + (lineIndex ? 23 : -(lines.length - 1) * 11.5) + '">' + escape(line) + '</tspan>').join("");
      return '<rect x="' + x + '" y="52" width="' + box + '" height="76" rx="12"/><text x="' + cx + '" y="91" text-anchor="middle" dominant-baseline="middle">' + label + '</text>' + arrow;
    }).join("");
    return '<div class="diagram' + (compact ? ' diagram-small' : '') + '"><svg viewBox="0 0 740 180" role="img" aria-label="' + escape(nodes.join(" to ")) + '"><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="currentColor"/></marker></defs>' + parts + '</svg></div>';
  }
  function card(p) {
    const image = p.cover
      ? '<img src="' + route(p.cover) + '" alt="' + escape(p.title + " project interface") + '" loading="lazy" width="760" height="430">'
      : diagram(p, true);
    const cats = p.categories.map(c => '<span>' + t(c === "research" ? "researchFilter" : c) + '</span>').join("");
    return '<article class="project-card"><a class="card-hit" href="' + projectUrl(p) + '"><div class="card-media">' + image + '</div><div class="card-body"><div class="card-meta">' + escape(lang === "vi" ? p.typeVi : p.type) + (p.year ? ' · ' + escape(p.year) : "") + '</div><h3>' + escape(p.title) + '</h3><p>' + escape(lang === "vi" ? p.summaryVi : p.summary) + '</p><p class="card-stack">' + escape(p.stack.slice(0, 3).join(" · ")) + '</p><div class="category-tags">' + cats + '</div><span class="card-action">' + t("detail") + ' <span aria-hidden="true">↗</span></span></div></a></article>';
  }
  function sectionHeading(eyebrow, title, body = "", level = 2) {
    const tag = level === 1 ? "h1" : "h2";
    return '<div class="section-heading"><p class="eyebrow">' + escape(eyebrow) + '</p><' + tag + '>' + escape(title) + '</' + tag + '>' + (body ? '<p>' + escape(body) + '</p>' : "") + '</div>';
  }
  function home() {
    const featured = [projects[0], projects[1], projects[2]];
    const papers = [
      ["SSRC 2026", projects[0].title, t("firstAuthor"), projects[0]],
      ["IEEE AISEI 2026", projects[3].title, t("fourthAuthor"), projects[3]],
      ["IJIES 2026", projects[4].title, t("secondAuthor"), projects[4]]
    ];
    return '<main class="home-main"><section id="introduction" class="hero section home-panel"><div class="container hero-grid"><div><p class="eyebrow">' + t("intro") + '</p><h1>' + t("headline") + '</h1><p class="lead">' + t("hero") + '</p><div class="actions"><a class="button primary" href="' + route("projects/") + '">' + t("explore") + '</a><a class="button secondary" href="' + route("research/") + '">' + t("researchLink") + '</a></div><div class="hero-facts"><span><strong>3.66 / 4.00</strong>' + t("gpa") + '</span><span><strong>Nov 2027</strong>' + t("grad") + '</span></div></div><figure class="portrait"><img src="' + route("assets/images/profile.webp") + '" alt="Portrait of Phan Ton Loc Nguyen" width="1430" height="1787"><figcaption>Phan Ton Loc Nguyen<br><small>' + t("profile") + '</small></figcaption></figure></div></section>' +
      '<section id="featured" class="section alt home-panel home-featured"><div class="container">' + sectionHeading("01 / " + t("projects"), t("featured"), t("featuredText")) + '<div class="project-grid">' + featured.map(card).join("") + '</div><p class="section-link">' + link(t("viewAll") + " →", route("projects/")) + '</p></div></section>' +
      '<section id="publications" class="section home-panel home-research"><div class="container">' + sectionHeading("02 / " + t("research"), t("researchHighlights"), t("researchText")) + '<div class="home-paper-grid">' + papers.map(([venue, title, role, p]) => '<a class="home-paper" href="' + projectUrl(p) + '"><span class="eyebrow">' + escape(venue) + '</span><strong>' + escape(title) + '</strong><span>' + escape(role) + '</span><span class="card-action">' + t("detail") + ' →</span></a>').join("") + '</div><div class="home-thesis"><span>' + t("thesis") + ' · VietInfographicQA</span>' + link(t("researchLink") + " →", route("research/")) + '</div></div></section>' +
      '<section id="expertise" class="section alt home-panel home-about"><div class="container home-about-grid"><div>' + sectionHeading("03 / " + t("about"), t("aboutTitle")) + '<p class="lead">' + t("aboutLead") + '</p><p>' + t("aboutBody") + '</p><p class="section-link">' + link(t("aboutLink") + " →", route("about/")) + '</p></div><div class="home-skills"><h3>' + t("skills") + '</h3><ul><li>Python · PyTorch · Transformers · PEFT / QLoRA</li><li>Model evaluation · NLP · Vision-language models</li><li>Computer vision · OpenCV · MediaPipe Pose</li><li>REST APIs · FastAPI · Cloudflare Workers</li><li>ESP32-S3 · C++ · SQL · Git</li></ul></div></div></section>' +
      '<section id="connect" class="section home-panel home-contact"><div class="container home-contact-inner">' + sectionHeading("04 / " + t("contact"), t("contactTitle"), t("contactLead")) + '<div class="contact-grid"><a class="contact-card" href="mailto:ptlocnguyen@gmail.com"><span>' + t("email") + '</span><strong>ptlocnguyen@gmail.com</strong><span aria-hidden="true">↗</span></a><a class="contact-card" href="https://github.com/ptlocnguyen" target="_blank" rel="noopener noreferrer"><span>' + t("github") + '</span><strong>github.com/ptlocnguyen</strong><span aria-hidden="true">↗</span></a><a class="contact-card" href="https://orcid.org/0009-0002-4621-4533" target="_blank" rel="noopener noreferrer"><span>' + t("orcid") + '</span><strong>0009-0002-4621-4533</strong><span aria-hidden="true">↗</span></a></div><p class="section-link">' + link(t("contactLink") + " →", route("contact/")) + '</p></div>' + footer() + '</section></main>';
  }
  function catalog() {
    return '<main class="section"><div class="container">' + sectionHeading("Work / 2025–2027", t("catalogTitle"), t("catalogText"), 1) +
      '<div class="catalog-tools"><label for="projectSearch">' + t("search") + '</label><input id="projectSearch" type="search" autocomplete="off" placeholder="' + t("search") + '"><div id="filters" class="filters" role="group" aria-label="Project fields">' +
      categories.map(c => '<button type="button" data-filter="' + c + '">' + t(c === "research" ? "researchFilter" : c) + '</button>').join("") +
      '</div><p id="resultCount" class="result-count" role="status"></p></div><div id="projectGrid" class="project-grid"></div><p id="emptyResults" class="empty-results" hidden>' + t("noResults") + '</p></div></main>';
  }
  function chart(p) {
    if (!p.chart) return "";
    const max = 100;
    const bars = p.chart.values.map(row => {
      const values = row.slice(1);
      return '<div class="chart-row"><strong>' + escape(row[0]) + '</strong><div>' + values.map((value, i) =>
        '<div class="chart-track"><span class="chart-bar series-' + i + '" style="width:' + Math.min(100, value / max * 100) + '%"></span></div>'
      ).join("") + '</div><span>' + values.map(v => v.toFixed(2) + "%").join(" / ") + '</span></div>';
    }).join("");
    return '<section class="detail-block"><h2>' + escape(lang === "vi" ? (p.chart.titleVi || p.chart.title) : p.chart.title) + '</h2><div class="chart" role="img" aria-label="' + escape(p.chart.title + ". " + p.chart.values.map(r => r.join(": ")).join("; ")) + '">' + bars + '</div>' +
      (p.chart.series ? '<p class="chart-key"><span class="key-one"></span>' + t("macro") + ' <span class="key-two"></span>' + t("micro") + '</p>' : "") +
      '<p class="caption"><strong>' + t("chartSource") + ':</strong> ' + escape(lang === "vi" ? (p.chart.noteVi || p.chart.note) : p.chart.note) + (lang === "vi" ? " Thang 0–100%." : " Scale: 0–100%.") + '</p></section>';
  }
  function detail() {
    const p = projects.find(item => item.slug === slug);
    if (!p) return '<main class="section"><div class="container"><h1>Project not found</h1></div></main>';
    document.title = p.title + " | Phan Ton Loc Nguyen";
    const content = p.sections.map(([heading, en, vi]) => '<section class="detail-block"><h2>' + escape(lang === "vi" ? (headingVi[heading] || heading) : heading) + '</h2><p>' + escape(lang === "vi" ? vi : en) + '</p></section>').join("");
    const gallery = (p.gallery || []).map(([src, caption]) => '<figure><button class="image-button" type="button" data-image="' + escape(route(src)) + '" data-caption="' + escape(caption) + '" aria-label="' + t("imageHint") + ': ' + escape(caption) + '"><img src="' + escape(route(src)) + '" alt="' + escape(caption) + '" loading="lazy"></button><figcaption>' + escape(caption) + '</figcaption></figure>').join("");
    const related = projects.filter(q => q.slug !== p.slug && q.categories.some(c => p.categories.includes(c))).slice(0,3);
    return '<main><div class="container detail-wrap"><nav class="breadcrumbs" aria-label="Breadcrumb">' + link(t("home"), route("")) + '<span>/</span>' + link(t("projects"), route("projects/")) + '<span>/</span><span aria-current="page">' + escape(p.title) + '</span></nav><a class="back-link" href="' + route("projects/") + '">' + t("back") + '</a><header class="detail-hero"><p class="eyebrow">' + escape(lang === "vi" ? p.typeVi : p.type) + (p.year ? " · " + escape(p.year) : "") + '</p><h1>' + escape(p.title) + '</h1><p class="lead">' + escape(lang === "vi" ? p.summaryVi : p.summary) + '</p><div class="stack">' + p.stack.map(x => '<span>' + escape(x) + '</span>').join("") + '</div></header>' +
      '<div class="detail-layout"><div class="detail-main">' + (p.cover ? '<figure class="detail-cover"><img src="' + route(p.cover) + '" alt="' + escape(p.title + " project interface") + '" width="760" height="430"><figcaption>' + escape(p.gallery?.[0]?.[1] || p.title) + '</figcaption></figure>' : "") +
      content + chart(p) + '<section class="detail-block"><h2>' + t("visual") + '</h2>' + diagram(p) + '<p class="caption">' + t("diagramCaption") + '</p>' +
      (p.extraDiagrams || []).map(nodes => diagram({diagram:nodes}) + '<p class="caption">' + (lang === "vi" ? "Quy trình huấn luyện và đánh giá, giản lược từ khóa luận Final tháng 12/2026." : "Training and evaluation flow, simplified from the December 2026 final thesis.") + '</p>').join("") + '</section>' +
      (gallery ? '<section class="detail-block"><h2>' + t("gallery") + '</h2><div class="gallery">' + gallery + '</div></section>' : "") +
      '<section class="detail-block"><h2>' + t("source") + '</h2>' + (p.links ? '<div class="source-links">' + p.links.map(([label,url]) => link(label + " ↗", url, true)).join("") + '</div>' : '<p>' + t("unavailable") + '</p>') + '</section></div>' +
      '<aside class="detail-aside"><h2>' + t("overview") + '</h2><p>' + escape(lang === "vi" ? p.typeVi : p.type) + '</p><h2>' + t("tech") + '</h2><ul>' + p.stack.map(x => '<li>' + escape(x) + '</li>').join("") + '</ul></aside></div>' +
      '<section class="related"><h2>' + t("projects") + '</h2><div class="project-grid">' + related.map(card).join("") + '</div></section></div></main><dialog id="lightbox" class="lightbox"><button type="button" id="closeLightbox" aria-label="' + t("close") + '">×</button><img alt=""><p></p></dialog>';
  }
  function research() {
    const publications = [
      ["SSRC 2026", "Thích nghi QLoRA có chọn lọc theo nguồn đáp án cho bài toán hỏi đáp trên infographic tiếng Việt", t("firstAuthor"), projects[0], "https://ssrc.fit.iuh.edu.vn/conf/article/view/456", "Tôn Lộc Nguyên Phan; Ngọc Lễ Nguyễn; Vũ Lâm Nguyễn; Minh Tú Trần", "Selective Answer-Source-Aware QLoRA Adaptation for Vietnamese Infographic Question Answering"],
      ["IEEE AISEI 2026", "A Modular Two-Stage Deep Learning Pipeline for COVID-19 Screening and Lesion Localization from Chest X-ray Images", t("fourthAuthor"), projects[3], "https://doi.org/10.1109/AISEI68628.2026.11572917", "Ngoc-Le Nguyen; Vu-Lam Nguyen; Minh-Tu Tran; Ton-Loc-Nguyen Phan; Van-Ninh Ngo; Quoc-Viet Nguyen"],
      ["IJIES 2026", "Deep Learning Based Real-time Recognition of the ASL Alphabet from Hand Gestures", t("secondAuthor"), projects[4], "https://doi.org/10.22266/ijies2026.0831.25", "Binh Xuyen Ngo; Ton Loc Nguyen Phan; Quoc Viet Nguyen; Thanh Dao Le; Thi Vinh Thanh Le"]
    ];
    return '<main class="section"><div class="container">' + sectionHeading("Research / 2026", t("researchTitle"), "", 1) +
      '<section class="research-group"><h2>' + t("published") + '</h2><div class="publication-grid">' + publications.map(([venue,title,role,p,url,authors,translation]) =>
        '<article class="publication"><p class="eyebrow">' + escape(venue) + '</p><h3' + (translation ? ' lang="vi"' : '') + '>' + escape(title) + '</h3>' + (translation && lang === "en" ? '<p>English title translation: <em>' + escape(translation) + '</em></p>' : '') + '<p>' + escape(authors) + '</p><p><strong>' + escape(role) + '</strong> · ' + escape(lang === "vi" ? p.summaryVi : p.summary) + '</p><div class="source-links">' + link("DOI / paper ↗", url, true) + link(t("detail") + " →", projectUrl(p)) + '</div></article>'
      ).join("") + '</div></section><section class="research-group"><h2>' + t("thesis") + '</h2><article class="publication"><h3>An Empirical Study of Parameter-Efficient Fine-Tuning Strategies for Vision-Language Models in Single- and Multi-Image Vietnamese Infographic Question Answering</h3><p>' + t("thesisText") + '</p><div class="source-links">' + link(t("detail") + " →", projectUrl(projects[0])) + '</div></article></section>' +
      '<section class="research-group"><h2>' + t("studies") + '</h2><p>' + t("studiesText") + '</p><div class="study-links">' + link("Robust Multi-Label IE →", projectUrl(projects[1])) + link("ViHOS →", projectUrl(projects[9])) + '</div><article class="publication additional-study"><p class="eyebrow">Faculty research study · 2026</p><h3>An Event-Driven Edge AI System for Multi-Camera Surveillance</h3><p>Tran Minh Tu; Phan Ton Loc Nguyen; Nguyen Ngoc Le</p><p>' + (lang === "vi" ? "Nghiên cứu nhóm về giám sát đa camera hướng sự kiện trên thiết bị biên. Tôi được ghi tên đồng tác giả; không nhận là người hiện thực các thành phần giám sát trong dự án Smart Door." : "A team study of event-driven multi-camera edge surveillance. I am named as a co-author; I do not claim implementation of the surveillance components in the Smart Door project.") + '</p></article></section></div></main>';
  }
  function about() {
    return '<main class="section"><div class="container about-page"><div><p class="eyebrow">' + t("about") + '</p><h1>' + t("aboutTitle") + '</h1><p class="lead">' + t("aboutLead") + '</p><p>' + t("aboutBody") + '</p></div><figure class="portrait about-portrait"><img src="' + route("assets/images/profile.webp") + '" alt="Portrait of Phan Ton Loc Nguyen" width="1430" height="1787"><figcaption>Phan Ton Loc Nguyen</figcaption></figure></div><div class="container about-details"><section><h2>' + t("education") + '</h2><p><strong>Industrial University of Ho Chi Minh City</strong><br>' + t("degree") + '<br>' + t("expected") + '<br>GPA: 3.66/4.00 (8.60/10.00)</p></section><section><h2>' + t("skills") + '</h2><p>Python · C++ · JavaScript · PyTorch · Transformers · PEFT / QLoRA · Model evaluation · REST APIs · FastAPI / Flask · Cloudflare Workers · OpenCV · MediaPipe Pose · ESP32-S3 · SQL · Git</p></section><section><h2>' + t("certs") + '</h2><p>' + t("mos") + '</p></section><section><h2>' + t("interests") + '</h2><p>' + t("interestsBody") + '</p></section></div></main>';
  }
  function contact() {
    return '<main class="section"><div class="container contact-page">' + sectionHeading("Connect", t("contactTitle"), t("contactLead"), 1) + '<div class="contact-grid">' +
      [["email","ptlocnguyen@gmail.com","mailto:ptlocnguyen@gmail.com"],["github","github.com/ptlocnguyen","https://github.com/ptlocnguyen"],["orcid","0009-0002-4621-4533","https://orcid.org/0009-0002-4621-4533"],["portfolio","ptlocnguyen.github.io","https://ptlocnguyen.github.io/"]].map(([key,label,url]) =>
        '<a class="contact-card" href="' + url + '"' + (url.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "") + '><span>' + t(key) + '</span><strong>' + label + '</strong><span aria-hidden="true">↗</span></a>'
      ).join("") + '</div></div></main>';
  }
  function updateCatalog() {
    const params = new URLSearchParams(location.search);
    const q = (document.querySelector("#projectSearch")?.value || params.get("q") || "").trim().toLocaleLowerCase();
    const filter = categories.includes(params.get("field")) ? params.get("field") : "all";
    if (!document.querySelector("#projectGrid")) return;
    const found = projects.filter(p => (filter === "all" || p.categories.includes(filter)) &&
      [p.title,p.summary,p.summaryVi,p.type,...p.stack,...p.categories].join(" ").toLocaleLowerCase().includes(q));
    document.querySelector("#projectGrid").innerHTML = found.map(card).join("");
    document.querySelector("#resultCount").textContent = found.length + " " + t("results");
    document.querySelector("#emptyResults").hidden = found.length > 0;
    document.querySelectorAll("[data-filter]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === filter)));
  }
  function bind() {
    document.querySelector("#themeToggle").addEventListener("click", () => {
      theme = {auto:"light", light:"dark", dark:"auto"}[theme];
      save("portfolioTheme", theme); applyTheme();
    });
    document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => {
      lang = button.dataset.lang; save("portfolioLanguage", lang); render();
    }));
    document.querySelector("#menuToggle").addEventListener("click", () => {
      const nav = document.querySelector("#mainNav");
      nav.classList.toggle("open");
      document.querySelector("#menuToggle").setAttribute("aria-expanded", String(nav.classList.contains("open")));
    });
    if (page === "projects") {
      const input = document.querySelector("#projectSearch");
      input.value = new URLSearchParams(location.search).get("q") || "";
      input.addEventListener("input", () => {
        const params = new URLSearchParams(location.search);
        input.value.trim() ? params.set("q", input.value.trim()) : params.delete("q");
        history.replaceState(null, "", location.pathname + (params.size ? "?" + params : ""));
        updateCatalog();
      });
      document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
        const params = new URLSearchParams(location.search);
        button.dataset.filter === "all" ? params.delete("field") : params.set("field", button.dataset.filter);
        history.replaceState(null, "", location.pathname + (params.size ? "?" + params : ""));
        updateCatalog();
      }));
      updateCatalog();
    }
    const lightbox = document.querySelector("#lightbox");
    if (lightbox) {
      document.querySelectorAll("[data-image]").forEach(button => button.addEventListener("click", () => {
        lightbox.querySelector("img").src = button.dataset.image;
        lightbox.querySelector("img").alt = button.dataset.caption;
        lightbox.querySelector("p").textContent = button.dataset.caption;
        lightbox.showModal();
      }));
      document.querySelector("#closeLightbox").addEventListener("click", () => lightbox.close());
      lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
    }
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    applyTheme();
  }
  function render() {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("home-page", page === "home");
    const views = {home, projects:catalog, project:detail, research, about, contact};
    document.body.innerHTML = header() + (views[page] || home)().replace("<main", '<main id="mainContent"') + (page === "home" ? "" : footer());
    if (page !== "project") document.title = (page === "home" ? "Phan Ton Loc Nguyen" : t(page === "projects" ? "catalogTitle" : page === "research" ? "researchTitle" : page === "about" ? "aboutTitle" : "contactTitle")) + " | Portfolio";
    const project = projects.find(item => item.slug === slug);
    document.querySelector('meta[name="description"]').content = project
      ? (lang === "vi" ? project.summaryVi : project.summary)
      : (lang === "vi" ? text.vi.hero : text.en.hero);
    bind();
  }
  window.addEventListener("popstate", () => { if (page === "projects") { document.querySelector("#projectSearch").value = new URLSearchParams(location.search).get("q") || ""; updateCatalog(); } });
  render();
})();
