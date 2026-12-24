import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'mosaic',
  photos: ["fan-kits","fan-checkin"],
  navLabel: t("Dự án", "Project", "企画", "프로젝트"),
  overview: {
    title: t("Một đầu mối cho cả fanclub", "One home for the whole fanclub", "ファンクラブの情報窓口", "팬클럽을 위한 한 곳"),
    description: t("Người mới xem được mục tiêu và lịch chiếu trong vài giây. Ban tổ chức có sẵn phần công bố nội dung, ngân sách và tư liệu sau dự án.", "New fans can find the goal and screening time quickly. Organizers have space for creative, budget and the handoff.", "初参加者も目的と上映時間を確認できます。運営側は素材、予算、納品内容を公開できます。", "신규 참여자도 목표와 상영 시간을 빠르게 확인하고 운영진은 소재, 예산, 결과물을 안내합니다."),
  },
  before: {
    layout: 'grid',
    title: t("Chọn điểm chiếu phù hợp", "Choose the right screen", "上映画面を選ぶ", "맞는 상영 화면 고르기"),
    description: t("Chọn theo mục tiêu của nhóm và cách fan đến nơi.", "Choose for the group’s goal and how fans will arrive.", "目的と来場方法に合わせて選びます。", "팀 목표와 팬의 방문 방법에 맞춰 선택합니다."),
    entries: [
      {
        title: t("LED ngoài trời", "Outdoor LED", "屋外LED", "옥외 LED"),
        description: t("Hợp cho một khung hình chủ đạo. Hẹn mọi người ở vỉa hè rộng và hỏi trước vị trí chụp.", "Use one key frame. Choose a spacious meeting point and confirm photo access.", "主役となる一枚を決め、広い集合場所と撮影可否を確認します。", "대표 이미지 한 장을 정하고 넓은 집결 장소와 촬영 가능 여부를 확인합니다."),
        photo: 'fan-birthday-led',
      },
      {
        title: t("LCD trong nhà", "Indoor LCD", "屋内LCD", "실내 LCD"),
        description: t("Dùng lời chúc có phụ đề và khung đứng. Kiểm tra giờ mở cửa và giờ đông khách của địa điểm.", "Use vertical captions and check opening hours and peak periods.", "縦型で字幕を付け、営業時間と混雑時間を確認します。", "세로형에 자막을 넣고 운영 시간과 혼잡 시간을 확인합니다."),
        photo: 'launch-kiosk',
      },
    ],
  },
  chapters: [
    {
      layout: 'ledger',
      title: t("Công khai kinh phí theo hạng mục", "Publish an itemized budget", "費目別予算を公開", "항목별 예산 공개"),
      description: t("Chuẩn bị bảng đối soát trước khi mời thành viên cùng góp sức.", "Prepare the budget ledger before asking for contributions.", "参加を募る前に精算表を準備します。", "참여를 요청하기 전에 정산표를 준비합니다."),
      entries: [
        {
          title: t("Chỗ phát và thời lượng", "Placement and duration", "放映地点と時間", "송출 위치와 시간"),
          description: t("Ghi số ngày, giờ chiếu và số vòng phát trong báo giá.", "Record campaign dates, screening windows and loops in the quote.", "日数、放映時間帯、再生回数を見積もりに記載します。", "일수, 송출 시간, 반복 횟수를 견적에 기록합니다."),
        },
        {
          title: t("Sản xuất và ghi hình", "Production and filming", "制作・撮影", "제작 및 촬영"),
          description: t("Tách tiền dựng clip, dịch phụ đề và thuê người quay. Công bố cách xác nhận từng khoản.", "Separate editing, subtitles and filming. Explain how expenses are confirmed.", "編集、字幕、撮影の費用を分け、確認方法を明記します。", "편집, 자막, 촬영비를 구분하고 확인 방식을 공개합니다."),
        },
      ],
    },
    {
      layout: 'feature',
      title: t("Album sau ngày lên đèn", "The post-event album", "上映後のアルバム", "상영 후 앨범"),
      description: t("Bộ ảnh minh họa cho cách ghi lại dự án, gồm cả khâu chuẩn bị.", "Sample images show how the project can be documented, including preparation.", "準備を含む企画の記録イメージです。", "준비 과정을 포함한 기록 이미지 예시입니다."),
      entries: [
        {
          title: t("Chuẩn bị bộ nhận diện", "Prepare the fan kit", "ファンキットの準備", "팬 키트 준비"),
          description: t("Chụp bộ vật phẩm, thiệp và bảng hướng dẫn trước khi mang đến điểm hẹn.", "Photograph the gifts, cards and directions before bringing them on site.", "グッズ、カード、案内を会場に持ち込む前に撮影します。", "굿즈, 카드, 안내물을 현장에 가져가기 전에 촬영합니다."),
          photo: 'fan-kits',
        },
        {
          title: t("Bàn giao ảnh đã được đồng ý công khai", "Share photos approved for publication", "公開許可済みの写真を共有", "공개 동의를 받은 사진 전달"),
          description: t("Tách thư mục ảnh cộng đồng và tư liệu nội bộ. Để thành viên yêu cầu gỡ ảnh qua đầu mối tổ chức.", "Separate the public album from internal material and give members an organizer contact for removals.", "公開用と内部用を分け、削除依頼の連絡先を案内します。", "공개 앨범과 내부 자료를 구분하고 삭제 요청 담당자를 안내합니다."),
          photo: 'fan-checkin',
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Nếu đổi giờ chiếu thì xem ở đâu?", "Where do schedule changes appear?", "時間変更はどこで確認？", "시간 변경은 어디서 확인하나요?"),
      description: t("Cập nhật lịch tại đầu trang và gửi lại đường dẫn qua kênh cộng đồng.", "Update the schedule on the page and reshare its link in the community channel.", "ページの日程を更新し、コミュニティでリンクを再共有します。", "페이지의 일정을 갱신하고 커뮤니티에 링크를 다시 공유합니다."),
    },
    {
      title: t("Có cần quyền dùng ảnh nghệ sĩ không?", "Do artist images need clearance?", "出演者の写真には許可が必要？", "아티스트 사진 사용 허가가 필요한가요?"),
      description: t("Ghi rõ nguồn và quyền dùng trước khi dựng video công khai.", "Confirm source and usage permission before making the public video.", "公開映像の制作前に出典と使用許可を確認します。", "공개 영상 제작 전에 출처와 사용 권한을 확인합니다."),
    },
  ],
  brief: {
    title: t("Gửi brief sinh nhật", "Share your birthday brief", "誕生日企画を相談", "생일 프로젝트 문의"),
    description: t("Dùng ba thông tin để lên phương án cho fanclub.", "Use these three details to plan the fanclub campaign.", "三つの情報を共有すると企画を検討できます。", "세 가지 정보로 팬클럽 캠페인을 준비할 수 있습니다."),
    checklist: [
      t("Ngày sinh nhật và thành phố.", "Birthday date and city.", "誕生日と都市。", "생일 날짜와 도시."),
      t("Ngân sách và loại màn muốn xem.", "Budget and preferred screen type.", "予算と希望する画面。", "예산과 원하는 화면."),
      t("Video, nguồn ảnh và đầu mối cộng đồng.", "Video, image source and community contact.", "映像、画像の出典、連絡担当。", "영상, 이미지 출처, 커뮤니티 담당자."),
    ],
  },
};
