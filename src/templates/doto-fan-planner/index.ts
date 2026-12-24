import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-fan-planner", brandName: "DoToFan Planner", industry: "dooh-media",
  designStyle: "community-impact", defaultTheme: "light-clean", accentHex: "#34674c", secondaryHex: '#496457',
  tags: ["Lên lịch fan project theo từng bước","Plan a fan project step by step","LED","Fandom","DOOH"],
  heroHeadline: t("Lên lịch fan project theo từng bước", "Plan a fan project step by step", "ファン企画を段階ごとに準備", "팬 프로젝트를 단계별로 준비"),
  heroSubheadline: t("Trang kế hoạch dành cho fanbase, có danh mục kênh phát, tiến độ duyệt nội dung và đầu mối điều phối.", "A fanbase planning page with media channels, approval milestones and organizer contacts.", "媒体・素材の承認日・運営窓口を整理するファン企画ページです。", "매체, 콘텐츠 승인 일정과 운영 연락처를 정리하는 팬 프로젝트 페이지입니다."),
}, {
  variant: "media-planning",
  intro: "fan-event",
  facts: [],
  itemsTitle: t("Kênh triển khai", "Campaign channels", "展開媒体", "집행 채널"),
  socials: [socials.facebook, socials.zalo, socials.email],
  items: [
    {
      title: t("Màn LED sinh nhật", "Birthday LED screen", "誕生日のLED広告", "생일 LED 광고"), meta: t("Ống kính ngang", "Landscape format", "Landscape format", "Landscape format"),
      description: t("Đưa ngày dự kiến, số phiên chiếu và yêu cầu phụ đề vào checklist.", "Include planned date, number of screenings, and subtitle requirements.", "Include planned date, number of screenings, and subtitle requirements.", "Include planned date, number of screenings, and subtitle requirements."), photo: "city-led",
    },
    {
      title: t("Ảnh fan project", "Fan project photo guide", "ファン企画の撮影ガイド", "팬 프로젝트 촬영 안내"), meta: t("Tư liệu tổng hợp", "Community album", "Community album", "Community album"),
      description: t("Ghi các góc chụp, thời hạn gửi và cách ghi nguồn hình ảnh.", "Include shot angles, submission deadlines and photo credit instructions.", "Include shot angles, submission deadlines and photo credit instructions.", "Include shot angles, submission deadlines and photo credit instructions."), photo: "fan-event",
    },
  ],
  stepsTitle: t("Các bước triển khai", "Campaign steps", "実施ステップ", "진행 단계"),
  steps: [
    { title: t("Chốt brief", "Lock the brief", "企画を確定", "기획 확정"), description: t("Xác nhận thông điệp, nơi chiếu và người duyệt.", "Confirm message, location and reviewer.", "メッセージ、場所、承認者を確定。", "메시지, 위치와 승인자를 확정합니다.") },
    { title: t("Duyệt file", "Review artwork", "素材を承認", "소재 승인"), description: t("Kiểm tra thông số, phụ đề và quyền sử dụng tư liệu.", "Review specs, subtitles and usage permissions.", "仕様、字幕、素材の利用許可を確認。", "사양, 자막과 사용 허가를 확인합니다.") },
    { title: t("Nghiệm thu", "Review delivery", "実施を確認", "집행 확인"), description: t("Thu ảnh theo mốc thời gian và ghi nhận kết quả.", "Collect photos on schedule and record results.", "予定に沿って写真を集め、結果を記録。", "일정에 따라 사진을 모으고 결과를 기록합니다.") },
  ],
});
