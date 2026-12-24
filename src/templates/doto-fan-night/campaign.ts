import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'poster',
  photos: ["fan-checkin","premiere-led"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Lịch fancon có cả trước và sau giờ diễn", "A fancon guide before and after the show", "開演前後も分かるファンコン案内", "공연 전후까지 안내하는 팬콘 가이드"),
    description: t("Đưa các mốc tại sảnh, giờ phát màn chào và cách gửi lại kỷ niệm vào cùng một nơi.", "Put lobby times, welcome screening and recap submissions in one place.", "ロビーの時間、歓迎映像、記念素材の提出方法をまとめます。", "로비 일정, 환영 영상, 기념 자료 제출 방법을 한곳에 담습니다."),
  },
  chapters: [
    {
      layout: 'grid',
      title: t("Các khu vực trong đêm", "Areas on event night", "当日のエリア", "행사 당일 구역"),
      description: t("Tổ chức di chuyển để khách dễ tìm đúng nơi.", "Organize visitor flow so each spot is easy to find.", "来場者が各場所を見つけやすい動線を用意します。", "방문객이 장소를 쉽게 찾도록 동선을 정리합니다."),
      entries: [
        {
          title: t("Sảnh đón", "Welcome lobby", "受付ロビー", "입장 로비"),
          description: t("Nhóm hỗ trợ trả lời về vé và giờ mở cửa, chỉ lối vào khu chiếu.", "Helpers answer ticket and door-time questions and point to the screening area.", "受付が入場時刻を案内し、上映エリアへ誘導します。", "안내팀이 표와 입장 시각을 안내하고 상영 구역으로 안내합니다."),
          photo: 'launch-kiosk',
        },
        {
          title: t("Khu chụp ảnh", "Photo zone", "撮影エリア", "촬영 구역"),
          description: t("Giữ lối đi thoáng và thông báo khi lượt chụp kết thúc.", "Keep paths open and announce when photo sessions end.", "通路を確保し、撮影終了を案内します。", "통로를 확보하고 촬영 종료를 알립니다."),
          photo: 'fan-checkin',
        },
      ],
    },
    {
      layout: 'sequence',
      title: t("Sau khi chương trình kết thúc", "After the program", "プログラム終了後", "프로그램 종료 후"),
      description: t("Hướng dẫn gửi ảnh và chuẩn bị clip tổng kết.", "Set submission and recap steps.", "写真提出と振り返り映像の流れを案内します。", "사진 제출과 하이라이트 영상 절차를 안내합니다."),
      entries: [
        {
          title: t("Gửi tư liệu theo khung giờ", "Submit media by slot", "時間枠ごとに提出", "시간대별 자료 제출"),
          description: t("Ghi tên hoạt động và giờ quay để nhóm dựng tìm đúng đoạn.", "Add the activity and time so editors can find the right moment.", "企画名と撮影時刻を添えます。", "편집자가 찾기 쉽도록 활동명과 시각을 적습니다."),
        },
        {
          title: t("Duyệt album cuối", "Review the final album", "最終アルバムを確認", "최종 앨범 확인"),
          description: t("Hỏi đồng ý công khai và duyệt ảnh theo danh sách trước khi đăng.", "Verify publication consent and approve the photo list before posting.", "公開同意を確認し、掲載写真一覧を承認します。", "공개 동의를 확인하고 사진 목록을 승인한 뒤 게시합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Có thể tham gia check-in sau giờ mở cửa?", "Can I check in after doors open?", "開場後も撮影できますか？", "입장 이후에도 인증할 수 있나요?"),
      description: t("Xem khung giờ của khu chụp và hỏi đội hỗ trợ tại sảnh.", "Check photo-zone hours with the lobby team.", "撮影エリアの時間を受付で確認してください。", "로비 안내팀에 촬영 구역 시간을 확인하세요."),
    },
    {
      title: t("Nếu đổi sảnh tập trung?", "What if the meetup lobby changes?", "集合ロビーが変わったら？", "집결 로비가 바뀌면?"),
      description: t("Cập nhật ở trang lịch và báo lại qua kênh fandom.", "Update the page and announce the change through the fan channel.", "ページを更新し、ファン向け窓口で再告知します。", "일정 페이지를 갱신하고 팬 채널에 다시 공지합니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Tên fancon và thông tin vào cửa.", "Fancon name and entrance details.", "イベント名と入場情報。", "팬콘 이름과 입장 정보."),
      t("Giờ tập trung, giờ chiếu và bản dự phòng.", "Meetup time, playback slot and fallback.", "集合時刻、放映枠、予備案。", "집결 시각, 송출 시간, 대체 계획."),
      t("Kênh hỗ trợ và người duyệt ảnh.", "Support channel and photo reviewer.", "案内窓口と写真承認担当。", "안내 채널과 사진 승인자."),
    ],
  },
};
