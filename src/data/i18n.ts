import type { Language } from '../types';

export const LANGUAGES: { code: Language; label: string; native: string; flag: string }[] = [
  { code: 'vi', label: 'Vietnamese', native: 'Tiếng Việt', flag: 'VN' },
  { code: 'en', label: 'English', native: 'English', flag: 'EN' },
  { code: 'ja', label: 'Japanese', native: '日本語', flag: 'JP' },
  { code: 'ko', label: 'Korean', native: '한국어', flag: 'KR' },
];

export interface UiDictionary {
  appName: string;
  appTagline: string;
  runtimeTauri: string;
  runtimeWeb: string;
  heroPill: string;
  heroTitle: string;
  heroTitleHighlight: string;
  heroDesc: string;
  heroPrimaryBtn: string;
  heroSecondaryBtn: string;
  statTemplates: string;
  statIndustries: string;
  statStyles: string;
  statThemes: string;
  styleShowcaseLabel: string;
  styleFilterTitle: string;
  industryFilterTitle: string;
  searchPlaceholder: string;
  tabAll: string;
  tabFeatured: string;
  tabDooh: string;
  tabFavorites: string;
  themePickerLabel: string;
  languagePickerLabel: string;
  cursorFxOn: string;
  cursorFxOff: string;
  sectionStudioTitle: string;
  sectionStudioSub: string;
  previewLive: string;
  exportHtml: string;
  responsiveTag: string;
  emptyTitle: string;
  emptyDesc: string;
  resetFilters: string;
  backToLibrary: string;
  viewportDesktop: string;
  viewportTablet: string;
  viewportMobile: string;
  customizePanel: string;
  viewHtmlCode: string;
  copyHtml: string;
  copied: string;
  saveHtmlFile: string;
  savedToTauri: string;
  downloadedInWeb: string;
  customizerBrand: string;
  customizerStyle: string;
  customizerAccent: string;
  customizerBlur: string;
  customizerOpacity: string;
  customizerReset: string;
  monthly: string;
  yearly: string;
  savePercent: string;
  faqTitle: string;
  testimonialsTitle: string;
  footerNote: string;
}

