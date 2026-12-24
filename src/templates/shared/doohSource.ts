import { localize as t } from '../../data/localized';

export const CIRCLE_PROFILE = 'https://www.canva.com/design/DAHU-tgm1r4/2s_H4_zvQmUziSnhXUYWAg/view?utlId=hebc98a3b29';

export function circleReference(slide: number) {
  return {
    label: t('Hồ sơ CIRCLE M trên Canva', 'CIRCLE M profile on Canva', 'CanvaのCIRCLE M会社案内', 'Canva CIRCLE M 소개서'),
    href: `${CIRCLE_PROFILE}#${slide}`,
  };
}

export const sampleSchedule = t(
  'Lịch và vị trí minh họa. Xác nhận với đơn vị tổ chức trước khi đi.',
  'Illustrative schedule and locations. Confirm with the organizer before travelling.',
  '日時と場所はサンプルです。来場前に主催者へご確認ください。',
  '일정과 장소는 예시입니다. 방문 전에 주최 측에 확인하세요.',
);
