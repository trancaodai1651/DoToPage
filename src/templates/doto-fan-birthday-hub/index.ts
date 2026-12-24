import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { circleReference, sampleSchedule } from '../shared/doohSource';
import { socials } from '../shared/showcaseFields';
import { campaign } from './campaign';

export default defineShowcaseTemplate({
  id: 'doto-fan-birthday-hub', brandName: "DoToBirthday Project", industry: 'dooh-media',
  designStyle: 'bento-modern', defaultTheme: 'paper-warm', accentHex: '#7c476f', secondaryHex: '#426970',
  tags: ["DoToBirthday Project","Fandom","Roadshow","LED","CIRCLE M","Cùng lên đèn cho ngày sinh nhật"],
  heroHeadline: t("Cùng lên đèn cho ngày sinh nhật", "Light up their birthday together", "誕生日をみんなで照らそう", "생일을 함께 밝혀요"),
  heroSubheadline: t("Một trang trung tâm cho fanclub, từ chọn màn hình và chốt ngân sách đến ngày chiếu và album cộng đồng.", "A fanclub hub from selecting a screen and budgeting to screening day and the community album.", "画面選びと予算から上映日、記念アルバムまで案内するファンクラブ企画ページです。", "화면 선택과 예산부터 상영일, 공동 앨범까지 안내하는 팬클럽 페이지입니다."),
}, {
  variant: 'fan-hub', intro: 'fan-birthday-led',
  facts: [],
  itemsTitle: t("Lịch dự án mẫu", "Sample project calendar", "企画日程の例", "프로젝트 일정 예시"),
  itemsDisplay: 'timeline', sectionOrder: ['items', 'links'],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(20), note: sampleSchedule,
  items: [
    {
      title: t("Chốt mục tiêu và mức đóng góp", "Set the goal and contribution level", "目的と参加金額を決める", "목표와 참여 금액 결정"),
      description: t("Công bố báo giá theo hạng mục, quỹ dự phòng và cách xử lý số dư.", "Publish line items, contingency and how any surplus will be handled.", "費目、予備費、残金の扱いを公開します。", "비용 항목, 예비비, 잔액 처리 방법을 공개합니다."),
      meta: t("T−21", "T−21", "T−21", "T−21"),
    },
    {
      title: t("Duyệt video, thử trên màn", "Approve and test the video", "映像を承認してテスト", "영상 승인 및 테스트"),
      description: t("Chốt bộ ảnh được phép sử dụng rồi thử vùng chữ và độ tương phản.", "Confirm cleared images and test the text safe area and contrast.", "使用許可済み画像、文字の安全領域、コントラストを確認します。", "사용 허가 이미지, 문구 안전 영역, 대비를 확인합니다."),
      meta: t("T−5", "T−5", "T−5", "T−5"),
    },
    {
      title: t("Chiếu và chụp ảnh nhóm", "Screening and group photo", "上映と集合写真", "상영 및 단체 사진"),
      description: t("Cập nhật điểm hẹn và đầu mối tại chỗ trước giờ chiếu.", "Publish the meeting point and the on-site contact before screening.", "上映前に集合場所と現地担当を案内します。", "상영 전에 집결 지점과 현장 담당자를 안내합니다."),
      meta: t("T0 · 18:30", "T0 · 18:30", "T0 · 18:30", "T0 · 18:30"),
      photo: 'fan-checkin',
    },
    {
      title: t("Gửi album và đối soát", "Share the album and reconcile costs", "アルバム公開と精算", "앨범 공개 및 정산"),
      description: t("Gửi album, clip toàn vòng và bảng chi theo hạng mục cho thành viên.", "Share the album, full-loop video and itemized spending with members.", "アルバム、全編動画、費目別支出を参加者へ共有します。", "앨범, 전체 재생 영상, 항목별 지출을 참여자와 공유합니다."),
      meta: t("T+2", "T+2", "T+2", "T+2"),
    },
  ],
}, campaign);