export const UI_TEXT: Record<Language, UiDictionary> = {
  vi: {
    appName: 'DoToPage',
    appTagline: 'Kho Thư Viện Landing Page Đa Ngành & Đa Phong Cách · Tauri v2',
    runtimeTauri: 'Tauri v2 Desktop',
    runtimeWeb: 'Bản Web',
    heroPill: 'DoToPage · 28 Mẫu DoTo · 21 Ngành Nghề · 10 Phong Cách UI/UX · Hiệu Ứng Chuột Sống Động',
    heroTitle: 'Kho thư viện DoToPage',
    heroTitleHighlight: 'đa phong cách, đa ngành & chuẩn mọi thiết bị',
    heroDesc:
      'Khám phá 28 mẫu Landing Page mang thương hiệu DoTo phủ khắp 21 ngành nghề (bao gồm bộ 4 mẫu Quảng cáo LED – LCD, Roadshow & Fandom Media chuẩn brief) với 10 trường phái UI/UX, 10 nền, 4 ngôn ngữ, hiệu ứng con trỏ thích ứng theo phong cách và tối ưu mượt mà trên Desktop, Tablet, Phone.',
    heroPrimaryBtn: 'Khám phá 28 mẫu DoTo',
    heroSecondaryBtn: 'Mẫu LED & Roadshow',
    statTemplates: 'Mẫu DoTo Landing',
    statIndustries: 'Ngành nghề đa dạng',
    statStyles: 'Phong cách UI/UX',
    statThemes: 'Chế độ Đa Nền',
    styleShowcaseLabel: '10 PHONG CÁCH UI/UX · RÊ CHUỘT ĐỂ CẢM NHẬN',
    styleFilterTitle: 'Lọc theo 10 Phong cách UI/UX',
    industryFilterTitle: 'Lọc theo 21 Ngành nghề',
    searchPlaceholder: 'Tìm mẫu DoTo, ngành nghề, phong cách (vd: LED, roadshow, fandom, neubrutalism, spa, xe điện)...',
    tabAll: 'Tất cả mẫu',
    tabDooh: 'LED & Roadshow',
    tabFeatured: 'Nổi bật',
    tabFavorites: 'Đã lưu',
    themePickerLabel: 'Đa nền',
    languagePickerLabel: 'Ngôn ngữ',
    cursorFxOn: 'Hiệu ứng chuột',
    cursorFxOff: 'Chuột mặc định',
    sectionStudioTitle: 'Thư viện DoTo Landing Page (Desktop · Tablet · Phone)',
    sectionStudioSub:
      'Rê chuột để trải nghiệm hiệu ứng 3D & con trỏ biến đổi theo từng phong cách UI/UX. Nhấn Xem trực tiếp để kiểm tra giao diện Desktop, Tablet, Phone và đổi 10 phong cách / 10 nền / 4 ngôn ngữ tức thì.',
    previewLive: 'Xem trực tiếp',
    exportHtml: 'Xuất HTML',
    responsiveTag: 'Desktop · Tablet · Phone',
    emptyTitle: 'Không tìm thấy mẫu DoTo phù hợp',
    emptyDesc: 'Hãy thử từ khóa khác hoặc đặt lại bộ lọc phong cách và ngành nghề.',
    resetFilters: 'Đặt lại bộ lọc',
    backToLibrary: 'Thư viện',
    viewportDesktop: 'Desktop',
    viewportTablet: 'Tablet',
    viewportMobile: 'Phone',
    customizePanel: 'Tùy biến UI',
    viewHtmlCode: 'Mã HTML',
    copyHtml: 'Sao chép HTML',
    copied: 'Đã sao chép!',
    saveHtmlFile: 'Lưu .HTML',
    savedToTauri: 'Đã lưu qua Tauri v2 tại:',
    downloadedInWeb: 'Đã tải xuống tệp:',
    customizerBrand: 'Tên thương hiệu',
    customizerStyle: 'Chuyển đổi Phong cách UI/UX',
    customizerAccent: 'Màu nhấn chủ đạo',
    customizerBlur: 'Độ mờ kính (Glass Blur)',
    customizerOpacity: 'Độ trong suốt kính',
    customizerReset: 'Khôi phục mặc định',
    monthly: 'Theo tháng',
    yearly: 'Theo năm',
    savePercent: 'Tiết kiệm 20%',
    faqTitle: 'Câu hỏi thường gặp',
    testimonialsTitle: 'Khách hàng & Đối tác nói gì',
    footerNote:
      'DoToPage · Tauri v2 + React + TypeScript + Tailwind v4 · 28 Mẫu DoTo · 21 Ngành · 10 Phong cách UI/UX · Hiệu ứng chuột tương tác.',
  },
  en: {
    appName: 'DoToPage',
    appTagline: 'Multi-Industry & Multi-Style Landing Page Studio · Tauri v2',
    runtimeTauri: 'Tauri v2 Desktop',
    runtimeWeb: 'Web Edition',
    heroPill: 'DoToPage · 28 DoTo Templates · 21 Industries · 10 UI/UX Styles · Adaptive Cursor FX',
    heroTitle: 'DoToPage Library',
    heroTitleHighlight: 'multi-style, multi-industry & responsive everywhere',
    heroDesc:
      'Explore 28 interactive DoTo landing pages across 21 industries (including 4 dedicated DOOH LED, Roadshow & Fandom Media templates), 10 distinct UI/UX aesthetics, 10 background themes, 4 languages, style-morphing custom cursor effects, and fluid Desktop / Tablet / Phone layouts.',
    heroPrimaryBtn: 'Explore 28 DoTo Templates',
    heroSecondaryBtn: 'LED & Roadshow Pack',
    statTemplates: 'DoTo Templates',
    statIndustries: 'Industries',
    statStyles: 'UI/UX Styles',
    statThemes: 'Backgrounds',
    styleShowcaseLabel: '10 DISTINCT UI/UX STYLES · HOVER TO FEEL FX',
    styleFilterTitle: 'Filter by 10 UI/UX Styles',
    industryFilterTitle: 'Filter by 21 Industries',
    searchPlaceholder: 'Search DoTo templates, industries or styles (e.g. LED, roadshow, neubrutalism, spa, EV)...',
    tabAll: 'All Templates',
    tabDooh: 'LED & Roadshow',
    tabFeatured: 'Featured',
    tabFavorites: 'Saved',
    themePickerLabel: 'Surface',
    languagePickerLabel: 'Language',
    cursorFxOn: 'Cursor FX',
    cursorFxOff: 'Default Cursor',
    sectionStudioTitle: 'DoTo Interactive Landing Library (Desktop · Tablet · Phone)',
    sectionStudioSub:
      'Hover cards to experience 3D tilt and style-adaptive cursor FX. Launch Live Preview to test Desktop, Tablet & Phone layouts and hot-swap 10 styles, 10 backgrounds & 4 languages.',
    previewLive: 'Live Preview',
    exportHtml: 'Export HTML',
    responsiveTag: 'Desktop · Tablet · Phone',
    emptyTitle: 'No matching DoTo templates found',
    emptyDesc: 'Try another keyword or reset the style and industry filters.',
    resetFilters: 'Reset filters',
    backToLibrary: 'Library',
    viewportDesktop: 'Desktop',
    viewportTablet: 'Tablet',
    viewportMobile: 'Phone',
    customizePanel: 'Customize UI',
    viewHtmlCode: 'HTML Code',
    copyHtml: 'Copy HTML',
    copied: 'Copied!',
    saveHtmlFile: 'Save .HTML',
    savedToTauri: 'Saved via Tauri v2 to:',
    downloadedInWeb: 'Downloaded file:',
    customizerBrand: 'Brand Name',
    customizerStyle: 'Live Switch UI/UX Style',
    customizerAccent: 'Primary Accent Color',
    customizerBlur: 'Glass Backdrop Blur',
    customizerOpacity: 'Glass Surface Opacity',
    customizerReset: 'Reset defaults',
    monthly: 'Monthly',
    yearly: 'Yearly',
    savePercent: 'Save 20%',
    faqTitle: 'Frequently Asked Questions',
    testimonialsTitle: 'Trusted by partners & clients',
    footerNote:
      'DoToPage · Tauri v2 + React + TypeScript + Tailwind v4 · 28 DoTo Templates · 21 Industries · 10 UI/UX Styles · Adaptive Cursor FX.',
  },
  ja: {
    appName: 'DoToPage',
    appTagline: '多業種・多スタイル LPライブラリ · Tauri v2',
    runtimeTauri: 'Tauri v2 デスクトップ',
    runtimeWeb: 'Web版',
    heroPill: 'DoToPage · 28種DoToテンプレート · 21業種 · 10種UI/UX様式 · カスタムカーソル演出',
    heroTitle: 'DoToPage ライブラリ',
    heroTitleHighlight: '多スタイル・多業種・マルチデバイス完全対応',
    heroDesc:
      '屋外LED広告・ロードショー・推し活メディア特化の4種を含む全28種のDoToランディングページを21業種×10種UI/UXスタイルで収録。スタイル連動カスタムカーソル＆ホバー演出付き。',
    heroPrimaryBtn: '28種のDoToを見る',
    heroSecondaryBtn: 'LED・ロードショー特集',
    statTemplates: 'DoToテンプレート',
    statIndustries: '対応業種',
    statStyles: 'UI/UXスタイル',
    statThemes: 'マルチ背景',
    styleShowcaseLabel: '10種類の本格UI/UXスタイル',
    styleFilterTitle: '10種のUI/UXスタイルで絞り込み',
    industryFilterTitle: '21業種で絞り込み',
    searchPlaceholder: 'DoToテンプレート・業種・スタイルを検索 (例: LED, roadshow, neubrutalism, EV)...',
    tabAll: 'すべて',
    tabDooh: 'LED・ロードショー',
    tabFeatured: '注目',
    tabFavorites: '保存済み',
    themePickerLabel: '背景テーマ',
    languagePickerLabel: '言語',
    cursorFxOn: 'カーソルFX',
    cursorFxOff: '標準カーソル',
    sectionStudioTitle: 'DoToインタラクティブLP集（PC・タブレット・スマホ最適）',
    sectionStudioSub:
      'ホバーで3Dチルト＆スタイル連動カーソルを体感。ライブ表示で端末別レイアウトと10種スタイル切替を確認できます。',
    previewLive: 'ライブ表示',
    exportHtml: 'HTML出力',
    responsiveTag: 'PC · Tablet · Phone',
    emptyTitle: '一致するDoToテンプレートがありません',
    emptyDesc: 'キーワードや業種・スタイルフィルターをリセットしてみてください。',
    resetFilters: 'フィルターをリセット',
    backToLibrary: '一覧へ',
    viewportDesktop: 'Desktop',
    viewportTablet: 'Tablet',
    viewportMobile: 'Phone',
    customizePanel: 'UI調整',
    viewHtmlCode: 'HTMLコード',
    copyHtml: 'HTMLをコピー',
    copied: 'コピーしました',
    saveHtmlFile: '.HTML保存',
    savedToTauri: 'Tauri v2 で保存しました:',
    downloadedInWeb: 'ダウンロード完了:',
    customizerBrand: 'ブランド名',
    customizerStyle: 'UI/UXスタイル即時切替',
    customizerAccent: 'アクセントカラー',
    customizerBlur: 'ガラスぼかし (Blur)',
    customizerOpacity: 'ガラス不透明度',
    customizerReset: '初期値に戻す',
    monthly: '月額',
    yearly: '年額',
    savePercent: '20%お得',
    faqTitle: 'よくある質問',
    testimonialsTitle: '導入・パートナーの声',
    footerNote:
      'DoToPage · Tauri v2 + React + TypeScript + Tailwind v4 · 28 DoToテンプレート · 21業種 · 10 UIスタイル。',
  },
  ko: {
    appName: 'DoToPage',
    appTagline: '전 업종 · 멀티 스타일 랜딩 스튜디오 · Tauri v2',
    runtimeTauri: 'Tauri v2 데스크톱',
    runtimeWeb: '웹 에디션',
    heroPill: 'DoToPage · 28개 DoTo 템플릿 · 21개 업종 · 10가지 UI/UX 스타일 · 커스텀 커서 FX',
    heroTitle: 'DoToPage 라이브러리',
    heroTitleHighlight: '멀티 스타일 · 전 업종 · 완벽 반응형',
    heroDesc:
      'LED 옥외광고·로드쇼·팬덤 서포트 특화 4종을 포함한 28개 DoTo 랜딩 페이지와 21개 업종, 10가지 UI/UX 디자인 스타일, 스타일별 변형 커스텀 커서 & 클릭 애니메이션을 경험하세요.',
    heroPrimaryBtn: '28개 DoTo 템플릿 보기',
    heroSecondaryBtn: 'LED & 로드쇼 특집',
    statTemplates: 'DoTo 템플릿',
    statIndustries: '지원 업종',
    statStyles: 'UI/UX 스타일',
    statThemes: '멀티 배경',
    styleShowcaseLabel: '10가지 정통 UI/UX 스타일',
    styleFilterTitle: '10가지 UI/UX 스타일 필터',
    industryFilterTitle: '21개 업종 필터',
    searchPlaceholder: 'DoTo 템플릿, 업종, 스타일 검색 (예: LED, roadshow, neubrutalism, 전기차)...',
    tabAll: '전체',
    tabDooh: 'LED & 로드쇼',
    tabFeatured: '추천',
    tabFavorites: '즐겨찾기',
    themePickerLabel: '배경 테마',
    languagePickerLabel: '언어',
    cursorFxOn: '커서 효과',
    cursorFxOff: '기본 커서',
    sectionStudioTitle: 'DoTo 인터랙티브 랜딩 라이브러리 (Desktop · Tablet · Phone)',
    sectionStudioSub:
      '카드에 마우스를 올려 3D 틸트와 스타일별 커서 효과를 확인하고, 실시간 보기에서 PC·태블릿·모바일 화면을 체험하세요.',
    previewLive: '실시간 보기',
    exportHtml: 'HTML 내보내기',
    responsiveTag: 'Desktop · Tablet · Phone',
    emptyTitle: '일치하는 DoTo 템플릿이 없습니다',
    emptyDesc: '검색어를 바꾸거나 스타일·업종 필터를 초기화해 보세요.',
    resetFilters: '필터 초기화',
    backToLibrary: '목록으로',
    viewportDesktop: 'Desktop',
    viewportTablet: 'Tablet',
    viewportMobile: 'Phone',
    customizePanel: 'UI 커스텀',
    viewHtmlCode: 'HTML 코드',
    copyHtml: 'HTML 복사',
    copied: '복사됨!',
    saveHtmlFile: '.HTML 저장',
    savedToTauri: 'Tauri v2 저장 완료:',
    downloadedInWeb: '파일 다운로드 완료:',
    customizerBrand: '브랜드 이름',
    customizerStyle: 'UI/UX 스타일 실시간 전환',
    customizerAccent: '포인트 컬러',
    customizerBlur: '유리 블러 강도',
    customizerOpacity: '유리 표면 투명도',
    customizerReset: '기본값 복원',
    monthly: '월간',
    yearly: '연간',
    savePercent: '20% 할인',
    faqTitle: '자주 묻는 질문',
    testimonialsTitle: '파트너 및 고객 후기',
    footerNote:
      'DoToPage · Tauri v2 + React + TypeScript + Tailwind v4 · 28개 DoTo 템플릿 · 21개 업종 · 10가지 UI 스타일.',
  },
};
