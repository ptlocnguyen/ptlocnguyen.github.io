const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const profilePhoto = document.getElementById("profilePhoto");
const profilePhotoFrame = document.getElementById("profilePhotoFrame");
const languageButtons = document.querySelectorAll("[data-lang-option]");
const themeModes = ["system", "light", "dark"];

const vi = {
  "nav.about": "Giới thiệu", "nav.education": "Học vấn", "nav.skills": "Kỹ năng",
  "nav.projects": "Dự án", "nav.research": "Công bố", "nav.contact": "Liên hệ",
  "hero.eyebrow": "Khoa học máy tính · Dự kiến tốt nghiệp 11/2027",
  "hero.title": "Tôi xây dựng <span>hệ thống AI</span> có thể đánh giá và sử dụng.",
  "hero.description": "Tôi là Phan Tôn Lộc Nguyên, sinh viên Khoa học máy tính tại IUH. Tôi làm việc với mô hình thị giác-ngôn ngữ, tinh chỉnh tiết kiệm tham số, đánh giá mô hình, tích hợp API và phần mềm ứng dụng.",
  "hero.caseStudy": "Xem nghiên cứu tình huống", "hero.projects": "Xem dự án",
  "hero.cardText": "Kỹ thuật AI · Thị giác máy tính · Phần mềm",
  "snapshot.gpa": "GPA / 4.00", "snapshot.publications": "Công bố khoa học",
  "snapshot.graduation": "Dự kiến tốt nghiệp",
  "about.eyebrow": "Giới thiệu", "about.title": "Từ thực nghiệm đến hệ thống có thể sử dụng.",
  "about.p1": "Tôi hiện thực quy trình mô hình và phần mềm xung quanh: kiểm tra dữ liệu, đánh giá có thể tái lập, hợp đồng API, xử lý lỗi và giao diện. Khóa luận VietInfographicQA là nghiên cứu tình huống AI chính của tôi. Tôi trực tiếp thực hiện toàn bộ phần kỹ thuật; khóa luận có hai tác giả.",
  "about.p2": "Tôi tìm cơ hội thực tập kỹ thuật AI năm 2027 để đóng góp kỹ năng Python, đánh giá AI đa phương thức và tích hợp hệ thống tin cậy.",
  "about.facts": "Thông tin nhanh", "about.gpa": "GPA: 3.66/4.00 · 8.60/10.00",
  "about.graduation": "Dự kiến tốt nghiệp: tháng 11/2027",
  "education.eyebrow": "Học vấn", "education.title": "Nền tảng học thuật",
  "education.degree": "Chương trình kỹ sư Khoa học máy tính · 2022–nay",
  "education.gpa": "GPA: 3.66/4.00 (8.60/10.00)",
  "education.graduation": "Dự kiến tốt nghiệp: tháng 11/2027",
  "education.coursework": "Học phần liên quan: Thị giác máy tính, Học sâu, Công nghệ IoT hiện đại, Điện toán đám mây",
  "skills.eyebrow": "Kỹ năng", "skills.title": "Công cụ đã sử dụng",
  "skills.ai": "AI và đánh giá", "skills.integration": "Tích hợp và chất lượng",
  "skills.cv": "Thị giác máy tính và edge", "skills.web": "Phần mềm và web",
  "projects.eyebrow": "Công việc tiêu biểu", "projects.title": "Dự án có minh chứng",
  "projects.role": "Đóng góp của tôi",
  "vinf.type": "Khóa luận tốt nghiệp · AI thị giác-ngôn ngữ",
  "vinf.summary": "Hỏi đáp trên infographic tiếng Việt, từ tinh chỉnh QLoRA và đánh giá có kiểm soát đến giao diện đa mô hình công khai.",
  "vinf.caption": "Ảnh giao diện từ dự án công khai; trạng thái mock cục bộ, không phải kết quả đo chất lượng mô hình.",
  "vinf.problemTitle": "Bài toán và phương pháp",
  "vinf.problem": "Infographic kết hợp văn bản, bố cục và ngữ cảnh thị giác. Nghiên cứu S3 đã công bố dùng Qwen3-VL 4B với bộ định tuyến chỉ đọc câu hỏi: mô hình gốc cho đáp án Image-span và các adapter QLoRA chuyên biệt cho Multi-span, Non-extractive, Question-span.",
  "vinf.evidenceTitle": "Đánh giá và giới hạn",
  "vinf.evidence": "Bài SSRC báo cáo S3 đạt 73.72 ANLS so với 64.25 của mô hình gốc trên 1.374 câu hỏi kiểm tra một ảnh. Tập này đã được tham khảo trong quá trình phát triển. Đối chứng trên tập phát triển có adapter dùng chung đạt kết quả cao hơn; bài báo không kết luận lợi thế nhân quả của phân nhánh chuyên biệt.",
  "vinf.systemTitle": "Kiến trúc ứng dụng",
  "vinf.system": "Bản demo công khai kiểm tra giới hạn ảnh và câu hỏi, capability của mô hình, provenance phản hồi, lỗi và timeout. Gateway kiểm tra dữ liệu đầu vào và quyền truy cập; lưu ảnh là tùy chọn. Kiểm thử mock trên browser và thành phần bao phủ định tuyến cùng luồng lỗi mà không cần chạy GPU.",
  "vinf.role": "Tôi thực hiện toàn bộ phần kỹ thuật của khóa luận hai tác giả. Bài SSRC liên quan có bốn tác giả và tôi là tác giả đầu. Phần kỹ thuật demo công khai còn bao gồm giao diện và quy trình tích hợp.",
  "smart.type": "Dự án nhóm · Edge AI",
  "smart.description": "Tôi phát triển mô-đun truy cập ESP32-S3 gồm cảm biến vân tay, camera, màn hình TFT, relay, nhật ký cục bộ và lưu ảnh. Thiết bị tích hợp API xác minh InsightFace trên cloud và giao tiếp dashboard; suy luận khuôn mặt chạy trên cloud.",
  "nlp.type": "Nghiên cứu · NLP",
  "nlp.description": "Kinh nghiệm nghiên cứu phân loại văn bản bền vững và trích xuất thông tin đa nhãn. Chi tiết kỹ thuật và kết quả sẽ được bổ sung khi có nguồn minh chứng có thể chia sẻ.",
  "fitness.type": "Dự án học phần · Thị giác máy tính",
  "fitness.description": "Tôi hiện thực đếm lượt tập và phản hồi tư thế bằng landmark MediaPipe, góc khớp và trạng thái chuyển động. Suy luận phía server kết nối với ứng dụng Unity của nhóm.",
  "art.type": "Dự án phần mềm độc lập",
  "art.description": "Phần mềm vận hành bán lẻ nội bộ cho MONKI, do tôi phát triển độc lập với frontend trình duyệt và dịch vụ API/dữ liệu serverless.",
  "voca.type": "Ứng dụng web",
  "voca.description": "Ứng dụng học từ vựng và ngữ pháp TOEIC với flashcard, bài luyện tập và API proxy.",
  "karem.type": "Phần mềm desktop",
  "karem.description": "Phần mềm quản lý đặt bàn nhà hàng bằng Java và cơ sở dữ liệu quan hệ. Chi tiết hiện thực được giữ ngoài portfolio công khai cho đến khi xác minh.",
  "research.eyebrow": "Nghiên cứu", "research.title": "Công bố tiêu biểu",
  "research.ssrc": "Bản dịch tiếng Anh của tiêu đề. Công bố bốn tác giả liên quan đến khóa luận VietInfographicQA.",
  "research.covid": "Đồng tác giả nghiên cứu sàng lọc ảnh X-quang ngực và định vị tổn thương. Tôi không nêu đóng góp kỹ thuật cụ thể khi chưa có minh chứng.",
  "research.asl": "Đồng tác giả nghiên cứu so sánh phương pháp học sâu nhận diện cử chỉ tay thời gian thực.",
  "research.more": "Ngoài ra: <a href=\"assets/paper/An_Event_Driven_Edge_AI_System_for_Multi_Camera_Surveillance.pdf\">bài báo về hệ thống giám sát edge AI hướng sự kiện</a>.",
  "contact.eyebrow": "Liên hệ", "contact.title": "Kết nối với tôi",
  "links.demo": "Bản demo", "links.code": "Mã nguồn công khai", "links.paper": "Bài báo"
};

