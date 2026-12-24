import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-fan-planner', brandName: "DoToFan Planner", industry: 'dooh-media',
  designStyle: 'community-impact', defaultTheme: 'paper-warm', accentHex: '#38704f', secondaryHex: '#426970',
  tags: ["kế hoạch fan project","dự trù","góp quỹ"],
  heroHeadline: t("Lên kế hoạch trước khi góp quỹ", "Plan before crowdfunding", "募金前に企画を立てる", "모금 전에 프로젝트 계획 세우기"),
  heroSubheadline: t("Chia công việc cho nhóm tài chính, nhóm nội dung và đầu mối liên hệ màn hình.", "Assign owners for budget, production and screen booking.", "予算、制作、スクリーン手配の担当を決めます。", "예산, 콘텐츠 제작, 전광판 섭외 담당을 정합니다."),
}, {
  variant: 'media-planning',
  intro: 'fan-checkin',
  facts: [],
  itemsTitle: t("Bảng phân công mẫu", "Example ownership sheet", "担当表（サンプル）", "담당표 예시"),
  itemsDisplay: 'table', sectionOrder: ["steps","items","links"],
  primarySection: 'steps',
  socials: [socials.facebook, socials.instagram, socials.zalo, socials.email],
  source: circleReference(20),
  items: [
    {
      title: t("Thủ quỹ · dự trù và đối soát", "Treasurer · estimate and reconcile", "会計担当・予算と精算", "회계 담당 · 예산과 정산"), meta: t("T−21", "T−21", "T−21", "T−21"),
      description: t("Tách tiền thuê màn, sản xuất và dự phòng. Thống nhất cách cập nhật thu chi và xử lý số dư.", "Separate screen rental, production and contingency. Agree how to report expenses and handle remaining funds.", "画面使用料、制作費、予備費を分け、収支報告と残額の扱いを決めます。", "화면 대여, 제작, 예비비를 구분하고 지출 보고와 잔액 처리를 정합니다."),
    },
    {
      title: t("Nhóm nội dung · quyền dùng và duyệt", "Content team · permissions and approval", "制作担当・利用許可と承認", "콘텐츠 팀 · 사용 권한과 승인"), meta: t("T−10", "T−10", "T−10", "T−10"),
      description: t("Xác nhận quyền dùng ảnh, kiểm tra tên nghệ sĩ và khóa bản video cuối theo thông số màn.", "Confirm image usage rights, check the artist’s name and lock the file to screen specifications.", "素材の利用許可と出演者名を確認し、画面仕様に合わせた映像を確定します。", "이미지 사용 권한과 아티스트 이름을 확인하고 화면 규격에 맞춘 파일을 확정합니다."),
    },
  ],
  stepsTitle: t("Bắt đầu dự án fan", "Start a fan project", "ファン企画を始める", "팬 프로젝트 시작"),
  steps: [
    {
      title: t("Chốt phạm vi", "Set the scope", "企画範囲を決める", "범위 결정"),
      description: t("Chọn thành phố, ngày kỷ niệm và loại màn trước khi mở góp quỹ.", "Pick city, occasion and screen type before fundraising.", "募集前に都市、記念日、画面の種類を選びます。", "모금 전에 도시, 기념일, 화면 종류를 선택합니다."),
    },
    {
      title: t("Hỏi trước về bàn giao", "Ask about the handoff", "納品内容を確認", "전달 자료 사전 확인"),
      description: t("Chốt số ảnh, độ dài clip và thời điểm gửi lại cho cộng đồng.", "Agree on photo count, clip length and when fans will receive them.", "写真数、動画の長さ、共有日を決めます。", "사진 수, 영상 길이, 팬 공개 날짜를 정합니다."),
    },
  ],
}, campaign);
