import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'poster',
  photos: ["fan-comeback-led","launch-kiosk"],
  navLabel: t("Thông điệp", "Concept", "企画", "기획"),
  overview: {
    title: t("Một giờ công bố, nhiều điểm xem", "One release time, multiple viewing points", "同じ公開時刻、複数の観覧場所", "한 번의 공개, 여러 관람 장소"),
    description: t("Dùng giờ Việt Nam làm mốc và ghi giờ địa phương cho đội vận hành. Mỗi điểm có người xác nhận video đã đổi.", "Use Vietnam time as the reference and list local time for operators. Assign a switch checker at each location.", "ベトナム時間を基準に現地時刻も掲示し、拠点ごとに切替確認担当を置きます。", "베트남 시간을 기준으로 현지 시각을 표기하고 지점마다 교체 확인 담당자를 둡니다."),
  },
  chapters: [
    {
      layout: 'feature',
      title: t("Bộ định dạng ra mắt", "Release formats", "公開用フォーマット", "공개용 형식"),
      description: t("Giữ một nhận diện và chuẩn bị tệp riêng cho từng tỉ lệ màn hình.", "Keep one visual identity and make a file for each screen ratio.", "同じビジュアルで画面比率ごとに素材を作ります。", "시각 스타일을 통일하고 화면 비율마다 파일을 제작합니다."),
      entries: [
        {
          title: t("LED ngang gần điểm gặp", "Landscape LED near a meeting point", "集合場所近くの横型LED", "집결 지점 근처의 가로 LED"),
          description: t("Dùng ít chữ, chọn ảnh chính và chừa vùng an toàn để đọc từ xa.", "Use limited copy, a hero image and generous safe areas for viewing at a distance.", "文字を減らし、遠方から読める余白を確保します。", "문구를 줄이고 멀리서도 보이도록 안전 영역을 확보합니다."),
          photo: 'fan-comeback-led',
        },
        {
          title: t("LCD dọc ở lối vào", "Portrait LCD by the entrance", "入口の縦型LCD", "입구 세로 LCD"),
          description: t("Thêm tên điểm hẹn và thời gian cập nhật. Chạy thử ở chế độ tắt tiếng.", "Add the meeting point and update time. Test in mute mode.", "集合場所と更新時刻を記し、消音でテストします。", "집결 장소와 갱신 시각을 표시하고 무음으로 테스트합니다."),
          photo: 'launch-kiosk',
        },
      ],
    },
    {
      layout: 'grid',
      title: t("Điều phối các nhóm địa phương", "Coordinate local teams", "地域チームを調整", "지역 팀 운영"),
      description: t("Phân vai để mỗi điểm có người theo dõi trong ngày.", "Give each site an owner on event day.", "当日は地点ごとに担当を割り当てます。", "행사 당일 장소마다 담당자를 배정합니다."),
      entries: [
        {
          title: t("Đầu mối phát sóng", "Playback lead", "放映担当", "송출 담당"),
          description: t("Theo dõi thời điểm chuyển tệp và ghi mã phiên bản.", "Tracks the switch time and the asset version.", "切替時刻と素材の版を記録します。", "교체 시각과 파일 버전을 기록합니다."),
        },
        {
          title: t("Đầu mối cộng đồng", "Community lead", "コミュニティ担当", "커뮤니티 담당"),
          description: t("Cập nhật điểm gặp, lối ra và thông báo nếu suất chiếu thay đổi.", "Updates meeting point, exit and any slot changes.", "集合、出口、時間変更を案内します。", "모임 장소, 출구, 시간 변경을 알립니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Nếu giờ công bố bị dời?", "What if release moves?", "解禁時刻が変わったら？", "공개 시간이 바뀌면?"),
      description: t("Giữ teaser và dùng lịch xác nhận mới trước khi đổi tệp.", "Keep the teaser until the revised release time is confirmed.", "新時刻の確定まで予告素材を使います。", "새 공개 시각이 확정될 때까지 예고편을 유지합니다."),
    },
    {
      title: t("Bản recap cần những gì?", "What does the recap include?", "まとめに必要な内容は？", "요약에 무엇이 필요한가요?"),
      description: t("Chuẩn bị clip quay đủ vòng và ít nhất một ảnh nhận diện từng điểm.", "Collect a full-loop clip and one recognizable photo per location.", "各地点で全編映像と場所が分かる写真を用意します。", "지점마다 전체 재생 영상과 장소가 드러나는 사진을 모읍니다."),
    },
  ],
  brief: {
    title: t("Lên lịch comeback cùng fanclub", "Plan your fanclub comeback", "カムバック企画を準備", "팬클럽 컴백 준비"),
    description: t("Thống nhất giờ công bố trước khi đặt lịch.", "Agree on release time before booking slots.", "放映予約前に公開時刻を決めます。", "편성 예약 전에 공개 시각을 정합니다."),
    checklist: [
      t("Giờ công bố và múi giờ.", "Release time and time zone.", "解禁時刻とタイムゾーン。", "공개 시각과 시간대."),
      t("Danh sách thành phố và kênh phối hợp.", "Cities and coordination channels.", "都市一覧と連絡手段。", "도시 목록과 연락 채널."),
      t("Tệp teaser, tệp ra mắt và phương án dự phòng.", "Teaser, release creative and fallback.", "予告・公開素材と予備案。", "예고 자료, 공개 자료, 대체 계획."),
    ],
  },
};
