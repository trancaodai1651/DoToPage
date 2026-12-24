import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'mosaic',
  photos: ["fan-kits","launch-kiosk"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Một trang hướng dẫn trước khi đến", "One guide before you arrive", "来場前に見られる案内", "도착 전 안내 페이지"),
    description: t("Người xem có thể tìm mốc giờ, nhận diện khu check-in và biết cách gửi ảnh sau khi tham gia.", "Visitors can find times, spot the check-in area and share photos afterward.", "時間、撮影場所、終了後の写真提出方法が分かります。", "방문객이 시간과 인증 장소를 찾고 행사 후 사진을 보낼 수 있습니다."),
  },
  chapters: [
    {
      layout: 'feature',
      title: t("Nhận diện tại hiện trường", "Find your way on site", "現地での見つけ方", "현장 위치 찾기"),
      description: t("Dùng dấu hiệu dễ thấy từ lối vào.", "Use landmarks visible from the entrance.", "入口から分かる目印を使います。", "입구에서 보이는 표식을 사용합니다."),
      entries: [
        {
          title: t("Bàn hỗ trợ cạnh màn thông tin", "Help desk by the information screen", "案内画面の隣の受付", "안내 화면 옆 데스크"),
          description: t("Đặt biển tên dự án, giờ tập trung và ký hiệu khu chụp ở cùng một chỗ.", "Put the project name, meetup time and photo marker in one place.", "企画名、集合時刻、撮影マークをまとめて表示します。", "프로젝트명, 집결 시각, 촬영 표식을 한곳에 표시합니다."),
          photo: 'launch-kiosk',
        },
        {
          title: t("Ảnh nhận diện bộ quà", "Identify the fan kits", "配布グッズの目印", "팬 키트 식별"),
          description: t("Đưa hình bộ quà trong hướng dẫn để khách tìm đúng bàn nhận.", "Show the kit in the visitor guide so fans can find pickup.", "案内に配布物の写真を載せ、受取場所を見つけやすくします。", "안내에 키트 사진을 넣어 수령 장소를 찾기 쉽게 합니다."),
          photo: 'fan-kits',
        },
      ],
    },
    {
      layout: 'ledger',
      title: t("Cách chọn ảnh đưa vào album", "Album selection guide", "アルバムに載せる写真", "앨범 사진 선택 기준"),
      description: t("Ưu tiên ảnh rõ bối cảnh và có quyền công khai.", "Prioritize clear scene-setting photos with consent.", "場所が分かり公開許可のある写真を優先します。", "장소가 명확하고 공개 허가가 있는 사진을 우선합니다."),
      entries: [
        {
          title: t("Ảnh cá nhân", "Individual photo", "個人写真", "개인 사진"),
          description: t("Gửi tên muốn hiển thị và cho biết ảnh dùng công khai được hay chỉ dùng nội bộ.", "Share a display name and specify public or internal use.", "表示名と公開・内部利用の希望を共有します。", "표시 이름과 공개 또는 내부 사용 여부를 알려 주세요."),
        },
        {
          title: t("Ảnh nhóm", "Group photo", "集合写真", "단체 사진"),
          description: t("Hỏi mọi người trong khung trước khi gửi. Chọn ảnh không chắn lối đi.", "Ask everyone in frame before sharing. Keep walkways clear when photographing.", "写っている人の同意を取り、通路をふさがず撮影します。", "사진 속 사람에게 동의를 받고 통로를 막지 않도록 촬영합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Đến một mình có tham gia được không?", "Can I join on my own?", "一人でも参加できますか？", "혼자 참여할 수 있나요?"),
      description: t("Xem điểm hẹn và hỏi người trực để tham gia theo khung giờ phù hợp.", "Find the meeting point and ask the organizer about the next slot.", "集合場所で担当に空いている時間を確認してください。", "집결 지점에서 담당자에게 가능한 시간을 확인하세요."),
    },
    {
      title: t("Xin gỡ ảnh ở đâu?", "How do I request a photo removal?", "写真削除の依頼先は？", "사진 삭제는 어디서 요청하나요?"),
      description: t("Nhắn đầu mối cộng đồng và gửi thông tin đủ để họ tìm ảnh cụ thể.", "Contact the community lead and identify the photo.", "コミュニティ窓口へ対象写真が分かる情報を送ります。", "커뮤니티 담당자에게 해당 사진을 찾을 정보를 전달하세요."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Địa điểm, giờ chiếu và cửa vào.", "Site, screening time and entrance.", "会場、上映時刻、入口。", "장소, 상영 시각, 입구."),
      t("Đầu mối nhận ảnh và ghi nguồn.", "Submission contact and photo credit.", "提出窓口と撮影者情報。", "사진 제출 담당과 출처."),
      t("Xác nhận vị trí tổ chức và giới hạn người tham gia.", "Approval for the gathering area and capacity.", "集合場所の承認と人数上限。", "모임 장소 승인과 참여 인원 한도."),
    ],
  },
};
