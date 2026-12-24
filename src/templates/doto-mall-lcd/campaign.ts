import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'directory',
  photos: ["launch-kiosk","premiere-led"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Từ cửa vào đến quầy mua", "From entrance to checkout", "入口から購入へ", "입구에서 구매까지"),
    description: t("Chia thông điệp theo luồng đi thực tế. Khách cần nhận ra gian hàng, hiểu ưu đãi và biết cách đổi quà.", "Follow shopper flow from locating the store to understanding and redeeming an offer.", "売場の発見、特典の理解、引換までの動線に合わせます。", "매장 찾기, 혜택 이해, 수령까지의 동선을 따릅니다."),
  },
  chapters: [
    {
      layout: 'sequence',
      title: t("Hành trình qua ba điểm", "Three points on the shopper journey", "来店動線の三つの接点", "고객 동선의 세 지점"),
      description: t("Mỗi màn hỗ trợ một quyết định.", "Give each screen one job.", "各画面に一つの役割を持たせます。", "화면마다 역할 하나를 부여합니다."),
      entries: [
        {
          title: t("Nhìn thấy", "Notice", "見つける", "발견"),
          description: t("Ghi tầng, cổng gần nhất và giờ mở gian hàng.", "Show floor, nearest entrance and opening hours.", "階、最寄り入口、営業時間を示します。", "층, 가까운 출입구, 운영 시간을 표시합니다."),
        },
        {
          title: t("Hiểu và đổi quà", "Understand and redeem", "理解して引き換える", "이해하고 수령"),
          description: t("Cho biết điều kiện, nơi nhận và thời điểm kết thúc.", "Show terms, pickup point and closing time.", "条件、受取場所、終了時刻を表示します。", "조건, 수령 장소, 종료 시각을 표시합니다."),
        },
      ],
    },
    {
      layout: 'feature',
      title: t("Kiểm tra mẫu trước khi phát", "Review artwork before playback", "放映前に素材を確認", "송출 전 소재 확인"),
      description: t("Thử ở môi trường giống điểm đặt màn.", "Test in conditions similar to the screen placement.", "設置環境に近い条件で試します。", "설치 환경과 비슷한 조건에서 시험합니다."),
      entries: [
        {
          title: t("Đọc ở chế độ tắt tiếng", "Check muted playback", "無音で確認", "무음 재생 확인"),
          description: t("Đặt giá, điều kiện và nơi đổi quà trong vùng dễ đọc của màn đứng.", "Keep price, terms and pickup point in the readable area of the portrait creative.", "価格、条件、引換場所を縦画面の読みやすい位置に入れます。", "가격, 조건, 수령 장소를 세로 화면에서 읽기 쉬운 위치에 배치합니다."),
          photo: 'launch-kiosk',
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Có nên dùng một tệp cho mọi vị trí?", "Use one file everywhere?", "全地点で同じ素材を使いますか？", "모든 위치에 같은 파일을 쓰나요?"),
      description: t("Dùng cùng nhận diện và thay nội dung theo tỷ lệ, vị trí, thời gian chờ.", "Keep the visual identity and adapt content to ratio, location and dwell time.", "見た目は揃え、比率、場所、滞在時間に合わせます。", "시각 디자인은 통일하고 비율, 위치, 체류 시간에 맞춥니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Tên trung tâm, tầng và mã gian hàng.", "Mall, floor and store number.", "施設名、階、売場番号。", "쇼핑몰, 층, 매장 번호."),
      t("Khung giờ và tệp mẫu.", "Time window and draft creative.", "時間帯と素材案。", "시간대와 소재 시안."),
      t("Ưu đãi và điều kiện đổi.", "Offer and redemption terms.", "特典と引換条件。", "혜택과 수령 조건."),
    ],
  },
};
