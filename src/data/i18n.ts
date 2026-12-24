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
  statTemplates: string;
  statIndustries: string;
  statStyles: string;
  tabAll: string;
  tabFeatured: string;
  tabDooh: string;
  tabFavorites: string;
  themePickerLabel: string;
  languagePickerLabel: string;
  clickFeedback: string;
  sectionStudioTitle: string;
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
  customizerReset: string;
  monthly: string;
  yearly: string;
  faqTitle: string;
  testimonialsTitle: string;
}

export const UI_TEXT: Record<Language, UiDictionary> = {
  vi: {
    appName: 'DoToPage',
    appTagline: 'Mẫu landing page theo ngành',
    runtimeTauri: 'Tauri v2 Desktop',
    runtimeWeb: 'Bản Web',
    statTemplates: 'Mẫu DoTo Landing',
    statIndustries: 'Ngành nghề đa dạng',
    statStyles: 'Phong cách UI/UX',
    tabAll: 'Tất cả mẫu',
    tabDooh: 'LED & Roadshow',
    tabFeatured: 'Nổi bật',
    tabFavorites: 'Đã lưu',
    themePickerLabel: 'Đa nền',
    languagePickerLabel: 'Ngôn ngữ',
    clickFeedback: 'Hiệu ứng khi nhấp',
    sectionStudioTitle: 'Chọn mẫu landing page',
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
    customizerReset: 'Khôi phục mặc định',
    monthly: 'Theo tháng',
    yearly: 'Theo năm',
    faqTitle: 'Câu hỏi thường gặp',
    testimonialsTitle: 'Khách hàng & Đối tác nói gì',
  },
  en: {
    appName: 'DoToPage',
    appTagline: 'Landing pages by industry',
    runtimeTauri: 'Tauri v2 Desktop',
    runtimeWeb: 'Web Edition',
    statTemplates: 'DoTo Templates',
    statIndustries: 'Industries',
    statStyles: 'UI/UX Styles',
    tabAll: 'All Templates',
    tabDooh: 'LED & Roadshow',
    tabFeatured: 'Featured',
    tabFavorites: 'Saved',
    themePickerLabel: 'Surface',
    languagePickerLabel: 'Language',
    clickFeedback: 'Click feedback',
    sectionStudioTitle: 'Choose a landing page',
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
    customizerReset: 'Reset defaults',
    monthly: 'Monthly',
    yearly: 'Yearly',
    faqTitle: 'Frequently Asked Questions',
    testimonialsTitle: 'Trusted by partners & clients',
  },
  ja: {
    appName: 'DoToPage',
    appTagline: '多業種・多スタイル LPライブラリ · Tauri v2',
    runtimeTauri: 'Tauri v2 デスクトップ',
    runtimeWeb: 'Web版',
    statTemplates: 'DoToテンプレート',
    statIndustries: '対応業種',
    statStyles: 'UI/UXスタイル',
    tabAll: 'すべて',
    tabDooh: 'LED・ロードショー',
    tabFeatured: '注目',
    tabFavorites: '保存済み',
    themePickerLabel: '背景テーマ',
    languagePickerLabel: '言語',
    clickFeedback: 'クリック効果',
    sectionStudioTitle: 'ランディングページを選ぶ',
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
    customizerReset: '初期値に戻す',
    monthly: '月額',
    yearly: '年額',
    faqTitle: 'よくある質問',
    testimonialsTitle: '導入・パートナーの声',
  },
  ko: {
    appName: 'DoToPage',
    appTagline: '전 업종 · 멀티 스타일 랜딩 스튜디오 · Tauri v2',
    runtimeTauri: 'Tauri v2 데스크톱',
    runtimeWeb: '웹 에디션',
    statTemplates: 'DoTo 템플릿',
    statIndustries: '지원 업종',
    statStyles: 'UI/UX 스타일',
    tabAll: '전체',
    tabDooh: 'LED & 로드쇼',
    tabFeatured: '추천',
    tabFavorites: '즐겨찾기',
    themePickerLabel: '배경 테마',
    languagePickerLabel: '언어',
    clickFeedback: '클릭 효과',
    sectionStudioTitle: '랜딩 페이지 선택',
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
    customizerReset: '기본값 복원',
    monthly: '월간',
    yearly: '연간',
    faqTitle: '자주 묻는 질문',
    testimonialsTitle: '파트너 및 고객 후기',
  },
};
