import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { circleReference, sampleSchedule } from '../shared/doohSource';
import { socials } from '../shared/showcaseFields';
import { campaign } from './campaign';

export default defineShowcaseTemplate({
  id: 'doto-fan-comeback', brandName: "DoToComeback Edition", industry: 'dooh-media',
  designStyle: 'dark-futuristic', defaultTheme: 'dark-obsidian', accentHex: '#a79dfa', secondaryHex: '#426970',
  tags: ["DoToComeback Edition","Fandom","Roadshow","LED","CIRCLE M","Từ đếm ngược đến khung hình đầu tiên"],
  heroHeadline: t("Từ đếm ngược đến khung hình đầu tiên", "From countdown to the first frame", "カウントダウンから最初の一コマへ", "카운트다운에서 첫 장면까지"),
  heroSubheadline: t("Trang chiến dịch comeback dành cho fandom ở nhiều thành phố, có lịch đổi nội dung, điểm gặp và hướng dẫn chia sẻ sau giờ phát.", "A multi-city comeback landing with creative switches, meeting points and post-release sharing.", "素材切替、集合場所、公開後の共有を案内する複数都市のカムバック企画。", "소재 교체, 모임 장소, 공개 후 공유 방법을 담은 여러 도시 컴백 프로젝트입니다."),
}, {
  variant: 'comeback-edition', intro: 'fan-comeback-led',
  facts: [],
  itemsTitle: t("Lịch chuyển nội dung theo mốc phát hành", "Creative switch schedule", "公開前後の素材切替", "공개 전후 소재 전환"),
  itemsDisplay: 'timeline', sectionOrder: ['items', 'links'],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(20), note: sampleSchedule,
  items: [
    {
      title: t("Chiếu teaser đồng bộ", "Screen a coordinated teaser", "予告映像を同時展開", "예고 동시 송출"),
      description: t("Đưa khung thời gian lên LED, chuẩn bị bản LCD đứng và giữ thông tin phát hành theo lịch công bố.", "Put the window on LED, prepare a vertical LCD version and hold release details until approved.", "公開枠をLEDで案内し、縦型LCD素材を用意して解禁まで詳細を控えます。", "LED에 공개 시각을 알리고 세로 LCD 버전을 준비하며 공개 전 세부 정보를 보호합니다."),
      meta: t("T−72h", "T−72h", "T−72h", "T−72h"),
    },
    {
      title: t("Đổi sang phiên bản đã phát hành", "Switch to the release creative", "公開済み素材に切替", "공개 소재로 전환"),
      description: t("Ca trực từng điểm kiểm tra clip mới lên trọn vòng rồi báo về đầu mối chung.", "Each local operator checks a full loop of the updated clip and reports back.", "各担当が新映像の一巡を確認し、窓口に報告します。", "각 현장 담당자가 새 영상의 전체 재생을 확인하고 알려 줍니다."),
      meta: t("T0 · ICT", "T0 · ICT", "T0 · ICT", "T0 · ICT"),
      photo: 'fan-comeback-led',
    },
    {
      title: t("Công bố clip tổng hợp theo địa điểm", "Publish the recap by location", "地点別のまとめを公開", "장소별 요약 영상 공개"),
      description: t("Gắn tên địa điểm và quyền sử dụng cho mỗi clip trước khi biên tập bản tổng hợp.", "Label location and usage permissions on each clip before editing the recap.", "編集前に各映像の地点と利用条件を記録します。", "요약 영상을 편집하기 전에 각 영상의 장소와 사용 조건을 기록합니다."),
      meta: t("T+24h", "T+24h", "T+24h", "T+24h"),
    },
  ],
}, campaign);
