import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference, sampleSchedule } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-roadshow-pro', brandName: "DoToRoadshow", industry: 'dooh-media',
  designStyle: 'industrial-spec', defaultTheme: 'light-clean', accentHex: '#297b60', secondaryHex: '#426970',
  tags: ["roadshow","xe buýt hai tầng","xe mui trần"],
  heroHeadline: t("Một tuyến phố, hai cách xuất hiện", "One city route, two ways to show up", "街を巡る二つの演出", "한 도시 노선, 두 가지 연출"),
  heroSubheadline: t("So sánh xe buýt hai tầng với xe mui trần theo điểm đón, góc quay và điều kiện chạy tuyến.", "Compare double-deckers and convertibles by pickup point, camera angle and route constraints.", "乗車場所、撮影角度、運行条件で二階建てバスとオープンカーを比較します。", "탑승 위치, 촬영 각도, 운행 조건으로 이층버스와 오픈카를 비교합니다."),
}, {
  variant: 'vehicle-route',
  intro: 'double-decker',
  facts: [],
  itemsTitle: t("Chọn phương tiện và hành trình", "Vehicle and route options", "車両とルート", "차량 및 노선 선택"),
  itemsDisplay: 'rows', sectionOrder: ["items","steps","links"],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(12),
  note: sampleSchedule,
  items: [
    {
      title: t("Xe hai tầng qua trục trung tâm", "Double-decker through downtown", "中心街を巡る二階建てバス", "도심을 지나는 이층버스"), meta: t("09:00–10:30", "09:00–10:30", "09:00–10:30", "09:00–10:30"),
      description: t("Đón ở điểm được cấp phép, chạy vòng qua hai trục phố và dừng tại vị trí cho phép quay.", "Use an authorized pickup point, two main corridors and a permitted filming stop.", "許可された乗車場所から主要道路を巡り、許可済みの撮影地点へ向かいます。", "허가된 탑승장에서 출발해 주요 도로 두 곳과 허가된 촬영 지점을 지납니다."),
      photo: 'double-decker',
    },
    {
      title: t("Xe mui trần cho đoàn nhỏ", "Convertible for a small crew", "少人数向けのオープンカー", "소규모 팀을 위한 오픈카"), meta: t("15:30–16:15", "15:30–16:15", "15:30–16:15", "15:30–16:15"),
      description: t("Ưu tiên đoạn đường có góc quay ngang. Chuẩn bị tuyến ngắn và phương án mưa.", "Favor side-on filming angles. Prepare a shorter route and a rain plan.", "横から撮れる区間を優先し、短縮ルートと雨天案を準備します。", "측면 촬영 구간을 우선하고 단축 노선과 우천 계획을 준비합니다."),
      photo: 'roadshow-convertible',
    },
  ],
  stepsTitle: t("Chốt tuyến trước ngày chạy", "Confirm the route", "運行前の確認", "운행 전 확인"),
  steps: [
    {
      title: t("Gửi điểm bắt đầu và kết thúc", "Share start and end points", "出発・到着地点を共有", "출발 및 도착 지점 공유"),
      description: t("Kèm ngày chạy, số người, số xe và thời lượng dự kiến.", "Include date, crew size, vehicle count and expected duration.", "日程、人数、台数、予定時間を共有します。", "날짜, 인원, 차량 수, 예정 시간을 전달합니다."),
    },
    {
      title: t("Duyệt điểm dừng và góc quay", "Approve stops and shots", "停車地点と撮影を承認", "정차 지점 및 촬영 승인"),
      description: t("Xác nhận điểm dừng, chiều cao xe và giờ cấm trước khi khóa lịch.", "Confirm permitted stops, vehicle clearance and restricted hours.", "停車場所、高さ制限、運行規制時間を確認します。", "정차 지점, 높이 제한, 통행 제한 시간을 확인합니다."),
    },
  ],
}, campaign);
