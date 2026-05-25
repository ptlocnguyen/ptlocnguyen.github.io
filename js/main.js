const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const profilePhoto = document.getElementById("profilePhoto");
const profilePhotoFrame = document.getElementById("profilePhotoFrame");
const languageButtons = document.querySelectorAll("[data-lang-option]");
const themeModes = ["system", "light", "dark"];

const translations = {
  en: {
    meta: {
      title: "Phan Ton Loc Nguyen | Portfolio",
      description:
        "Portfolio of Phan Ton Loc Nguyen, a final-year Computer Science student interested in Software Engineering, AI, Computer Vision, IoT, and Cloud-based systems.",
    },
    nav: {
      about: "About",
      education: "Education",
      skills: "Skills",
      projects: "Projects",
      research: "Research & Awards",
      contact: "Contact",
    },
    theme: {
      label: "Theme",
      system: "Auto",
      light: "Light",
      dark: "Dark",
    },
    snapshot: {
      gpa: "GPA / 10.00",
      papers: "Research papers",
      awards: "Awards & certificates",
      graduation: "Expected graduation",
    },
    hero: {
      eyebrow: "Final-year Computer Science Student",
      title: "Hi, I'm <span>Phan Ton Loc Nguyen</span>",
      description:
        "I am an Information Technology student majoring in Computer Science at Industrial University of Ho Chi Minh City. I am interested in Software Engineering, Artificial Intelligence, Computer Vision, IoT, and Cloud-based systems.",
      viewProjects: "View Projects",
      downloadCv: "Download CV",
      cardTitle: "Open to Internship",
      cardText: "AI/ML · Software Engineering · IoT · Computer Vision",
    },
    about: {
      eyebrow: "About Me",
      title: "Building practical software systems across AI, IoT, Cloud, and Web.",
      paragraph1:
        "I am a final-year Computer Science student with hands-on experience in academic, research, and team-based projects. My current focus is building a flexible technical portfolio that demonstrates my ability to learn, develop, integrate, and document real software systems.",
      paragraph2:
        "My project experience includes an ESP32-based Smart Door System with fingerprint authentication, face recognition, cloud API integration, and a local web dashboard. I also have experience with BERT-based text classification experiments and machine learning workflows.",
    },
    profile: {
      title: "Profile",
      location: "<strong>Location:</strong> Ho Chi Minh City, Vietnam",
      university: "<strong>University:</strong> Industrial University of Ho Chi Minh City",
      major: "<strong>Major:</strong> Computer Science",
      status: "<strong>Status:</strong> Final-year student",
      gpa: "<strong>GPA:</strong> 8.70/10.00 · 3.68/4.00",
    },
    education: {
      eyebrow: "Education",
      title: "Academic Background",
      school: "Industrial University of Ho Chi Minh City",
      degree: "Bachelor of Information Technology, Major in Computer Science",
      graduation: "Expected Graduation: 2026",
      gpa: "Cumulative GPA: <strong>8.70/10.00 · 3.68/4.00</strong>",
      classification: "Academic Classification: <strong>Excellent</strong>",
      current: "Current status: final semester student",
      remaining: "Remaining: Graduation Thesis and Enterprise Internship",
      scholarshipBadge: "Academic Scholarships",
      scholarshipTitle: "Merit-based Study Encouragement Scholarships",
      scholarshipText:
        "During my studies at Industrial University of Ho Chi Minh City, I received multiple merit-based study encouragement scholarships across several semesters, with scholarship levels ranging from 30% to 100% of tuition fees.",
    },
    skills: {
      eyebrow: "Skills",
      title: "Technical Skills",
      programming: "Programming",
      ai: "AI / Machine Learning",
      backend: "Backend / Cloud Exposure",
      frontend: "Web Fundamentals / Tools",
      embedded: "Embedded / IoT",
    },
    projects: {
      eyebrow: "Projects",
      title: "Featured Projects",
      roleTitle: "My Role",
      demoVideo: "Demo Video",
      comingSoon: "Coming Soon",
      smartDoor: {
        type: "Team Project · IoT · Computer Vision · Cloud",
        title: "Smart Door System",
        description:
          "An ESP32-based smart access control system integrating fingerprint authentication, face recognition, TFT touch interface, local web dashboard, and cloud-based face verification.",
        role:
          "ESP32 firmware development, web dashboard implementation, cloud face recognition API integration, access workflow design, and technical documentation.",
      },
      bert: {
        type: "Academic / Research Project · NLP · Machine Learning",
        title: "BERT-based Text Classification",
        description:
          "A machine learning project using BERT-based models for text classification experiments, including preprocessing, model training, evaluation, and metric analysis.",
      },
      tracker: {
        type: "Personal Project · Database · Web Fundamentals",
        title: "Internship Application Tracker",
        description:
          "A planned personal project for tracking internship applications while practicing relational database design, SQL Server queries, and a basic HTML/CSS/JavaScript web interface.",
      },
    },
    research: {
      eyebrow: "Research & Awards",
      title: "Academic Activities",
      experienceTitle: "Research Experience",
      experienceText:
        "Participated in scientific research activities related to natural language processing, machine learning, and robust text classification. Experienced in reading papers, preparing experiments, evaluating models, and presenting technical results.",
      awardBadge: "Excellent Presentation Award",
      aslTitle: "Deep Learning Based Real-Time Recognition of the ASL Alphabet from Hand Gestures",
      aslDescription:
        "In December 2025, I worked with my team on this computer vision research paper for the 2nd Faculty-level Student Scientific Research Conference 2025 at Industrial University of Ho Chi Minh City. The paper compares deep learning approaches for real-time ASL alphabet recognition from hand gestures.",
      aslEvent:
        "<strong>Event:</strong> Faculty-level Student Scientific Research Conference, 2nd edition, 2025 - Faculty of Information Technology, IUH",
      aslDate: "<strong>Time:</strong> December 2025",
      aslAward: "<strong>Award:</strong> Excellent Presentation Award",
      aslAuthors:
        "<strong>Authors:</strong> Ngo Binh Xuyen, Phan Ton Loc Nguyen, Nguyen Quoc Viet, Le Thanh Dao, Le Thi Vinh Thanh",
      covidPromisingAward: "Promising Award",
      covidPotentialAward: "Potential Award",
      covidTitle:
        "A Modular Two-Stage Deep Learning Pipeline for COVID-19 Screening and Lesion Localization from Chest X-ray Images",
      covidDescription:
        "In December 2025, I was also a co-author of this medical imaging research paper at the same 2nd Faculty-level Student Scientific Research Conference 2025 at Industrial University of Ho Chi Minh City. The work proposes a modular two-stage deep learning pipeline for COVID-19 screening and lesion localization from chest X-ray images.",
      covidEvent:
        "<strong>Event:</strong> Faculty-level Student Scientific Research Conference, 2nd edition, 2025 - Faculty of Information Technology, IUH",
      covidDate: "<strong>Time:</strong> December 2025",
      covidAwards: "<strong>Awards:</strong> Promising Award and Potential Award",
      covidAuthors:
        "<strong>Authors:</strong> Ngoc-Le Nguyen, Vu-Lam Nguyen, Minh-Tu Tran, Ton-Loc-Nguyen Phan, Van-Ninh Ngo, Quoc-Viet Nguyen",
      aiseiBadge: "Accepted at AISEI 2026",
      aiseiTitle: "International Conference on Artificial Intelligence for Sustainable Engineering and Innovation",
      aiseiDescription:
        "In April 2026, the team submitted and presented this paper at AISEI 2026. The paper was accepted, received positive double-blind review scores and comments, completed the required copyright-related registration process, and was recognized with a participation certificate.",
      aiseiPaperId: "<strong>Paper ID:</strong> #174 / 1571257524",
      aiseiConference:
        "<strong>Conference:</strong> 2026 International Conference on Artificial Intelligence for Sustainable Engineering and Innovation (AISEI)",
      aiseiTrack: "<strong>Track:</strong> Healthcare Engineering and Biomedical AI",
      aiseiRole: "<strong>Role:</strong> Author / co-author of the accepted paper",
      aiseiStatus: "<strong>Status:</strong> Accepted and presented to the conference committee",
      aiseiDate: "<strong>Conference date:</strong> 27-28 April 2026",
      aiseiLocation: "<strong>Location:</strong> Jadara University, Jordan",
      aiseiReview:
        "<strong>Review feedback:</strong> Positive double-blind review comments and good evaluation scores for significance and presentation",
      aiseiCopyright:
        "<strong>Copyright process:</strong> IEEE copyright-related registration completed according to the conference requirements",
      aiseiRegistration: "<strong>Registration:</strong> Conference registration completed for the accepted paper",
      aiseiCertificate: "<strong>Certificate:</strong> Participation certificate issued by AISEI 2026",
      edgePromisingAward: "Promising Award",
      edgeCertificateBadge: "Participation Certificate",
      edgeTitle: "An Event-Driven Edge AI System for Multi-Camera Surveillance",
      edgeDescription:
        "In May 2026, I was a co-author of this Edge AI and computer vision research paper at the 1st Student Scientific Research Conference 2026 of the Faculty of Information Technology, Industrial University of Ho Chi Minh City. The work proposes an event-driven multi-camera surveillance system deployed on edge devices for real-time monitoring, face recognition, tracking, counting, and event-level fusion.",
      edgeEvent:
        "<strong>Event:</strong> Student Scientific Research Conference, 1st edition, 2026 - Faculty of Information Technology, IUH",
      edgeDate: "<strong>Time:</strong> May 2026",
      edgeCertificateDate: "<strong>Certificate date:</strong> 22 May 2026",
      edgeAward: "<strong>Award:</strong> Promising Award",
      edgeCertificate: "<strong>Certificate:</strong> Participation certificate issued by the Faculty of Information Technology",
      edgeAuthors: "<strong>Authors:</strong> Tran Minh Tu, Phan Ton Loc Nguyen, Nguyen Ngoc Le",
      viewPaper: "View Paper",
      viewCertificate: "View Certificate",
      awardsTitle: "Awards",
      awardsText:
        "Excellent Presentation Award, Promising Award, and Potential Award at student scientific research conferences and AI-related research events organized by the Faculty of Information Technology, Industrial University of Ho Chi Minh City.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's connect",
      linkedinPlaceholder: "Add your LinkedIn profile",
    },
    footer: {
      text: "© 2026 Phan Ton Loc Nguyen. Built with HTML, CSS, JavaScript, and GitHub Pages.",
    },
  },
  vi: {
    meta: {
      title: "Phan Ton Loc Nguyen | Portfolio",
      description:
        "Portfolio của Phan Ton Loc Nguyen, sinh viên năm cuối ngành Khoa học Máy tính quan tâm đến Software Engineering, AI, Computer Vision, IoT và hệ thống Cloud.",
    },
    nav: {
      about: "Giới thiệu",
      education: "Học vấn",
      skills: "Kỹ năng",
      projects: "Dự án",
      research: "Nghiên cứu & Giải thưởng",
      contact: "Liên hệ",
    },
    theme: {
      label: "Giao diện",
      system: "Tự động",
      light: "Sáng",
      dark: "Tối",
    },
    snapshot: {
      gpa: "GPA / 10.00",
      papers: "Bài báo nghiên cứu",
      awards: "Giải thưởng & chứng nhận",
      graduation: "Dự kiến tốt nghiệp",
    },
    hero: {
      eyebrow: "Sinh viên năm cuối ngành Khoa học Máy tính",
      title: "Xin chào, tôi là <span>Phan Ton Loc Nguyen</span>",
      description:
        "Tôi là sinh viên Công nghệ Thông tin, chuyên ngành Khoa học Máy tính tại Trường Đại học Công nghiệp Thành phố Hồ Chí Minh. Tôi quan tâm đến Software Engineering, Trí tuệ nhân tạo, Computer Vision, IoT và các hệ thống dựa trên Cloud.",
      viewProjects: "Xem dự án",
      downloadCv: "Tải CV",
      cardTitle: "Sẵn sàng thực tập",
      cardText: "AI/ML · Software Engineering · IoT · Computer Vision",
    },
    about: {
      eyebrow: "Giới thiệu",
      title: "Xây dựng các hệ thống phần mềm thực tế trong AI, IoT, Cloud và Web.",
      paragraph1:
        "Tôi là sinh viên năm cuối ngành Khoa học Máy tính, có kinh nghiệm thực hành qua các dự án học thuật, nghiên cứu và làm việc nhóm. Hiện tại, tôi tập trung xây dựng portfolio kỹ thuật thể hiện khả năng học hỏi, phát triển, tích hợp và tài liệu hóa các hệ thống phần mềm thực tế.",
      paragraph2:
        "Kinh nghiệm dự án của tôi bao gồm hệ thống Smart Door dùng ESP32 với xác thực vân tay, nhận diện khuôn mặt, tích hợp cloud API và dashboard web cục bộ. Tôi cũng có kinh nghiệm với các thí nghiệm phân loại văn bản dựa trên BERT và quy trình machine learning.",
    },
    profile: {
      title: "Hồ sơ",
      location: "<strong>Địa điểm:</strong> Thành phố Hồ Chí Minh, Việt Nam",
      university: "<strong>Trường:</strong> Trường Đại học Công nghiệp Thành phố Hồ Chí Minh",
      major: "<strong>Chuyên ngành:</strong> Khoa học Máy tính",
      status: "<strong>Trạng thái:</strong> Sinh viên năm cuối",
      gpa: "<strong>GPA:</strong> 8.70/10.00 · 3.68/4.00",
    },
    education: {
      eyebrow: "Học vấn",
      title: "Nền tảng học thuật",
      school: "Trường Đại học Công nghiệp Thành phố Hồ Chí Minh",
      degree: "Cử nhân Công nghệ Thông tin, chuyên ngành Khoa học Máy tính",
      graduation: "Dự kiến tốt nghiệp: 2026",
      gpa: "GPA tích lũy: <strong>8.70/10.00 · 3.68/4.00</strong>",
      classification: "Xếp loại học tập: <strong>Xuất sắc</strong>",
      current: "Hiện tại: sinh viên học kỳ cuối",
      remaining: "Còn lại: Khóa luận tốt nghiệp và Thực tập doanh nghiệp",
      scholarshipBadge: "Học bổng học tập",
      scholarshipTitle: "Học bổng khuyến khích học tập",
      scholarshipText:
        "Trong quá trình học tập tại Trường Đại học Công nghiệp Thành phố Hồ Chí Minh, tôi đã nhiều lần nhận học bổng khuyến khích học tập ở nhiều học kỳ, với mức học bổng dao động từ 30% đến 100% học phí.",
    },
    skills: {
      eyebrow: "Kỹ năng",
      title: "Kỹ năng kỹ thuật",
      programming: "Lập trình",
      ai: "AI / Machine Learning",
      backend: "Backend / Cloud ở mức project",
      frontend: "Nền tảng Web / Công cụ",
      embedded: "Nhúng / IoT",
    },
    projects: {
      eyebrow: "Dự án",
      title: "Dự án nổi bật",
      roleTitle: "Vai trò của tôi",
      demoVideo: "Video demo",
      comingSoon: "Sắp cập nhật",
      smartDoor: {
        type: "Dự án nhóm · IoT · Computer Vision · Cloud",
        title: "Smart Door System",
        description:
          "Hệ thống kiểm soát ra vào thông minh dùng ESP32, tích hợp xác thực vân tay, nhận diện khuôn mặt, giao diện cảm ứng TFT, dashboard web cục bộ và xác minh khuôn mặt trên cloud.",
        role:
          "Phát triển firmware ESP32, xây dựng dashboard web, tích hợp API nhận diện khuôn mặt trên cloud, thiết kế quy trình truy cập và viết tài liệu kỹ thuật.",
      },
      bert: {
        type: "Dự án học thuật / nghiên cứu · NLP · Machine Learning",
        title: "Phân loại văn bản dựa trên BERT",
        description:
          "Dự án machine learning sử dụng các mô hình dựa trên BERT cho bài toán phân loại văn bản, bao gồm tiền xử lý, huấn luyện mô hình, đánh giá và phân tích chỉ số.",
      },
      tracker: {
        type: "Dự án cá nhân · Cơ sở dữ liệu · Nền tảng Web",
        title: "Internship Application Tracker",
        description:
          "Dự án cá nhân dự kiến để theo dõi quá trình ứng tuyển thực tập, luyện tập thiết kế cơ sở dữ liệu quan hệ, truy vấn SQL Server và xây dựng giao diện web cơ bản bằng HTML/CSS/JavaScript.",
      },
    },
    research: {
      eyebrow: "Nghiên cứu & Giải thưởng",
      title: "Hoạt động học thuật",
      experienceTitle: "Kinh nghiệm nghiên cứu",
      experienceText:
        "Tham gia các hoạt động nghiên cứu khoa học liên quan đến xử lý ngôn ngữ tự nhiên, machine learning và phân loại văn bản bền vững. Có kinh nghiệm đọc paper, chuẩn bị thí nghiệm, đánh giá mô hình và trình bày kết quả kỹ thuật.",
      awardBadge: "Giải trình bày bài xuất sắc",
      aslTitle: "Deep Learning Based Real-Time Recognition of the ASL Alphabet from Hand Gestures",
      aslDescription:
        "Tháng 12 năm 2025, tôi cùng nhóm thực hiện bài báo nghiên cứu về computer vision này tại Hội thảo Sinh viên Nghiên cứu Khoa học cấp Khoa lần 2 năm 2025 của Trường Đại học Công nghiệp Thành phố Hồ Chí Minh. Bài báo so sánh các hướng tiếp cận deep learning cho nhận diện bảng chữ cái ASL theo thời gian thực từ cử chỉ bàn tay.",
      aslEvent:
        "<strong>Sự kiện:</strong> Hội thảo Sinh viên Nghiên cứu Khoa học cấp Khoa lần 2 năm 2025 - Khoa Công nghệ Thông tin, IUH",
      aslDate: "<strong>Thời gian:</strong> Tháng 12 năm 2025",
      aslAward: "<strong>Giải thưởng:</strong> Giải trình bày bài xuất sắc",
      aslAuthors:
        "<strong>Tác giả:</strong> Ngo Binh Xuyen, Phan Ton Loc Nguyen, Nguyen Quoc Viet, Le Thanh Dao, Le Thi Vinh Thanh",
      covidPromisingAward: "Giải triển vọng",
      covidPotentialAward: "Giải tiềm năng",
      covidTitle:
        "A Modular Two-Stage Deep Learning Pipeline for COVID-19 Screening and Lesion Localization from Chest X-ray Images",
      covidDescription:
        "Cũng trong tháng 12 năm 2025, tôi là đồng tác giả của bài báo nghiên cứu về medical imaging này tại cùng Hội thảo Sinh viên Nghiên cứu Khoa học cấp Khoa lần 2 năm 2025 của Trường Đại học Công nghiệp Thành phố Hồ Chí Minh. Bài báo đề xuất pipeline deep learning hai giai đoạn dạng module cho sàng lọc COVID-19 và định vị tổn thương từ ảnh X-quang ngực.",
      covidEvent:
        "<strong>Sự kiện:</strong> Hội thảo Sinh viên Nghiên cứu Khoa học cấp Khoa lần 2 năm 2025 - Khoa Công nghệ Thông tin, IUH",
      covidDate: "<strong>Thời gian:</strong> Tháng 12 năm 2025",
      covidAwards: "<strong>Giải thưởng:</strong> Giải triển vọng và Giải tiềm năng",
      covidAuthors:
        "<strong>Tác giả:</strong> Ngoc-Le Nguyen, Vu-Lam Nguyen, Minh-Tu Tran, Ton-Loc-Nguyen Phan, Van-Ninh Ngo, Quoc-Viet Nguyen",
      aiseiBadge: "Được chấp nhận tại AISEI 2026",
      aiseiTitle: "International Conference on Artificial Intelligence for Sustainable Engineering and Innovation",
      aiseiDescription:
        "Tháng 4 năm 2026, nhóm tiếp tục gửi và trình bày bài báo này tại AISEI 2026. Bài báo được chấp nhận, nhận các đánh giá double-blind tích cực, hoàn tất các thủ tục đăng ký bản quyền liên quan theo quy định cuộc thi/hội nghị và được cấp giấy chứng nhận tham gia.",
      aiseiPaperId: "<strong>Paper ID:</strong> #174 / 1571257524",
      aiseiConference:
        "<strong>Hội nghị:</strong> 2026 International Conference on Artificial Intelligence for Sustainable Engineering and Innovation (AISEI)",
      aiseiTrack: "<strong>Track:</strong> Healthcare Engineering and Biomedical AI",
      aiseiRole: "<strong>Vai trò:</strong> Tác giả / đồng tác giả của bài báo được chấp nhận",
      aiseiStatus: "<strong>Trạng thái:</strong> Được chấp nhận và đã trình bày trước hội đồng hội nghị",
      aiseiDate: "<strong>Ngày hội nghị:</strong> 27-28 tháng 4 năm 2026",
      aiseiLocation: "<strong>Địa điểm:</strong> Jadara University, Jordan",
      aiseiReview:
        "<strong>Đánh giá:</strong> Nhận phản hồi double-blind tích cực và điểm đánh giá tốt cho mức độ phù hợp/chất lượng trình bày",
      aiseiCopyright:
        "<strong>Quy trình bản quyền:</strong> Hoàn tất bước đăng ký bản quyền liên quan đến IEEE theo yêu cầu hội nghị",
      aiseiRegistration: "<strong>Đăng ký:</strong> Hoàn tất đăng ký hội nghị cho bài báo được chấp nhận",
      aiseiCertificate: "<strong>Chứng nhận:</strong> Giấy chứng nhận tham gia do AISEI 2026 cấp",
      edgePromisingAward: "Giải triển vọng",
      edgeCertificateBadge: "Giấy chứng nhận tham gia",
      edgeTitle: "An Event-Driven Edge AI System for Multi-Camera Surveillance",
      edgeDescription:
        "Tháng 5 năm 2026, tôi là đồng tác giả của bài báo nghiên cứu về Edge AI và computer vision này tại Hội thảo Sinh viên Nghiên cứu Khoa học lần 1 năm 2026 của Khoa Công nghệ Thông tin, Trường Đại học Công nghiệp Thành phố Hồ Chí Minh. Bài báo đề xuất hệ thống giám sát đa camera hướng sự kiện triển khai trên thiết bị biên cho giám sát thời gian thực, nhận diện khuôn mặt, theo dõi, đếm người và hợp nhất thông tin ở mức sự kiện.",
      edgeEvent:
        "<strong>Sự kiện:</strong> Hội thảo Sinh viên Nghiên cứu Khoa học lần 1 năm 2026 - Khoa Công nghệ Thông tin, IUH",
      edgeDate: "<strong>Thời gian:</strong> Tháng 5 năm 2026",
      edgeCertificateDate: "<strong>Ngày cấp chứng nhận:</strong> 22 tháng 5 năm 2026",
      edgeAward: "<strong>Giải thưởng:</strong> Giải triển vọng",
      edgeCertificate: "<strong>Chứng nhận:</strong> Giấy chứng nhận tham gia do Khoa Công nghệ Thông tin cấp",
      edgeAuthors: "<strong>Tác giả:</strong> Trần Minh Tú, Phan Tôn Lộc Nguyên, Nguyễn Ngọc Lễ",
      viewPaper: "Xem bài báo",
      viewCertificate: "Xem chứng nhận",
      awardsTitle: "Giải thưởng",
      awardsText:
        "Giải trình bày bài xuất sắc, Giải triển vọng và Giải tiềm năng tại các hội thảo sinh viên nghiên cứu khoa học và hoạt động nghiên cứu AI do Khoa Công nghệ Thông tin, Trường Đại học Công nghiệp Thành phố Hồ Chí Minh tổ chức.",
    },
    contact: {
      eyebrow: "Liên hệ",
      title: "Kết nối với tôi",
      linkedinPlaceholder: "Thêm hồ sơ LinkedIn của bạn",
    },
    footer: {
      text: "© 2026 Phan Ton Loc Nguyen. Xây dựng bằng HTML, CSS, JavaScript và GitHub Pages.",
    },
  },
};

