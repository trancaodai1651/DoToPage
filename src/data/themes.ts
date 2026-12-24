import type { ThemeConfig, ThemeId } from '../types';

export const THEMES: Record<ThemeId, ThemeConfig> = {
  'light-clean': {
    id: 'light-clean',
    name: {
      vi: 'Sáng Tối Giản',
      en: 'Pure Light Studio',
      ja: 'ピュアライト',
      ko: '퓨어 라이트',
    },
    description: {
      vi: 'Nền trắng sáng chuẩn mực, độ tương phản sắc nét & thân thiện trên mọi thiết bị',
      en: 'Crisp editorial alabaster studio surface with ultra-clean readability across devices',
      ja: '高い視認性と清潔感のあるモダンな標準ライト背景',
      ko: '선명한 가독성과 깔끔한 기본 모던 라이트 테마',
    },
    isDark: false,
    isGlass: false,
    swatch: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 55%, #e2e8f0 100%)',
    shellBgClass: 'theme-bg-light-clean text-slate-900',
    surfaceClass: 'bg-white border border-slate-200/90 shadow-sm',
    surfaceElevatedClass: 'bg-white border border-slate-200 shadow-lg shadow-slate-900/5',
    borderClass: 'border-slate-200',
    textPrimaryClass: 'text-slate-950',
    textSecondaryClass: 'text-slate-600',
    textMutedClass: 'text-slate-500',
    accentGradient: 'from-indigo-600 via-blue-600 to-cyan-600',
    badgeClass: 'bg-indigo-50 border border-indigo-200/80 text-indigo-700',
    buttonPrimaryClass:
      'bg-slate-950 hover:bg-slate-800 text-white shadow-md shadow-slate-900/15',
    buttonSecondaryClass:
      'bg-white hover:bg-slate-50 text-slate-800 border border-slate-300',
    canvasBgCss:
      'radial-gradient(circle at 85% 8%, rgba(99,102,241,0.06), transparent 36%), radial-gradient(circle at 12% 85%, rgba(14,165,233,0.06), transparent 38%), linear-gradient(180deg, #ffffff 0%, #f4f7fb 100%)',
    exportBgStyle: 'background: linear-gradient(180deg, #ffffff 0%, #f4f7fb 100%);',
    exportSurfaceStyle:
      'background: #ffffff; border: 1px solid #e2e8f0; box-shadow: 0 6px 24px rgba(15,23,42,0.05);',
    exportTextColor: '#0f172a',
    exportMutedColor: '#475569',
    exportBorderColor: '#e2e8f0',
  },
  'dark-obsidian': {
    id: 'dark-obsidian',
    name: {
      vi: 'Tối Obsidian',
      en: 'Obsidian Dark',
      ja: 'オブシディアンダーク',
      ko: '옵시디언 다크',
    },
    description: {
      vi: 'Nền đen sâu sang trọng với ánh sáng tinh tế chuẩn SaaS, EV & Gaming cao cấp',
      en: 'Deep carbon-obsidian surface with luminescent highlights for tech, EV & gaming',
      ja: '洗練された発光アクセントを備えた重厚なダークモード',
      ko: '세련된 발광 포인트가 돋보이는 딥 다크 테마',
    },
    isDark: true,
    isGlass: false,
    swatch: 'linear-gradient(135deg, #09090b 0%, #18181b 55%, #4f46e5 100%)',
    shellBgClass: 'theme-bg-dark-obsidian text-zinc-100',
    surfaceClass: 'bg-zinc-900/90 border border-zinc-800 shadow-lg shadow-black/30',
    surfaceElevatedClass:
      'bg-zinc-900 border border-zinc-700/80 shadow-xl shadow-black/45',
    borderClass: 'border-zinc-800',
    textPrimaryClass: 'text-white',
    textSecondaryClass: 'text-zinc-300',
    textMutedClass: 'text-zinc-400',
    accentGradient: 'from-indigo-400 via-violet-400 to-sky-400',
    badgeClass: 'bg-zinc-800/90 border border-zinc-700 text-zinc-200',
    buttonPrimaryClass:
      'bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/25',
    buttonSecondaryClass:
      'bg-zinc-800/80 hover:bg-zinc-800 text-zinc-100 border border-zinc-700',
    canvasBgCss:
      'radial-gradient(circle at 50% 0%, rgba(99,102,241,0.16), transparent 45%), linear-gradient(180deg, #09090b 0%, #111116 100%)',
    exportBgStyle:
      'background: radial-gradient(circle at 50% 0%, rgba(99,102,241,0.16), transparent 45%), #09090b;',
    exportSurfaceStyle:
      'background: rgba(24,24,27,0.92); border: 1px solid #27272a; box-shadow: 0 10px 30px rgba(0,0,0,0.35);',
    exportTextColor: '#fafafa',
    exportMutedColor: '#a1a1aa',
    exportBorderColor: '#27272a',
  },
  'paper-warm': {
    id: 'paper-warm',
    name: {
      vi: 'Giấy Kem Tạp Chí',
      en: 'Warm Editorial Paper',
      ja: 'ウォームペーパー',
      ko: '웜 에디토리얼 페이퍼',
    },
    description: {
      vi: 'Tông giấy kem ấm sang trọng cho Bất động sản, Ẩm thực, Thời trang & Spa',
      en: 'Tactile warm cream & stone surface for luxury editorial, architecture & dining',
      ja: '建築・グルメ・ラグジュアリーに最適な上質なクリーム調',
      ko: '럭셔리·건축·다이닝에 어울리는 따뜻한 크림 페이퍼 톤',
    },
    isDark: false,
    isGlass: false,
    swatch: 'linear-gradient(135deg, #fbf8f1 0%, #f3ead8 55%, #d6c3a5 100%)',
    shellBgClass: 'theme-bg-paper-warm text-stone-900',
    surfaceClass: 'bg-[#fffdf9] border border-stone-300/75 shadow-sm',
    surfaceElevatedClass: 'bg-[#fffdf9] border border-stone-300 shadow-lg shadow-stone-900/5',
    borderClass: 'border-stone-300/80',
    textPrimaryClass: 'text-stone-900',
    textSecondaryClass: 'text-stone-700',
    textMutedClass: 'text-stone-500',
    accentGradient: 'from-amber-700 via-orange-700 to-stone-800',
    badgeClass: 'bg-amber-100/80 border border-amber-300/70 text-amber-900',
    buttonPrimaryClass:
      'bg-stone-900 hover:bg-stone-800 text-amber-50 shadow-md shadow-stone-900/15',
    buttonSecondaryClass:
      'bg-[#fffdf9] hover:bg-stone-100 text-stone-900 border border-stone-300',
    canvasBgCss:
      'radial-gradient(circle at 80% 12%, rgba(217,119,6,0.08), transparent 40%), linear-gradient(180deg, #faf6ee 0%, #f2ebe0 100%)',
    exportBgStyle: 'background: linear-gradient(180deg, #faf6ee 0%, #f2ebe0 100%);',
    exportSurfaceStyle: 'background: #fffdf9; border: 1px solid #d6d3d1;',
    exportTextColor: '#1c1917',
    exportMutedColor: '#57534e',
    exportBorderColor: '#d6d3d1',
  },
  'soft-clay': {
    id: 'soft-clay',
    name: {
      vi: 'Soft UI & Clay 3D',
      en: 'Soft Clay Pastel',
      ja: 'ソフトクレイ',
      ko: '소프트 클레이',
    },
    description: {
      vi: 'Nền xanh xám pastel dịu mắt lý tưởng cho phong cách Neumorphism & Claymorphism 3D',
      en: 'Tactile pastel cloud canvas sculpted for Neumorphism & playful Claymorphism 3D',
      ja: 'ニューモーフィズム＆クレイ3Dが映える柔らかなパステル背景',
      ko: '뉴모피즘·클레이 3D에 최적화된 부드러운 파스텔 배경',
    },
    isDark: false,
    isGlass: false,
    swatch: 'linear-gradient(135deg, #e8eef7 0%, #dbeafe 50%, #ede9fe 100%)',
    shellBgClass: 'theme-bg-soft-clay text-slate-900',
    surfaceClass:
      'bg-[#eef3f9] border border-white/80 shadow-[8px_8px_18px_rgba(148,163,184,0.28),-8px_-8px_18px_rgba(255,255,255,0.92)]',
    surfaceElevatedClass:
      'bg-[#f3f7fc] border border-white shadow-[10px_12px_24px_rgba(148,163,184,0.3),-8px_-8px_20px_rgba(255,255,255,0.95)]',
    borderClass: 'border-slate-300/70',
    textPrimaryClass: 'text-slate-900',
    textSecondaryClass: 'text-slate-600',
    textMutedClass: 'text-slate-500',
    accentGradient: 'from-blue-600 via-indigo-500 to-violet-500',
    badgeClass: 'bg-white/80 border border-white text-indigo-700 shadow-sm',
    buttonPrimaryClass:
      'bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-105 text-white shadow-lg shadow-blue-500/25',
    buttonSecondaryClass:
      'bg-[#eef3f9] hover:bg-white text-slate-800 border border-white shadow-[4px_4px_10px_rgba(148,163,184,0.28),-4px_-4px_10px_rgba(255,255,255,0.9)]',
    canvasBgCss:
      'radial-gradient(circle at 18% 18%, rgba(147,197,253,0.35), transparent 45%), radial-gradient(circle at 84% 80%, rgba(196,181,253,0.35), transparent 45%), #eaf0f7',
    exportBgStyle: 'background: #eaf0f7;',
    exportSurfaceStyle:
      'background: #eef3f9; border: 1px solid rgba(255,255,255,0.85); box-shadow: 9px 9px 18px rgba(148,163,184,0.34), -9px -9px 18px rgba(255,255,255,0.94);',
    exportTextColor: '#0f172a',
    exportMutedColor: '#475569',
    exportBorderColor: '#cbd5e1',
  },
  'brutalist-cream': {
    id: 'brutalist-cream',
    name: {
      vi: 'Kem Pop Brutalist',
      en: 'Brutalist Pop Cream',
      ja: 'ブルータリスト',
      ko: '브루탈리스트 팝',
    },
    description: {
      vi: 'Nền kem chấm bi cá tính với đường viền mực đen dày chuẩn Neubrutalism ấn tượng',
      en: 'Energetic dot-grid pop canvas with crisp ink outlines crafted for Neubrutalism',
      ja: 'ドット背景と太枠コントラストが際立つネオブルータリズム背景',
      ko: '도트 그리드와 선명한 잉크 대비의 네오브루탈리즘 배경',
    },
    isDark: false,
    isGlass: false,
    swatch: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fb923c 100%)',
    shellBgClass: 'theme-bg-brutalist-cream text-slate-950',
    surfaceClass: 'bg-white border-2 border-slate-950 shadow-[4px_4px_0px_#020617]',
    surfaceElevatedClass:
      'bg-[#fffdf7] border-2 border-slate-950 shadow-[6px_6px_0px_#020617]',
    borderClass: 'border-slate-950',
    textPrimaryClass: 'text-slate-950',
    textSecondaryClass: 'text-slate-700',
    textMutedClass: 'text-slate-600',
    accentGradient: 'from-orange-600 via-rose-600 to-amber-500',
    badgeClass: 'bg-amber-300 border-2 border-slate-950 text-slate-950',
    buttonPrimaryClass:
      'bg-orange-500 hover:bg-orange-400 text-slate-950 font-extrabold border-2 border-slate-950 shadow-[3px_3px_0px_#020617]',
    buttonSecondaryClass:
      'bg-white hover:bg-amber-100 text-slate-950 font-bold border-2 border-slate-950 shadow-[3px_3px_0px_#020617]',
    canvasBgCss:
      'radial-gradient(rgba(15,23,42,0.12) 1px, transparent 1px), #fff9eb',
    exportBgStyle:
      'background-color: #fff9eb; background-image: radial-gradient(rgba(15,23,42,0.12) 1px, transparent 1px); background-size: 20px 20px;',
    exportSurfaceStyle:
      'background: #ffffff; border: 2.5px solid #020617; box-shadow: 5px 5px 0 #020617;',
    exportTextColor: '#020617',
    exportMutedColor: '#334155',
    exportBorderColor: '#020617',
  },
  'cyber-grid': {
    id: 'cyber-grid',
    name: {
      vi: 'Lưới Kiến Trúc Tech',
      en: 'Architectural Grid',
      ja: 'テックグリッド',
      ko: '아키텍처 그리드',
    },
    description: {
      vi: 'Nền lưới kỹ thuật chính xác màu xanh đêm cho DevTools, Fintech & An ninh mạng',
      en: 'Precision midnight engineering grid built for DevTools, Fintech & Cybersecurity',
      ja: '精密なグリッド構造のミッドナイトテック背景',
      ko: '정밀한 엔지니어링 그리드 미드나잇 테마',
    },
    isDark: true,
    isGlass: false,
    swatch: 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #0284c7 100%)',
    shellBgClass: 'theme-bg-cyber-grid text-slate-100',
    surfaceClass: 'bg-slate-900/85 backdrop-blur-md border border-sky-500/20 shadow-lg',
    surfaceElevatedClass:
      'bg-slate-900/95 border border-sky-400/35 shadow-xl shadow-sky-950/50',
    borderClass: 'border-sky-500/20',
    textPrimaryClass: 'text-sky-50',
    textSecondaryClass: 'text-slate-300',
    textMutedClass: 'text-slate-400',
    accentGradient: 'from-sky-400 via-cyan-300 to-blue-500',
    badgeClass: 'bg-sky-500/15 border border-sky-400/30 text-sky-300',
    buttonPrimaryClass:
      'bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold shadow-lg shadow-sky-500/25',
    buttonSecondaryClass:
      'bg-slate-900/80 hover:bg-slate-800 text-sky-100 border border-sky-500/30',
    canvasBgCss:
      'linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.08) 1px, transparent 1px), radial-gradient(circle at 50% 10%, rgba(14,165,233,0.2), transparent 50%), #020617',
    exportBgStyle:
      'background-color: #020617; background-image: linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.08) 1px, transparent 1px); background-size: 36px 36px;',
    exportSurfaceStyle:
      'background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.24);',
    exportTextColor: '#f0f9ff',
    exportMutedColor: '#94a3b8',
    exportBorderColor: 'rgba(56,189,248,0.24)',
  },
  'glass-aurora': {
    id: 'glass-aurora',
    name: {
      vi: 'Kính Mờ Aurora',
      en: 'Glassmorphism Aurora',
      ja: 'グラスオーロラ',
      ko: '글래스 오로라',
    },
    description: {
      vi: 'Phong cách Glassmorphism kính mờ nổi khối trên nền cực quang chuyển sắc',
      en: 'Frosted translucent glass surfaces floating above vibrant aurora mesh orbs',
      ja: '鮮やかなオーロラメッシュ上に浮かぶすりガラススタイル',
      ko: '오로라 메쉬 배경 위에 떠 있는 반투명 글래스모피즘',
    },
    isDark: true,
    isGlass: true,
    swatch: 'linear-gradient(135deg, #4f46e5 0%, #9333ea 50%, #06b6d4 100%)',
    shellBgClass: 'theme-bg-glass-aurora text-white',
    surfaceClass:
      'bg-white/[0.09] backdrop-blur-2xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.28)]',
    surfaceElevatedClass:
      'bg-white/[0.14] backdrop-blur-2xl border border-white/25 shadow-[0_12px_40px_rgba(15,23,42,0.4)]',
    borderClass: 'border-white/20',
    textPrimaryClass: 'text-white',
    textSecondaryClass: 'text-indigo-100/90',
    textMutedClass: 'text-indigo-200/70',
    accentGradient: 'from-cyan-400 via-indigo-400 to-fuchsia-400',
    badgeClass: 'bg-white/15 border border-white/25 text-white backdrop-blur-md',
    buttonPrimaryClass:
      'bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/30 hover:brightness-110',
    buttonSecondaryClass:
      'bg-white/12 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md',
    canvasBgCss:
      'radial-gradient(circle at 15% 20%, rgba(56,189,248,0.42), transparent 42%), radial-gradient(circle at 82% 18%, rgba(192,132,252,0.45), transparent 45%), radial-gradient(circle at 50% 85%, rgba(99,102,241,0.4), transparent 50%), linear-gradient(135deg, #0b1026 0%, #151136 52%, #0c1f35 100%)',
    exportBgStyle:
      'background: radial-gradient(circle at 15% 20%, rgba(56,189,248,0.38), transparent 42%), radial-gradient(circle at 82% 18%, rgba(192,132,252,0.42), transparent 45%), radial-gradient(circle at 50% 85%, rgba(99,102,241,0.38), transparent 50%), linear-gradient(135deg, #0b1026 0%, #151136 52%, #0c1f35 100%);',
    exportSurfaceStyle:
      'background: rgba(255,255,255,0.1); backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px); border: 1px solid rgba(255,255,255,0.22); box-shadow: 0 12px 40px rgba(0,0,0,0.28);',
    exportTextColor: '#ffffff',
    exportMutedColor: 'rgba(224,231,255,0.78)',
    exportBorderColor: 'rgba(255,255,255,0.22)',
  },
  'mesh-sunset': {
    id: 'mesh-sunset',
    name: {
      vi: 'Hoàng Hôn Gradient',
      en: 'Warm Sunset Mesh',
      ja: 'サンセットメッシュ',
      ko: '선셋 그라디언트',
    },
    description: {
      vi: 'Dải màu cam san hô — hồng phấn rực rỡ giàu cảm xúc cho Agency, Làm đẹp & Sự kiện',
      en: 'Luminous coral, rose, and amber mesh crafted for agencies, beauty & lifestyle',
      ja: '温かみのあるサンセットカラーのグラデーション背景',
      ko: '따뜻한 코랄·로즈 노을 메쉬 그라디언트 테마',
    },
    isDark: false,
    isGlass: true,
    swatch: 'linear-gradient(135deg, #fb7185 0%, #f59e0b 52%, #fef3c7 100%)',
    shellBgClass: 'theme-bg-mesh-sunset text-rose-950',
    surfaceClass:
      'bg-white/65 backdrop-blur-xl border border-white/75 shadow-[0_8px_32px_rgba(244,63,94,0.12)]',
    surfaceElevatedClass:
      'bg-white/82 backdrop-blur-2xl border border-white/90 shadow-[0_14px_40px_rgba(244,63,94,0.16)]',
    borderClass: 'border-rose-200/70',
    textPrimaryClass: 'text-rose-950',
    textSecondaryClass: 'text-rose-900/80',
    textMutedClass: 'text-rose-800/65',
    accentGradient: 'from-rose-600 via-orange-500 to-amber-500',
    badgeClass: 'bg-white/75 border border-rose-200 text-rose-800 backdrop-blur-md',
    buttonPrimaryClass:
      'bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-lg shadow-rose-500/25 hover:brightness-105',
    buttonSecondaryClass:
      'bg-white/75 hover:bg-white/95 text-rose-950 border border-rose-200/80 backdrop-blur-md',
    canvasBgCss:
      'radial-gradient(circle at 12% 18%, rgba(251,113,133,0.34), transparent 46%), radial-gradient(circle at 86% 24%, rgba(251,191,36,0.35), transparent 45%), radial-gradient(circle at 50% 90%, rgba(244,114,182,0.25), transparent 45%), linear-gradient(135deg, #fff1f2 0%, #fff7ed 50%, #fef3c7 100%)',
    exportBgStyle:
      'background: radial-gradient(circle at 12% 18%, rgba(251,113,133,0.32), transparent 46%), radial-gradient(circle at 86% 24%, rgba(251,191,36,0.34), transparent 45%), linear-gradient(135deg, #fff1f2 0%, #fff7ed 50%, #fef3c7 100%);',
    exportSurfaceStyle:
      'background: rgba(255,255,255,0.72); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); border: 1px solid rgba(255,255,255,0.85);',
    exportTextColor: '#4c0519',
    exportMutedColor: '#881337',
    exportBorderColor: 'rgba(251,113,133,0.35)',
  },
  'ocean-depth': {
    id: 'ocean-depth',
    name: {
      vi: 'Đại Dương Sâu',
      en: 'Deep Ocean Teal',
      ja: 'ディープオーシャン',
      ko: '딥 오션 틸',
    },
    description: {
      vi: 'Nền xanh đại dương ánh ngọc lam mượt mà cho Du lịch, Fintech & Đám mây',
      en: 'Deep marine cyan-sapphire backdrop ideal for travel, fintech & cloud brands',
      ja: '深いマリンブルーと洗練されたティールアクセント',
      ko: '깊은 바다 사파이어와 청록 포인트 테마',
    },
    isDark: true,
    isGlass: true,
    swatch: 'linear-gradient(135deg, #042f2e 0%, #0e7490 55%, #38bdf8 100%)',
    shellBgClass: 'theme-bg-ocean-depth text-cyan-50',
    surfaceClass:
      'bg-cyan-950/40 backdrop-blur-2xl border border-cyan-300/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)]',
    surfaceElevatedClass:
      'bg-cyan-900/45 backdrop-blur-2xl border border-cyan-200/30 shadow-[0_12px_36px_rgba(6,182,212,0.18)]',
    borderClass: 'border-cyan-300/20',
    textPrimaryClass: 'text-white',
    textSecondaryClass: 'text-cyan-100/90',
    textMutedClass: 'text-cyan-200/70',
    accentGradient: 'from-teal-300 via-cyan-300 to-sky-400',
    badgeClass: 'bg-cyan-400/15 border border-cyan-300/30 text-cyan-100 backdrop-blur-md',
    buttonPrimaryClass:
      'bg-gradient-to-r from-teal-400 to-sky-400 text-slate-950 font-semibold shadow-lg shadow-cyan-500/25 hover:brightness-110',
    buttonSecondaryClass:
      'bg-white/10 hover:bg-white/20 text-white border border-cyan-200/25 backdrop-blur-md',
    canvasBgCss:
      'radial-gradient(circle at 20% 25%, rgba(20,184,166,0.35), transparent 45%), radial-gradient(circle at 80% 75%, rgba(14,165,233,0.35), transparent 45%), linear-gradient(145deg, #031926 0%, #063042 50%, #04232c 100%)',
    exportBgStyle:
      'background: radial-gradient(circle at 20% 25%, rgba(20,184,166,0.35), transparent 45%), radial-gradient(circle at 80% 75%, rgba(14,165,233,0.35), transparent 45%), linear-gradient(145deg, #031926 0%, #063042 50%, #04232c 100%);',
    exportSurfaceStyle:
      'background: rgba(8,51,68,0.48); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(103,232,249,0.22);',
    exportTextColor: '#ecfeff',
    exportMutedColor: 'rgba(165,243,252,0.78)',
    exportBorderColor: 'rgba(103,232,249,0.22)',
  },
  'emerald-forest': {
    id: 'emerald-forest',
    name: {
      vi: 'Ngọc Lục Bảo',
      en: 'Botanical Emerald',
      ja: 'ボタニカルエメラルド',
      ko: '보태니컬 에메랄드',
    },
    description: {
      vi: 'Sắc xanh ngọc lục bảo thư thái cho Thể hình, Năng lượng xanh & Chăm sóc sức khỏe',
      en: 'Calm emerald botanical surface for fitness, sustainability & wellness brands',
      ja: 'ウェルネス・環境テックに映える落ち着いたエメラルド背景',
      ko: '피트니스·그린테크·웰니스에 어울리는 차분한 에메랄드 테마',
    },
    isDark: true,
    isGlass: false,
    swatch: 'linear-gradient(135deg, #022c22 0%, #065f46 52%, #34d399 100%)',
    shellBgClass: 'theme-bg-emerald-forest text-emerald-50',
    surfaceClass: 'bg-emerald-950/60 border border-emerald-400/20 shadow-lg',
    surfaceElevatedClass: 'bg-emerald-950/85 border border-emerald-300/30 shadow-xl',
    borderClass: 'border-emerald-400/20',
    textPrimaryClass: 'text-emerald-50',
    textSecondaryClass: 'text-emerald-100/85',
    textMutedClass: 'text-emerald-200/65',
    accentGradient: 'from-emerald-300 via-teal-300 to-lime-300',
    badgeClass: 'bg-emerald-400/15 border border-emerald-300/30 text-emerald-100',
    buttonPrimaryClass:
      'bg-gradient-to-r from-emerald-400 to-teal-400 text-emerald-950 font-semibold shadow-lg shadow-emerald-500/25 hover:brightness-110',
    buttonSecondaryClass:
      'bg-white/10 hover:bg-white/18 text-emerald-50 border border-emerald-200/25',
    canvasBgCss:
      'radial-gradient(circle at 18% 20%, rgba(16,185,129,0.32), transparent 45%), radial-gradient(circle at 82% 80%, rgba(52,211,153,0.2), transparent 48%), linear-gradient(150deg, #021c16 0%, #042f26 55%, #06251f 100%)',
    exportBgStyle:
      'background: radial-gradient(circle at 18% 20%, rgba(16,185,129,0.32), transparent 45%), linear-gradient(150deg, #021c16 0%, #042f26 55%, #06251f 100%);',
    exportSurfaceStyle:
      'background: rgba(6,78,59,0.55); border: 1px solid rgba(110,231,183,0.22);',
    exportTextColor: '#ecfdf5',
    exportMutedColor: 'rgba(167,243,208,0.75)',
    exportBorderColor: 'rgba(110,231,183,0.22)',
  },
};

export const THEME_LIST: ThemeConfig[] = Object.values(THEMES);
