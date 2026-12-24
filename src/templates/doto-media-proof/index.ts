import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-media-proof', brandName: "DoToMedia Proof", industry: 'dooh-media',
  designStyle: 'industrial-spec', defaultTheme: 'light-clean', accentHex: '#2e695e', secondaryHex: '#426970',
  tags: ["nghiệm thu","ảnh và clip","proof of play"],
  heroHeadline: t("Nghiệm thu từng điểm phát", "Verify every placement", "放映地点ごとに確認", "송출 위치별 검수"),
  heroSubheadline: t("Đối chiếu lịch đã đặt với thời gian phát thực tế, ảnh và clip theo từng điểm.", "Match the booked schedule to actual playback, photos and clips per placement.", "予約枠と実際の放映時刻、写真、動画を地点別に照合します。", "예약 편성과 실제 송출 시간, 사진, 영상을 위치별로 대조합니다."),
}, {
  variant: 'proof-ledger',
  intro: 'media-proof',
  facts: [],
  itemsTitle: t("Sổ bàn giao tư liệu mẫu", "Example proof ledger", "納品記録（サンプル）", "증빙 전달 내역 예시"),
  itemsDisplay: 'table', sectionOrder: ["items","steps","links"],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(21),
  items: [
    {
      title: t("Ảnh toàn cảnh và clip trọn vòng", "Wide shot and full-loop clip", "全景写真と全編映像", "전경 사진과 전체 재생 영상"), meta: t("HCM–01 · LED", "HCM–01 · LED", "HCM–01 · LED", "HCM–01 · LED"),
      description: t("Kèm thời điểm chụp, mã màn và tình trạng phát. Ghi rõ trường hợp bị che khuất.", "Include timestamp, screen ID and playback status. Flag obstructions.", "撮影時刻、画面ID、放映状況を記録し、遮蔽があれば明記します。", "촬영 시각, 화면 ID, 송출 상태를 기록하고 가림 현상을 표시합니다."),
      facts: [
        { label: t("Đối chiếu", "Reconcile", "照合", "대조"), value: t("18:30 → 18:31", "18:30 → 18:31", "18:30 → 18:31", "18:30 → 18:31") },
      ],
    },
    {
      title: t("Ảnh cận màn và ảnh định vị", "Screen detail and location shot", "画面の寄りと設置場所", "화면과 위치 사진"), meta: t("MALL–02 · LCD", "MALL–02 · LCD", "MALL–02 · LCD", "MALL–02 · LCD"),
      description: t("Ghép ảnh nội dung với ảnh biển tầng để dễ nhận diện đúng thiết bị.", "Pair the creative close-up with a floor sign to identify the device.", "表示内容の寄り写真と階表示を組み合わせて端末を特定します。", "소재 사진과 층 안내 표지 사진을 함께 제공해 기기를 식별합니다."),
      facts: [
        { label: t("Bộ tư liệu", "Evidence set", "資料セット", "자료 세트"), value: t("02", "02", "02", "02") },
      ],
    },
    {
      title: t("Tư liệu được phép chia sẻ", "Approved partner assets", "共有許可済みの素材", "공유 허가 자료"), meta: t("PR–01", "PR–01", "PR–01", "PR–01"),
      description: t("Tách thư mục gửi nội bộ và bản đã có quyền dùng trên kênh đối tác.", "Separate internal evidence from assets approved for partner publication.", "社内用の資料と提携先が掲載できる素材を分けます。", "내부 검수 자료와 파트너 채널 공개 허가 자료를 구분합니다."),
    },
  ],
}, campaign);
