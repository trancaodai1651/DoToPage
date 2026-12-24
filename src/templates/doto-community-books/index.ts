import { localize as t } from '../../data/localized';
import { createIndustryTemplate } from '../shared/industryTemplate';

export const template = createIndustryTemplate({
  id: "doto-community-books",
  brandName: "DoToCommunity",
  industry: "nonprofit",
  designStyle: "community-impact",
  defaultTheme: "light-clean",
  photo: "community",
  accent: "#1c6446",
  secondary: "#476a30",
  tags: ["Dự án cộng đồng", "Community Programs"],
  industryLabel: t("Dự án cộng đồng", "Community Programs", "地域支援活動", "커뮤니티 프로그램"),
  heroHeadline: t("Thêm một góc đọc cho trẻ em", "Make more room for children to read", "子どもたちに読書の場を", "아이들에게 더 많은 독서 공간을"),
  heroSubheadline: t("Hồ sơ minh họa cho dự án tủ sách cộng đồng, với mục tiêu, cách tham gia và phần báo cáo theo dõi.", "A sample community library campaign with goals, ways to take part and progress reporting.", "目標・参加方法・活動報告を掲載した図書支援の見本です。", "목표, 참여 방법, 진행 보고를 담은 지역 도서관 캠페인 예시입니다."),
  primaryCta: t("Tìm hiểu cách tham gia", "Explore ways to help", "参加方法を見る", "참여 방법 보기"),
  showcaseTitle: t("Cách đồng hành", "Ways to take part", "参加方法", "참여 방법"),
  offers: [
    { name: t("Góp sách", "Donate books", "本を寄付", "도서 기증"), description: t("Chọn sách phù hợp độ tuổi và tình trạng sử dụng.", "Choose age-appropriate books in good condition.", "年齢に合った状態の良い本を選びます。", "연령에 맞고 상태가 좋은 책을 선택합니다."), detail: "Sách thiếu nhi", price: "Theo đợt nhận" },
    { name: t("Tình nguyện", "Volunteer", "ボランティア", "자원봉사"), description: t("Đăng ký phân loại sách hoặc tổ chức buổi đọc.", "Help sort books or lead a reading session.", "本の分類や読み聞かせをサポート。", "도서 분류나 읽기 활동을 돕습니다."), detail: "Ca 2 giờ", price: "Đăng ký trước" },
    { name: t("Hỗ trợ tủ sách", "Sponsor a reading corner", "読書スペースを支援", "독서 공간 후원"), description: t("Xem danh mục kệ, sách và vận chuyển cần tài trợ.", "See the shelves, books and transport that need support.", "棚・本・輸送に必要な支援を確認。", "책장, 도서와 운송에 필요한 지원을 확인합니다."), detail: "Danh mục theo điểm", price: "Theo hạng mục" },
  ],
  features: [
    { icon: "BookOpen", title: t("Mục tiêu theo điểm trường", "Goals by school", "学校ごとの目標", "학교별 목표"), description: t("Công bố hạng mục và tiến độ của từng góc đọc.", "Publish item lists and progress for each reading corner.", "読書スペースごとの項目と進捗を掲載。", "독서 공간별 항목과 진행을 공개합니다.") },
    { icon: "FileText", title: t("Theo dõi phân bổ", "Track allocations", "配分を確認", "배분 추적"), description: t("Cập nhật số sách đã nhận, chuyển và bàn giao.", "Report books received, transported and delivered.", "受領・輸送・引渡し冊数を報告。", "접수, 운송, 전달 수량을 보고합니다.") },
    { icon: "Users", title: t("Phản hồi sau hoạt động", "Program feedback", "活動後のフィードバック", "활동 피드백"), description: t("Ghi nhận phản hồi của giáo viên và tình nguyện viên.", "Collect feedback from teachers and volunteers.", "先生とボランティアの意見を集めます。", "교사와 자원봉사자의 의견을 수집합니다.") },
  ],
  faqs: [
    { question: t("Trang này có nhận quyên góp thật không?", "Does this preview accept real donations?", "見本ページで寄付はできますか？", "예시 페이지에서 실제 기부를 받나요?"), answer: t("Đây là mẫu giao diện. Chương trình thật cần thông tin đơn vị tổ chức và kênh tiếp nhận chính thức.", "This is a template. A live campaign needs organizer details and an official donation channel.", "これは見本です。実際の活動には主催者情報と正式な寄付窓口が必要です。", "이 페이지는 예시입니다. 실제 캠페인은 운영 주체와 공식 기부 채널이 필요합니다.") },
  ],
});