const original = new Map();
document.querySelectorAll("[data-i18n], [data-i18n-html]").forEach((el) => {
  original.set(el, el.hasAttribute("data-i18n-html") ? el.innerHTML : el.textContent);
});

function currentTheme() {
  const saved = localStorage.getItem("portfolioTheme");
  return themeModes.includes(saved) ? saved : "system";
}

function applyTheme(theme) {
  if (theme === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = theme;
  const label = document.documentElement.lang === "vi"
    ? { system: "Tự động", light: "Sáng", dark: "Tối" }[theme]
    : { system: "Auto", light: "Light", dark: "Dark" }[theme];
  themeToggle.textContent = label;
  themeToggle.setAttribute("aria-label", `${document.documentElement.lang === "vi" ? "Giao diện" : "Theme"}: ${label}`);
}

function setLanguage(language) {
  const lang = language === "vi" ? "vi" : "en";
  document.documentElement.lang = lang;
  document.title = lang === "vi" ? "Phan Tôn Lộc Nguyên | Portfolio AI và phần mềm" : "Phan Ton Loc Nguyen | AI & Software Portfolio";
  document.querySelector('meta[name="description"]').content = lang === "vi"
    ? "Portfolio của Phan Tôn Lộc Nguyên: AI thị giác-ngôn ngữ, đánh giá mô hình và phần mềm ứng dụng."
    : "Phan Ton Loc Nguyen - Computer Science student building vision-language AI, evaluation workflows, and practical software systems.";
  original.forEach((english, el) => {
    const key = el.dataset.i18n || el.dataset.i18nHtml;
    const value = lang === "vi" ? vi[key] : english;
    if (el.hasAttribute("data-i18n-html")) el.innerHTML = value ?? english;
    else el.textContent = value ?? english;
  });
  languageButtons.forEach((button) => {
    const active = button.dataset.langOption === lang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  localStorage.setItem("portfolioLanguage", lang);
  applyTheme(currentTheme());
}

menuToggle.addEventListener("click", () => {
  const active = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(active));
});
navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navLinks.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
}));
languageButtons.forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.langOption)));
themeToggle.addEventListener("click", () => {
  const next = themeModes[(themeModes.indexOf(currentTheme()) + 1) % themeModes.length];
  localStorage.setItem("portfolioTheme", next);
  applyTheme(next);
});
profilePhoto.addEventListener("error", () => profilePhotoFrame.classList.add("photo-missing"));
if (profilePhoto.complete && profilePhoto.naturalWidth === 0) profilePhotoFrame.classList.add("photo-missing");
setLanguage(localStorage.getItem("portfolioLanguage") || "en");
