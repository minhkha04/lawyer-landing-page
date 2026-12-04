export type Entry = { title: string; description: string };
export type SiteContent = {
  isPublished: boolean; domain: string; name: string; role: string;
  intro: string; about: string; phone: string; email: string; zalo: string; address: string; hours: string;
  areas: Entry[]; services: Entry[]; values: Entry[]; process: Entry[]; faq: Entry[];
  trust: Entry[]; career: Entry[]; credentials: Entry[]; cases: Entry[]; testimonials: Entry[]; insights: Entry[];
};

// Nội dung mẫu. Chỉ thay bằng thông tin đã được công ty xác nhận trước khi xuất bản.
export const site: SiteContent = {
  isPublished: false, domain: "", name: "", role: "Công ty luật",
  intro: "Mỗi quyết định pháp lý quan trọng đều cần một điểm tựa rõ ràng. Chúng tôi lắng nghe bối cảnh thực tế, đối chiếu hồ sơ cẩn trọng và cùng bạn xác lập phương án xử lý phù hợp, minh bạch ngay từ bước đầu.",
  about: "Giá trị của hoạt động tư vấn không nằm ở những lời hứa hẹn, mà ở sự chuẩn xác khi nhận diện rủi ro và tính khả thi của giải pháp. Mọi vụ việc đều bắt đầu từ việc hiểu đúng bản chất sự việc, làm rõ các lựa chọn pháp lý và thống nhất phạm vi đồng hành trước khi triển khai.",
  phone: "", email: "", zalo: "", address: "", hours: "",
  areas: [
    {
      title: "Doanh nghiệp và quản trị nội bộ",
      description: "Tư vấn thành lập, tái cấu trúc, xây dựng điều lệ – quy chế quản trị, thỏa thuận cổ đông và kiểm soát tuân thủ thường xuyên.",
    },
    {
      title: "Hợp đồng và giao dịch thương mại",
      description: "Soạn thảo, rà soát rủi ro, chuẩn hóa điều khoản và hỗ trợ đàm phán hợp đồng kinh tế, hợp tác đầu tư, mua bán hàng hóa.",
    },
    {
      title: "Đất đai và bất động sản",
      description: "Tư vấn quyền sử dụng đất, chuyển nhượng – tặng cho tài sản gắn liền với đất và giải quyết tranh chấp đặt cọc, ranh giới.",
    },
    {
      title: "Lao động và nhân sự",
      description: "Xây dựng nội quy lao động, hợp đồng lao động, thỏa thuận bảo mật và xử lý kỷ luật, bất đồng lao động đúng trình tự.",
    },
    {
      title: "Dân sự, hôn nhân và gia đình",
      description: "Tư vấn quyền nhân thân, nghĩa vụ dân sự, thỏa thuận tài sản vợ chồng, thủ tục ly hôn và quyền lợi hợp pháp của con chung.",
    },
    {
      title: "Thừa kế và quản lý di sản",
      description: "Tư vấn lập di chúc hợp pháp, thủ tục khai nhận – phân chia di sản và giải quyết tranh chấp giữa những người đồng thừa kế.",
    },
  ],
  services: [
    {
      title: "Tư vấn và định hướng pháp lý",
      description: "Phân tích tình huống thực tế, đối chiếu quy định pháp luật hiện hành, chỉ rõ quyền – nghĩa vụ, rủi ro tiềm ẩn và phát hành ý kiến tư vấn định hướng phương án xử lý.",
    },
    {
      title: "Soạn thảo và rà soát văn bản",
      description: "Kiểm tra tính pháp lý của hồ sơ hiện có; soạn thảo và hiệu đính hợp đồng, đơn từ, công văn, di chúc hoặc bộ quy chế nội bộ nhằm phòng ngừa tranh chấp từ sớm.",
    },
    {
      title: "Đại diện ngoài tố tụng và hòa giải",
      description: "Đại diện theo ủy quyền làm việc với cơ quan có thẩm quyền, hoặc tham gia thương lượng, hòa giải với các bên liên quan để tìm phương án giải quyết thiện chí.",
    },
    {
      title: "Tranh tụng và giải quyết tranh chấp",
      description: "Cử luật sư bảo vệ quyền và lợi ích hợp pháp của khách hàng tại Tòa án nhân dân các cấp hoặc Trọng tài thương mại theo đúng phạm vi hợp đồng dịch vụ pháp lý.",
    },
  ],
  values: [
    {
      title: "Thấu hiểu bối cảnh",
      description: "Không áp dụng máy móc một công thức cho mọi hồ sơ. Chúng tôi lắng nghe mục tiêu thực tế và kiểm chứng từng tài liệu trước khi đưa ra nhận định.",
    },
    {
      title: "Nói rõ rủi ro",
      description: "Phân tích khách quan cả lợi thế lẫn điểm bất lợi của hồ sơ, giúp khách hàng nhìn rõ toàn cảnh thay vì những cam kết kết quả trái quy tắc nghề nghiệp.",
    },
    {
      title: "Minh bạch và bảo mật",
      description: "Thống nhất rõ phạm vi công việc, lộ trình và chi phí bằng hợp đồng trước khi thực hiện; tuân thủ nghiêm ngặt nghĩa vụ giữ bí mật thông tin khách hàng.",
    },
  ],
  process: [
    {
      title: "Tiếp nhận thông tin sơ bộ",
      description: "Lắng nghe tóm tắt sự việc, mục tiêu mong muốn và danh mục tài liệu hiện có thông qua kênh liên hệ chính thức hoặc buổi hẹn trực tiếp.",
    },
    {
      title: "Nghiên cứu và đánh giá hồ sơ",
      description: "Kiểm tra xung đột lợi ích, xem xét sơ bộ tài liệu – chứng cứ và đối chiếu quy định pháp luật để xác định khả năng tiếp nhận cùng hướng xử lý khả thi.",
    },
    {
      title: "Đề xuất phương án và ký hợp đồng",
      description: "Làm rõ phạm vi công việc, lộ trình dự kiến và báo phí thù lao minh bạch. Hai bên ký kết Hợp đồng dịch vụ pháp lý chính thức trước khi bắt đầu.",
    },
    {
      title: "Triển khai chuyên môn",
      description: "Luật sư phụ trách thực hiện soạn thảo văn bản, đại diện làm việc hoặc tham gia tố tụng; chủ động cập nhật tiến độ ở từng mốc quan trọng.",
    },
    {
      title: "Bàn giao và lưu trữ bảo mật",
      description: "Bàn giao đầy đủ kết quả công việc, hồ sơ pháp lý liên quan, thanh lý hợp đồng và thực hiện chế độ bảo mật thông tin theo quy định nghề nghiệp.",
    },
  ],
  faq: [
    {
      title: "Chi phí dịch vụ pháp lý được xác định như thế nào?",
      description: "Tùy tính chất vụ việc và khối lượng công việc, thù lao luật sư được tính theo giờ tư vấn, trọn gói theo từng giai đoạn cụ thể, hoặc gói tư vấn thường xuyên theo tháng cho doanh nghiệp. Mức phí thù lao và các lệ phí nhà nước (nếu có) luôn được tách bạch, thống nhất bằng văn bản trước khi thực hiện.",
    },
    {
      title: "Ở xa hoặc bận rộn có thể trao đổi tư vấn trực tuyến không?",
      description: "Có. Ngoài làm việc trực tiếp tại văn phòng, chúng tôi hỗ trợ trao đổi qua điện thoại, họp trực tuyến hoặc gửi ý kiến tư vấn bằng văn bản đối với nhu cầu định hướng ban đầu, rà soát hợp đồng và đánh giá hồ sơ.",
    },
    {
      title: "Cần chuẩn bị những gì trước buổi làm việc đầu tiên?",
      description: "Bạn nên chuẩn bị bản tóm tắt diễn biến sự việc theo mốc thời gian, danh mục các giấy tờ – hợp đồng – tin nhắn liên quan hiện có (bản sao hoặc ảnh chụp) và câu hỏi trọng tâm cần giải đáp. Lưu ý chỉ gửi tài liệu nhạy cảm qua kênh chính thức đã được xác nhận.",
    },
    {
      title: "Thông tin và tài liệu cung cấp có được bảo mật không?",
      description: "Giữ bí mật thông tin khách hàng là nghĩa vụ bắt buộc theo Luật Luật sư và Bộ Quy tắc Đạo đức và Ứng xử nghề nghiệp Luật sư Việt Nam. Mọi thông tin trao đổi và hồ sơ đều được quản lý nghiêm ngặt, không tiết lộ cho bên thứ ba nếu không có sự đồng ý bằng văn bản của khách hàng, trừ trường hợp pháp luật quy định khác.",
    },
    {
      title: "Công ty luật có cam kết thắng kiện hoặc bảo đảm kết quả không?",
      description: "Không. Quy tắc đạo đức nghề nghiệp luật sư nghiêm cấm việc hứa hẹn hay cam kết bảo đảm kết quả vụ việc. Phán quyết cuối cùng phụ thuộc vào chứng cứ khách quan, quy định pháp luật và cơ quan có thẩm quyền; cam kết của chúng tôi là sự chuẩn xác chuyên môn và nỗ lực bảo vệ tối đa quyền lợi hợp pháp của bạn.",
    },
    {
      title: "Liên hệ qua website hoặc điện thoại đã xác lập quan hệ Luật sư – Khách hàng chưa?",
      description: "Chưa. Nội dung trên website chỉ mang tính giới thiệu chung. Quan hệ dịch vụ pháp lý chính thức chỉ được xác lập sau khi hoàn tất kiểm tra xung đột lợi ích và hai bên ký kết Hợp đồng dịch vụ pháp lý bằng văn bản.",
    },
  ],
  trust: [], career: [], credentials: [], cases: [], testimonials: [], insights: [],
};

export const published = site.isPublished && /^https:\/\/[^/]+\/?$/.test(site.domain) && Boolean(site.name.trim() && (site.phone.trim() || site.email.trim() || site.zalo.trim()));
