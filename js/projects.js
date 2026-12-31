// Public-facing project descriptions. Keep private reports, datasets and credentials out of this file.
window.PORTFOLIO_PROJECTS = [
  {
    slug: "vietinfographicqa", title: "VietInfographicQA", year: "2026",
    type: "Graduation thesis", typeVi: "Khóa luận tốt nghiệp",
    categories: ["ai", "nlp", "cv", "research"],
    stack: ["Python", "Qwen VL", "PEFT / QLoRA", "ANLS", "Cloudflare Workers"],
    summary: "Vision-language research and a multi-model application for Vietnamese single- and multi-image infographic question answering.",
    summaryVi: "Nghiên cứu thị giác-ngôn ngữ và ứng dụng đa mô hình cho hỏi đáp infographic tiếng Việt đơn ảnh, đa ảnh.",
    cover: "assets/images/vinfqa-ui.png",
    gallery: [
      ["assets/images/vinfqa-ui.png", "Chat interface captured in a local mock state; no model inference result is shown."],
      ["assets/images/projects/vinfqa-lab.png", "Live Lab interface capture on 31 December 2026; status reflects capture time."],
      ["assets/images/projects/vinfqa-models.png", "Live Models interface capture on 31 December 2026; capabilities are a time-specific snapshot."],
      ["assets/images/projects/vinfqa-research.png", "Four-image Research workspace in a local mock state; not benchmark evidence."]
    ],
    diagram: ["Browser UI", "Cloudflare gateway", "Private inference", "Optional storage"],
    extraDiagrams: [
      ["Input and split checks", "PEFT / QLoRA training", "Multi-seed DEV CF", "ANLS analysis"]
    ],
    links: [
      ["Live demo", "https://ptlocnguyen.github.io/vinfqa-chat-web/"],
      ["Public UI code", "https://github.com/ptlocnguyen/vinfqa-chat-web"],
      ["SSRC paper", "https://ssrc.fit.iuh.edu.vn/conf/article/view/456"]
    ],
    sections: [
      ["Problem", "Vietnamese infographics combine text, charts, layout and visual context. The thesis studies both single-image and ordered multi-image question answering.", "Infographic tiếng Việt kết hợp văn bản, biểu đồ, bố cục và ngữ cảnh hình ảnh. Khóa luận khảo sát hỏi đáp đơn ảnh và đa ảnh có thứ tự."],
      ["Research design", "The December 2026 final thesis compares PEFT strategies across four investigated backbones, with controlled training budgets, data composition, LoRA scope and multi-seed runs. The related SSRC S3 paper studies a Qwen3-VL 4B question-only router with specialized QLoRA adapters; it is a distinct published experiment.", "Khóa luận Final tháng 12/2026 so sánh các chiến lược PEFT trên bốn backbone, kiểm soát ngân sách huấn luyện, thành phần dữ liệu, phạm vi LoRA và nhiều seed. Bài SSRC liên quan khảo sát bộ định tuyến chỉ dựa vào câu hỏi với Qwen3-VL 4B và các adapter QLoRA; đây là thực nghiệm công bố riêng."],
      ["My contribution", "I personally completed all technical work for the two-author thesis: research implementation, data processing, experimental design, training, fine-tuning, evaluation and system development. This does not make me the sole author of the thesis. I am the first author of the related four-author SSRC paper.", "Tôi trực tiếp thực hiện toàn bộ phần kỹ thuật của khóa luận hai tác giả: hiện thực nghiên cứu, xử lý dữ liệu, thiết kế thực nghiệm, huấn luyện, tinh chỉnh, đánh giá và phát triển hệ thống. Điều này không có nghĩa tôi là tác giả duy nhất. Tôi là tác giả đầu của bài SSRC bốn tác giả liên quan."],
      ["Application engineering", "The public application separates Chat, Research/Lab and model details. A browser sends validated requests through a Cloudflare gateway to private inference services. Model routing, token caps and response provenance are checked against capabilities. Authentication and optional image storage use explicit user choices; errors, quota and timeouts have visible paths. Component and browser tests use mocks without GPU inference.", "Ứng dụng công khai tách Chat, Research/Lab và trang thông tin mô hình. Browser gửi yêu cầu đã kiểm tra qua gateway Cloudflare tới dịch vụ suy luận riêng. Việc định tuyến, giới hạn token và provenance được đối chiếu với capability. Xác thực và lưu ảnh tùy chọn theo lựa chọn người dùng; lỗi, quota và timeout có luồng hiển thị. Kiểm thử thành phần và browser dùng mock, không gọi GPU."],
      ["Limits", "The four-seed figures below are screened DEV CF results using a GitHub-derived ANLS scorer, not a blind test or general deployment accuracy. The SSRC paper reports 73.72 versus 64.25 ANLS on a single-image test set that was consulted during development. Technical smoke success does not establish answer correctness. Production model availability and quota can change.", "Các số liệu bốn seed bên dưới thuộc DEV CF đã sàng lọc, dùng bộ chấm ANLS dẫn xuất từ GitHub; không phải blind test hay accuracy khi triển khai chung. Bài SSRC báo cáo 73,72 so với 64,25 ANLS trên tập kiểm tra đơn ảnh từng được tham khảo lúc phát triển. Smoke test kỹ thuật không chứng minh câu trả lời đúng. Trạng thái mô hình và quota production có thể thay đổi."]
    ],
    chart: {
      title: "Qwen2.5-VL-7B | mean equal-domain macro ANLS | screened DEV CF | four seeds",
      titleVi: "Qwen2.5-VL-7B | ANLS macro trung bình cân bằng hai miền | DEV CF đã sàng lọc | bốn seed",
      note: "Final thesis, Dec 2026. Each strategy: 1,208 updates and 4,832 sample visits. Percent; higher is better.",
      noteVi: "Khóa luận Final, 12/2026. Mỗi chiến lược: 1.208 bước cập nhật và 4.832 lượt mẫu. Đơn vị phần trăm; càng cao càng tốt.",
      values: [["Single-only", 57.05], ["Multi-only", 60.73], ["Uniform", 62.57], ["Balanced", 61.11]]
    }
  },
  {
    slug: "robust-multilabel-ie", title: "Robust Multi-Label Information Extraction", year: "2026",
    type: "NLP coursework / research study", typeVi: "Đồ án NLP / nghiên cứu học thuật",
    categories: ["ai", "nlp", "research"], stack: ["Python", "BERT", "PyTorch", "Co-teaching", "GCE", "ILACO"],
    summary: "A two-student study of noisy-label learning for multi-label relation classification on NYT-multi.",
    summaryVi: "Nghiên cứu nhóm hai sinh viên về học với nhãn nhiễu cho phân loại quan hệ đa nhãn trên NYT-multi.",
    diagram: ["NYT-multi", "BERT encoding", "Robust training", "Multi-label F1"],
    sections: [
      ["Problem", "Distant supervision introduces noisy relation labels. One sentence can express multiple relations; this project studies multi-label relation classification, not every information-extraction task.", "Giám sát từ xa tạo nhãn quan hệ nhiễu. Một câu có thể chứa nhiều quan hệ; dự án nghiên cứu phân loại quan hệ đa nhãn, không phải mọi tác vụ trích xuất thông tin."],
      ["Method", "The team report compares BERT baseline, Co-teaching with GCE, ILACO, and Co-teaching with ILACO. Data preparation produced 24-dimensional multi-hot labels and BERT inputs. The final report lists 56,195 training, 5,000 validation and 5,000 test examples.", "Báo cáo nhóm so sánh BERT baseline, Co-teaching với GCE, ILACO và Co-teaching với ILACO. Tiền xử lý tạo nhãn multi-hot 24 chiều và đầu vào BERT. Báo cáo ghi 56.195 mẫu train, 5.000 validation, 5.000 test."],
      ["My contribution", "The team report attributes literature review, data search, two model-training methods and a major share of manuscript drafting to me. Eighteen experiment notebooks were exported from my Kaggle account, but the export does not establish authorship of each cell or identify exactly which two methods I implemented. I therefore describe the study and reported results as team work.", "Bảng phân công nhóm ghi tôi tham gia tìm tài liệu, dữ liệu, huấn luyện hai phương pháp và viết phần lớn bản thảo. 18 notebook xuất từ tài khoản Kaggle của tôi, nhưng bản xuất không xác định tác giả từng cell hoặc chính xác hai phương pháp tôi làm. Vì vậy kết quả được trình bày ở mức nhóm."],
      ["Results and interpretation", "The combined Co-teaching + ILACO configuration led the reported macro F1 (0.8195), while the BERT baseline led micro F1 (0.9502). The report's broad claim that robust methods improve every metric conflicts with its table; no such claim is made here.", "Cấu hình Co-teaching + ILACO có F1 macro cao nhất trong bảng (0,8195), còn BERT baseline có F1 micro cao nhất (0,9502). Kết luận chung rằng phương pháp kháng nhiễu cải thiện mọi chỉ số mâu thuẫn với bảng; trang này không đưa ra kết luận đó."],
      ["Limits", "This is a coursework report and draft, not a confirmed publication. Saved notebook outputs and report tables were compared, but the experiments were not independently rerun. Some earlier notebooks used different single-label settings and are not merged into this multi-label comparison.", "Đây là báo cáo môn học và bản thảo, chưa có chứng cứ đã công bố. Output notebook và bảng báo cáo đã được đối chiếu nhưng chưa chạy lại độc lập. Một số notebook trước đó dùng cấu hình đơn nhãn khác và không được gộp vào so sánh đa nhãn."]
    ],
    chart: {
      title: "NYT-multi | team report | F1 by method",
      titleVi: "NYT-multi | báo cáo nhóm | F1 theo phương pháp",
      note: "Team-reported test results. F1 fractions are shown as percentages (0.8046 = 80.46%). Macro and micro F1 are different metrics; experiments not independently rerun.",
      noteVi: "Kết quả test do nhóm báo cáo. F1 được đổi sang phần trăm (0,8046 = 80,46%). F1 macro và micro khác nhau; chưa chạy lại độc lập.",
      values: [["BERT baseline", 80.46, 95.02], ["Co-teaching + GCE", 78.65, 94.06], ["ILACO", 69.47, 90.92], ["Co-teaching + ILACO", 81.95, 93.65]],
      series: ["Macro F1", "Micro F1"]
    }
  },
  {
    slug: "smart-door", title: "Smart Door Access Control", year: "2026",
    type: "Team AIoT coursework", typeVi: "Đồ án nhóm AIoT",
    categories: ["cv", "iot", "software"], stack: ["ESP32-S3", "C++", "FastAPI", "InsightFace", "Cloud Run"],
    summary: "An ESP32-S3 access module linking local PIN and fingerprint workflows to cloud-assisted face verification.",
    summaryVi: "Mô-đun truy cập ESP32-S3 kết hợp PIN, vân tay tại thiết bị với xác minh khuôn mặt trên cloud.",
    diagram: ["PIN / fingerprint / camera", "ESP32-S3", "Cloud Run face API", "Relay + access log"],
    sections: [
      ["Scope", "One Smart Door module used across IoT and cloud-computing courses. The broader team system also had a surveillance module; I did not work on its Raspberry Pi, YOLO or ByteTrack components.", "Một mô-đun Smart Door được dùng trong hai học phần IoT và cloud. Hệ thống nhóm còn có mô-đun giám sát; tôi không thực hiện các phần Raspberry Pi, YOLO hoặc ByteTrack của mô-đun đó."],
      ["My contribution", "I implemented Module 1 firmware and the local web administration dashboard, integrating the AS608 fingerprint sensor, OV5640 camera, ILI9341 TFT, relay, LittleFS logs and microSD snapshots. I connected device capture and dashboard communication to the cloud face-verification workflow.", "Tôi hiện thực firmware Module 1 và dashboard quản trị cục bộ; tích hợp cảm biến AS608, camera OV5640, TFT ILI9341, relay, log LittleFS và ảnh microSD. Tôi kết nối chụp ảnh từ thiết bị và giao tiếp dashboard với luồng xác minh khuôn mặt trên cloud."],
      ["Architecture", "PIN and fingerprint access are local. Face images are sent to a FastAPI service on Google Cloud Run using InsightFace; inference does not run on the ESP32. Device and dashboard exchange data through REST and WebSocket paths.", "PIN và vân tay được xử lý cục bộ. Ảnh khuôn mặt gửi tới dịch vụ FastAPI trên Google Cloud Run dùng InsightFace; ESP32 không chạy suy luận khuôn mặt. Thiết bị và dashboard giao tiếp qua REST và WebSocket."],
      ["Limits", "The project reports and source show implementation, but this portfolio does not claim measured face-model accuracy, independent hardware reliability testing or commercial deployment. Both source repositories remain private.", "Báo cáo và source cho thấy phần hiện thực, nhưng portfolio không tuyên bố độ chính xác mô hình, độ tin cậy phần cứng được kiểm thử độc lập hay triển khai thương mại. Hai repository source vẫn private."]
    ]
  },
  {
    slug: "covid-xray", title: "COVID-19 Screening & Lesion Localization", year: "2026",
    type: "Published research + application", typeVi: "Nghiên cứu đã công bố + ứng dụng",
    categories: ["ai", "cv", "research", "software"], stack: ["DenseNet-121", "YOLO", "FastAPI", "ONNX", "JavaScript"],
    summary: "A two-stage chest X-ray research pipeline and a web/API demo for screening and lesion localization.",
    summaryVi: "Pipeline nghiên cứu X-quang ngực hai giai đoạn và demo web/API cho sàng lọc, định vị tổn thương.",
    diagram: ["Chest X-ray", "Screening model", "Conditional detector", "Boxes + report"],
    links: [["IEEE DOI", "https://doi.org/10.1109/AISEI68628.2026.11572917"], ["Public web code", "https://github.com/ptlocnguyen/lung-ai-web"]],
    sections: [
      ["Research system", "The published team paper describes DenseNet-121 screening followed conditionally by YOLOv12x lesion localization. These are research results on specified datasets, not a certified clinical diagnostic system.", "Bài báo nhóm mô tả sàng lọc bằng DenseNet-121 rồi định vị tổn thương có điều kiện bằng YOLOv12x. Đây là kết quả nghiên cứu trên dữ liệu được mô tả, không phải hệ thống chẩn đoán lâm sàng được chứng nhận."],
      ["My evidenced contribution", "I am the fourth author of the IEEE AISEI 2026 paper. My GitHub history supports work on model-serving APIs and a web demo: a classification endpoint, a detection endpoint and a browser interface showing results. It does not by itself prove that I trained the published model checkpoints.", "Tôi là tác giả thứ tư của bài IEEE AISEI 2026. Lịch sử GitHub hỗ trợ vai trò ở API phục vụ mô hình và demo web: endpoint phân loại, endpoint phát hiện và giao diện kết quả. Dấu vết này không tự chứng minh tôi huấn luyện các checkpoint trong bài báo."],
      ["Published results and limits", "The paper reports DenseNet-121 screening accuracy of 99.0% on its COVID-19 Radiography setting and YOLOv12x localization mAP@0.5 of 0.449 on SIIM-FISABIO-RSNA. These are team-reported metrics on different tasks and datasets; they must not be combined into one accuracy figure. The demo's deployed weights have not been proven identical to the published research models.", "Bài báo báo cáo DenseNet-121 đạt accuracy 99,0% ở thiết lập COVID-19 Radiography và YOLOv12x đạt mAP@0.5 là 0,449 trên SIIM-FISABIO-RSNA. Đây là metric nhóm trên hai tác vụ, bộ dữ liệu khác nhau; không gộp thành một số accuracy. Chưa chứng minh trọng số demo trùng hoàn toàn mô hình nghiên cứu đã công bố."]
    ]
  },
  {
    slug: "asl-alphabet", title: "ASL Alphabet Recognition", year: "2026",
    type: "Published journal research", typeVi: "Nghiên cứu tạp chí đã công bố",
    categories: ["ai", "cv", "research"], stack: ["Python", "OpenCV", "ViT", "YOLO", "Cross-domain evaluation"],
    summary: "A comparative study of classification and detection models for ASL alphabet recognition under domain shift.",
    summaryVi: "Nghiên cứu so sánh mô hình phân loại và phát hiện chữ cái ASL trong điều kiện lệch miền dữ liệu.",
    diagram: ["Hand image / video", "Classifier or detector", "Cross-domain tests", "Video metrics"],
    links: [["IJIES DOI", "https://doi.org/10.22266/ijies2026.0831.25"]],
    sections: [
      ["Research scope", "The published study compares five classifiers and three detectors using benchmark, cross-domain and real-time video protocols. It studies static ASL alphabet recognition, not complete sign-language translation.", "Bài báo so sánh năm mô hình phân loại và ba mô hình phát hiện qua benchmark, đánh giá khác miền và video thời gian thực. Bài toán là chữ cái ASL tĩnh, không phải dịch toàn bộ ngôn ngữ ký hiệu."],
      ["My documented role", "I am the second author. The paper's author-contribution statement lists me for conceptualization, software, investigation, data curation and visualization. It does not assign methodology, validation, formal analysis or original-draft writing to me.", "Tôi là tác giả thứ hai. Phần đóng góp tác giả liệt kê tôi ở conceptualization, software, investigation, data curation và visualization; không ghi tôi ở methodology, validation, formal analysis hoặc viết bản thảo đầu."],
      ["Results and caution", "The paper reports a large benchmark-to-cross-domain drop for several classifiers. Classification accuracy and detection mAP are different measures and are not compared as one score. A later technical re-examination notes possible cross-domain image overlap; interpretation of independence requires follow-up with the research team.", "Bài báo ghi nhận nhiều mô hình phân loại giảm mạnh từ benchmark sang tập khác miền. Accuracy phân loại và mAP phát hiện là hai thước đo khác nhau. Rà soát kỹ thuật sau công bố ghi nhận khả năng trùng ảnh giữa các tập; cần đối chiếu thêm với nhóm trước khi khẳng định độc lập hoàn toàn."]
    ]
  },
  {
    slug: "fitness-training", title: "Fitness Training Application", year: "2025",
    type: "Team coursework", typeVi: "Đồ án nhóm",
    categories: ["cv", "software"], stack: ["Python", "MediaPipe Pose", "Flask", "Unity"],
    summary: "Server-side pose analysis for exercise repetition counting and movement-form feedback in a Unity app.",
    summaryVi: "Phân tích tư thế phía server để đếm lượt tập và phản hồi động tác trong ứng dụng Unity.",
    diagram: ["Camera frames", "MediaPipe landmarks", "Angles + states", "Unity feedback"],
    sections: [
      ["My contribution", "I implemented the pose-analysis component using body landmarks, joint-angle calculations and movement-state logic for repetition counting and form feedback. I connected analysis outputs to the team's Unity application.", "Tôi hiện thực thành phần phân tích tư thế bằng landmark cơ thể, tính góc khớp và trạng thái chuyển động để đếm lượt, phản hồi động tác. Tôi kết nối đầu ra phân tích với ứng dụng Unity của nhóm."],
      ["Architecture and limits", "The pose model runs on a Python/Flask backend, not inside the Unity client. The course report covers exercises such as squat and plank. No validated clinical or coaching-effectiveness metric is claimed.", "Mô hình tư thế chạy trên backend Python/Flask, không nằm trong Unity client. Báo cáo học phần có các bài tập như squat và plank. Không tuyên bố metric lâm sàng hay hiệu quả huấn luyện đã được xác minh."]
    ]
  },
  {
    slug: "artflow", title: "ArtFlow POS", year: "2026",
    type: "Independent software project", typeVi: "Dự án phần mềm độc lập",
    categories: ["software", "iot"], stack: ["JavaScript", "Cloudflare Workers", "D1", "Google Apps Script"],
    summary: "Internal retail operations software for MONKI, covering products, orders, inventory and purchasing.",
    summaryVi: "Phần mềm vận hành bán lẻ nội bộ cho MONKI, gồm sản phẩm, đơn hàng, kho và mua hàng.",
    diagram: ["Browser workspace", "Cloudflare Worker", "D1 operations", "Google services"],
    links: [["Public code", "https://github.com/ptlocnguyen/ArtFlow"]],
    sections: [
      ["My contribution", "I independently developed the internal application. Its public source documents a browser workspace for products, inventory, sales orders, purchasing, reports and role-aware administration.", "Tôi độc lập phát triển ứng dụng nội bộ. Source công khai mô tả workspace trình duyệt cho sản phẩm, kho, đơn bán, mua hàng, báo cáo và quản trị theo vai trò."],
      ["Architecture", "A vanilla JavaScript frontend calls a Cloudflare Worker. D1 stores operational data; Google Apps Script supports selected account and document workflows. The public portfolio does not show business records or live credentials.", "Frontend JavaScript thuần gọi Cloudflare Worker. D1 lưu dữ liệu nghiệp vụ; Google Apps Script hỗ trợ một số luồng tài khoản và tài liệu. Portfolio không hiển thị dữ liệu kinh doanh hoặc credential."]
    ]
  },
  {
    slug: "vocanest", title: "VocaNest", year: "2026",
    type: "Web application", typeVi: "Ứng dụng web",
    categories: ["software"], stack: ["JavaScript", "Google Apps Script", "Cloudflare Workers"],
    summary: "A vocabulary and TOEIC practice app with flashcards, quizzes and a serverless API proxy.",
    summaryVi: "Ứng dụng học từ vựng và luyện TOEIC với flashcard, bài luyện tập và API proxy serverless.",
    cover: "assets/images/projects/vocanest-auth.png",
    gallery: [["assets/images/projects/vocanest-auth.png", "VocaNest authentication screen captured from a local UI review."]],
    diagram: ["Browser app", "Cloudflare proxy", "Apps Script", "Google Sheets"],
    links: [["Live demo", "https://ptlocnguyen.github.io/VocaNest/"], ["Public code", "https://github.com/ptlocnguyen/VocaNest"]],
    sections: [
      ["Product", "Users can build vocabulary sets, review flashcards, practice quizzes and TOEIC reading/grammar. The public application also supports account flows and import workflows.", "Người dùng tạo bộ từ vựng, ôn flashcard, làm quiz và luyện đọc/ngữ pháp TOEIC. Ứng dụng công khai còn có luồng tài khoản và nhập dữ liệu."],
      ["Implementation", "The frontend uses plain JavaScript; a Cloudflare Worker proxies API calls to Google Apps Script and Google Sheets. The screenshot is a real local UI capture, not a synthetic product mockup.", "Frontend dùng JavaScript thuần; Cloudflare Worker chuyển tiếp API đến Google Apps Script và Google Sheets. Ảnh là màn hình UI thật chụp khi kiểm tra local, không phải mockup sản phẩm tổng hợp."]
    ]
  },
  {
    slug: "karem", title: "KAREM Reservation Manager", year: "2025",
    type: "Team software coursework", typeVi: "Đồ án phần mềm nhóm",
    categories: ["software"], stack: ["Java Swing", "JDBC", "SQL Server", "UML"],
    summary: "A Java desktop application for restaurant reservations and related management workflows.",
    summaryVi: "Ứng dụng Java desktop cho đặt bàn nhà hàng và các quy trình quản lý liên quan.",
    diagram: ["Swing desktop UI", "Service logic", "JDBC", "SQL Server"],
    sections: [
      ["Problem and solution", "The team project models restaurant reservation and order workflows that were previously recorded manually. The report includes use cases, sequence diagrams, database design and application testing.", "Đồ án nhóm mô hình hóa quy trình đặt bàn, gọi món từng được ghi chép thủ công. Báo cáo có use case, sequence diagram, thiết kế cơ sở dữ liệu và kiểm thử ứng dụng."],
      ["Implementation and role", "The application uses Java Swing and JDBC with SQL Server. The team report names me among the developers and on some test cases, but a complete individual feature breakdown has not been verified; this case study keeps system features at team level.", "Ứng dụng dùng Java Swing, JDBC và SQL Server. Báo cáo nhóm nêu tên tôi trong nhóm phát triển và một số ca kiểm thử, nhưng chưa xác minh đầy đủ phân công từng tính năng; trang này giữ mô tả chức năng ở mức nhóm."]
    ]
  },
  {
    slug: "vihos-study", title: "ViHOS Reproduction Study", year: "",
    type: "Academic reproduction", typeVi: "Tái hiện học thuật",
    categories: ["ai", "nlp", "research"], stack: ["Vietnamese NLP", "Span detection", "PhoBERT", "XLM-R"],
    summary: "A course study reproducing Vietnamese offensive and hate-speech span detection experiments.",
    summaryVi: "Bài học phần tái hiện thực nghiệm phát hiện đoạn văn bản xúc phạm và thù hận tiếng Việt.",
    diagram: ["Vietnamese comments", "Span labels", "Sequence tagging", "Span-level evaluation"],
    sections: [
      ["Scope", "This was an academic reproduction and comparison with the original ViHOS research. The original dataset and original paper were created by other researchers; I do not claim their authorship or dataset creation.", "Đây là bài tái hiện học thuật và so sánh với nghiên cứu ViHOS gốc. Bộ dữ liệu và bài báo gốc do nhóm nghiên cứu khác tạo; tôi không nhận là tác giả hoặc người tạo dữ liệu đó."],
      ["Study workflow", "The course report examines offensive/hate-speech span detection, sequence tagging and the difference between reproduced settings and the original paper's reported setup. It discusses PhoBERT/XLM-R baselines and resource constraints.", "Báo cáo học phần khảo sát phát hiện span xúc phạm/thù hận, gắn nhãn chuỗi và khác biệt giữa cấu hình tái hiện với bài gốc. Nội dung có PhoBERT/XLM-R và giới hạn tài nguyên."],
      ["Limits", "The provided report contains copied passages from the original study. Its first-person claims about creating ViHOS are not used as my contribution. No course result is presented as a new published paper.", "Báo cáo được cung cấp có đoạn sao chép từ nghiên cứu gốc. Các câu xưng tác giả tạo ViHOS không được dùng làm đóng góp của tôi. Không trình bày kết quả học phần như bài báo mới đã công bố."]
    ]
  }
];