const getTranslation = (language, key) =>
  key.split(".").reduce((value, part) => value?.[part], translations[language]);

const getSavedThemePreference = () => localStorage.getItem("portfolioTheme") || "system";

const updateThemeToggle = (themePreference) => {
  const activeLanguage = translations[document.documentElement.lang] ? document.documentElement.lang : "en";
  const themeLabel = translations[activeLanguage].theme[themePreference];

  themeToggle.textContent = themeLabel;
  themeToggle.dataset.themeCurrent = themePreference;
  themeToggle.setAttribute("aria-label", `${translations[activeLanguage].theme.label}: ${themeLabel}`);
};

const applyThemePreference = (themePreference) => {
  const activeTheme = themeModes.includes(themePreference) ? themePreference : "system";

  if (activeTheme === "system") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", activeTheme);
  }

  updateThemeToggle(activeTheme);
};

const setLanguage = (language) => {
  const activeLanguage = translations[language] ? language : "en";
  const metaDescription = document.querySelector('meta[name="description"]');

  document.documentElement.lang = activeLanguage;
  document.title = translations[activeLanguage].meta.title;

  if (metaDescription) {
    metaDescription.setAttribute("content", translations[activeLanguage].meta.description);
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translatedText = getTranslation(activeLanguage, element.dataset.i18n);

    if (translatedText) {
      element.textContent = translatedText;
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const translatedHtml = getTranslation(activeLanguage, element.dataset.i18nHtml);

    if (translatedHtml) {
      element.innerHTML = translatedHtml;
    }
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.langOption === activeLanguage;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  localStorage.setItem("portfolioLanguage", activeLanguage);
  updateThemeToggle(getSavedThemePreference());
};

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(navLinks.classList.contains("active")));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.langOption);
  });
});

themeToggle.addEventListener("click", () => {
  const currentTheme = getSavedThemePreference();
  const nextTheme = themeModes[(themeModes.indexOf(currentTheme) + 1) % themeModes.length];

  localStorage.setItem("portfolioTheme", nextTheme);
  applyThemePreference(nextTheme);
});

profilePhoto.addEventListener("error", () => {
  profilePhotoFrame.classList.add("photo-missing");
});

if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
  profilePhotoFrame.classList.add("photo-missing");
}

applyThemePreference(getSavedThemePreference());
setLanguage(localStorage.getItem("portfolioLanguage") || "en");
