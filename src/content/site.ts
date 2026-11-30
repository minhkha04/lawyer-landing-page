export type Entry = { title: string; description: string };
export type SiteContent = {
  isPublished: boolean; domain: string; name: string; role: string; portrait: string;
  intro: string; about: string; phone: string; email: string; zalo: string; address: string; hours: string;
  areas: Entry[]; services: Entry[]; values: Entry[]; process: Entry[]; faq: Entry[];
  trust: Entry[]; career: Entry[]; credentials: Entry[]; cases: Entry[]; testimonials: Entry[]; insights: Entry[];
};
export const site: SiteContent = {
  isPublished: false, domain: "", name: "", role: "Luật sư · Tư vấn pháp lý", portrait: "",
  intro: "Đồng hành cùng bạn để hiểu rõ quyền lợi, nhận diện rủi ro và tìm hướng giải quyết phù hợp.",
  about: "Mỗi vấn đề pháp lý đều cần được nhìn nhận trong bối cảnh riêng. Website này được xây dựng để giới thiệu cách tiếp cận, phạm vi hỗ trợ và quy trình trao đổi với luật sư.",
  phone: "", email: "", zalo: "", address: "", hours: "",
  areas: [
    {title:"Dân sự & hợp đồng",description:"Các vấn đề về nghĩa vụ, tài sản và tranh chấp hợp đồng."},
    {title:"Đất đai & nhà ở",description:"Quyền sử dụng đất, giao dịch và tranh chấp bất động sản."},
    {title:"Hôn nhân & gia đình",description:"Các vấn đề về quan hệ gia đình, tài sản và quyền lợi con."},
    {title:"Doanh nghiệp",description:"Pháp lý vận hành, giao dịch và quản trị rủi ro."},
    {title:"Lao động",description:"Quan hệ lao động, hợp đồng và giải quyết tranh chấp."},
    {title:"Thừa kế",description:"Di chúc, di sản và quyền lợi của người thừa kế."}
  ],
  services: [
    {title:"Tư vấn pháp luật",description:"Trao đổi, phân tích tình huống và phương án xử lý."},
    {title:"Rà soát & soạn thảo",description:"Đánh giá hồ sơ, hợp đồng và văn bản pháp lý."},
    {title:"Đàm phán & hòa giải",description:"Hỗ trợ tìm giải pháp phù hợp trong tranh chấp."},
    {title:"Đại diện & tranh tụng",description:"Phạm vi hỗ trợ được thống nhất theo từng vụ việc."}
  ],
  values: [
    {title:"Chính trực",description:"Đặt trách nhiệm nghề nghiệp và sự minh bạch lên hàng đầu."},
    {title:"Bảo mật",description:"Tôn trọng quyền riêng tư và thông tin của khách hàng."},
    {title:"Rõ ràng",description:"Thống nhất phạm vi công việc và chi phí trước khi thực hiện."}
  ],
  process: [
    {title:"Tiếp nhận",description:"Trao đổi nhu cầu và thông tin ban đầu."},
    {title:"Đánh giá",description:"Xem xét hồ sơ và khả năng tiếp nhận."},
    {title:"Thống nhất",description:"Trao đổi phương án, phạm vi và chi phí."},
    {title:"Đồng hành",description:"Thực hiện công việc và cập nhật theo thỏa thuận."}
  ],
  faq: [
    {title:"Chi phí tư vấn được xác định như thế nào?",description:"Phụ thuộc phạm vi công việc và độ phức tạp của vấn đề. Chi phí cần được thống nhất trước khi cung cấp dịch vụ."},
    {title:"Cần chuẩn bị gì khi gặp luật sư?",description:"Tóm tắt vấn đề, các mốc thời gian và tài liệu liên quan. Chỉ chia sẻ hồ sơ nhạy cảm qua kênh được thống nhất."},
    {title:"Có thể cam kết kết quả giải quyết vụ việc không?",description:"Không. Kết quả phụ thuộc tình tiết, chứng cứ, quy định pháp luật và cơ quan có thẩm quyền."}
  ],
  trust: [], career: [], credentials: [], cases: [], testimonials: [], insights: []
};
export const published = site.isPublished && /^https:\/\/[^/]+\/?$/.test(site.domain) && Boolean(site.name.trim() && (site.phone.trim() || site.email.trim() || site.zalo.trim()));
