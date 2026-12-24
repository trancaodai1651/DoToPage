import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'poster',
  photos: ["fan-kits","fan-birthday-led"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Dự án sinh nhật do fan thực hiện", "A birthday project run by fans", "ファンによる誕生日企画", "팬이 만드는 생일 프로젝트"),
    description: t("Dùng một thông điệp chung cho đoạn phim, khu chụp và album sau buổi chiếu.", "Carry one message across the film, photo area and album.", "映像、撮影場所、アルバムに同じテーマを通します。", "영상, 촬영 공간, 앨범에 한 메시지를 이어갑니다."),
  },
  chapters: [
    {
      layout: 'feature',
      title: t("Từ vật phẩm đến góc chụp", "From fan kits to the photo spot", "配布物から撮影場所まで", "팬 키트에서 촬영 지점까지"),
      description: t("Hình minh họa cho hai nơi cộng đồng gặp nhau trước và sau khi lên đèn.", "Two moments when the community comes together.", "上映前後にファンが集う場面です。", "상영 전후에 팬들이 모이는 두 장면입니다."),
      entries: [
        {
          title: t("Bộ lời chúc", "Message kit", "メッセージキット", "축하 키트"),
          description: t("Chuẩn bị thiệp, bảng màu và mẫu đăng bài để cả nhóm dùng cùng nhận diện.", "Prepare cards, colors and a post template for a coherent look.", "カード、配色、投稿テンプレートを用意します。", "카드, 색상, 게시물 템플릿을 준비합니다."),
          photo: 'fan-kits',
        },
        {
          title: t("Khung hình kỷ niệm", "The keepsake frame", "記念の一枚", "기념 장면"),
          description: t("Đặt khung lời chúc ở cuối clip để dễ căn lúc chụp nhóm.", "Use the closing greeting as the cue for the group photo.", "動画末尾のメッセージを集合写真の合図にします。", "영상 마지막 축하 장면을 단체 촬영 신호로 사용합니다."),
          photo: 'fan-birthday-led',
        },
      ],
    },
    {
      layout: 'ledger',
      title: t("Tư liệu gửi lại fanclub", "Fanclub handoff", "ファンクラブへの共有", "팬클럽 자료 공유"),
      description: t("Chuẩn bị bản lưu riêng cho ban tổ chức và album chia sẻ.", "Keep an organizer archive and a public album.", "内部用記録と公開アルバムを分けます。", "운영진 자료와 공개 앨범을 구분합니다."),
      entries: [
        {
          title: t("Clip đủ vòng", "Full-loop video", "一巡の映像", "전체 재생 영상"),
          description: t("Ghi từ khung mở đầu đến khi màn trả về lịch phát thường.", "Record from the opening frame until normal playback resumes.", "冒頭から通常放映に戻るまで記録します。", "첫 화면부터 정상 송출 복귀까지 기록합니다."),
        },
        {
          title: t("Ảnh cộng đồng", "Community photos", "コミュニティ写真", "커뮤니티 사진"),
          description: t("Ghi tên tác giả và kiểm tra đồng ý công khai nếu ảnh thấy rõ mặt.", "Label the photographer and verify consent for identifiable faces.", "撮影者を明記し、顔が分かる場合は公開同意を確認します。", "촬영자를 표시하고 얼굴이 식별되면 공개 동의를 확인합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Fan đến trễ xem ảnh ở đâu?", "Where can late arrivals find photos?", "遅れた人は写真をどこで見られますか？", "늦게 온 팬은 사진을 어디에서 보나요?"),
      description: t("Đăng album ở kênh cộng đồng và gắn thời gian cập nhật.", "Post the album in the community channel and indicate the update time.", "コミュニティに更新時刻付きで掲載します。", "커뮤니티에 갱신 시간과 함께 게시합니다."),
    },
    {
      title: t("Cần chuẩn bị định dạng video nào?", "Which video format is needed?", "必要な映像形式は？", "어떤 영상 형식이 필요한가요?"),
      description: t("Xác nhận tỷ lệ và thời lượng với đơn vị vận hành trước khi xuất clip.", "Confirm ratio and duration with the operator before exporting.", "書き出し前に運営者と比率と長さを確認します。", "내보내기 전에 운영사와 비율과 길이를 확인합니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Ngày kỷ niệm và điểm chiếu.", "Date and screen location.", "記念日と放映地点。", "기념일과 상영 지점."),
      t("Bản lời chúc, ảnh và đầu mối duyệt.", "Greeting, images and approver.", "メッセージ、画像、承認担当。", "축하 문구, 사진, 승인 담당자."),
      t("Đầu mối tập trung và chụp ảnh.", "Meetup and photography contacts.", "集合と撮影の担当。", "집결 및 촬영 담당자."),
    ],
  },
};
