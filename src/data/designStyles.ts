import type { DesignStyleMeta } from '../types';

export const DESIGN_STYLES: DesignStyleMeta[] = [
  {
    id: 'all',
    label: {
      vi: 'Tất cả phong cách',
      en: 'All UI Styles',
      ja: '全UIスタイル',
      ko: '전체 UI 스타일',
    },
    shortDesc: {
      vi: 'Toàn bộ 10 trường phái thiết kế UI/UX hiện đại',
      en: 'All 10 contemporary UI/UX design philosophies',
      ja: '全10種類のモダンUI/UXデザイン様式',
      ko: '10가지 현대 UI/UX 디자인 스타일 전체',
    },
    accent: '#4f46e5',
    previewBadge: 'ALL',
  },
  {
    id: 'minimal-editorial',
    label: {
      vi: 'Minimalist Swiss',
      en: 'Minimalist Swiss',
      ja: 'ミニマル・スイス',
      ko: '미니멀 스위스',
    },
    shortDesc: {
      vi: 'Tối giản sắc nét, khoảng trắng chuẩn xác và dễ đọc tối đa',
      en: 'Razor-sharp whitespace, crisp hairlines, effortless clarity',
      ja: '洗練された余白と高い可読性のミニマル設計',
      ko: '정교한 여백과 선명한 타이포그래피 중심 미니멀',
    },
    accent: '#0f172a',
    previewBadge: 'MINIMAL',
  },
  {
    id: 'bento-modern',
    label: {
      vi: 'Bento Grid',
      en: 'Modern Bento',
      ja: 'Bentoグリッド',
      ko: '모던 벤토',
    },
    shortDesc: {
      vi: 'Bố cục khối mô-đun Bento kiểu Apple & Linear đầy tính hệ thống',
      en: 'Modular Apple/Linear-inspired card grids with tight telemetry',
      ja: 'モジュラー構造で情報を整理するBentoグリッドUI',
      ko: '모듈형 카드 그리드로 정보를 구조화하는 벤토 UI',
    },
    accent: '#6366f1',
    previewBadge: 'BENTO',
  },
  {
    id: 'neubrutalism',
    label: {
      vi: 'Neubrutalism',
      en: 'Neubrutalism',
      ja: 'ネオブルータリズム',
      ko: '네오브루탈리즘',
    },
    shortDesc: {
      vi: 'Viền đen dày sắc nét, bóng đổ cứng lệch trục & màu sắc cá tính bùng nổ',
      en: 'Bold ink borders, crisp hard-offset shadows & high-energy color pops',
      ja: '太い枠線とハードシャドウが印象的なポップ＆大胆UI',
      ko: '두꺼운 테두리와 선명한 하드 섀도우의 개성 넘치는 UI',
    },
    accent: '#f97316',
    previewBadge: 'BRUTAL',
  },
  {
    id: 'neumorphism',
    label: {
      vi: 'Neumorphism',
      en: 'Neumorphism',
      ja: 'ニューモーフィズム',
      ko: '뉴모피즘',
    },
    shortDesc: {
      vi: 'Bề mặt nổi mềm 3D với bóng đổ kép sáng–tối êm dịu, thân thiện thị giác',
      en: 'Tactile soft extruded surfaces sculpted with dual light/shadow depth',
      ja: '柔らかな光と影で立体感を表現するソフトUI',
      ko: '부드러운 양각 빛·그림자로 촉각적 입체감을 주는 소프트 UI',
    },
    accent: '#10b981',
    previewBadge: 'SOFT UI',
  },
  {
    id: 'claymorphism',
    label: {
      vi: 'Claymorphism 3D',
      en: 'Claymorphism 3D',
      ja: 'クレイモーフィズム',
      ko: '클레이모피즘 3D',
    },
    shortDesc: {
      vi: 'Khối bo tròn phồng mềm kiểu đất sét 3D thân thiện, tươi vui & bắt mắt',
      en: 'Playful 3D inflated pastel cards with glossy inner highlights',
      ja: '丸みのある3Dクレイ質感で親しみやすいデザイン',
      ko: '부풀어 오른 3D 클레이 질감의 친근하고 생동감 있는 UI',
    },
    accent: '#3b82f6',
    previewBadge: 'CLAY 3D',
  },
  {
    id: 'glassmorphism',
    label: {
      vi: 'Glassmorphism',
      en: 'Glassmorphism',
      ja: 'グラスモーフィズム',
      ko: '글래스모피즘',
    },
    shortDesc: {
      vi: 'Kính mờ xuyên thấu backdrop-blur nổi khối cùng viền phản quang tinh tế',
      en: 'Frosted translucent glass layers with specular edges & aurora glow',
      ja: 'すりガラスの透過と光沢エッジによる奥行き表現',
      ko: '반투명 유리 블러와 광택 테두리의 입체적 글래스 UI',
    },
    accent: '#06b6d4',
    previewBadge: 'GLASS',
  },
  {
    id: 'luxury-serif',
    label: {
      vi: 'Luxury Editorial',
      en: 'Luxury Editorial',
      ja: 'ラグジュアリー',
      ko: '럭셔리 에디토리얼',
    },
    shortDesc: {
      vi: 'Kiểu chữ Serif tạp chí cao cấp, đường kẻ mảnh và nhịp điệu tinh tế',
      en: 'High-fashion serif typography, refined proportions & quiet prestige',
      ja: 'セリフ体と繊細な余白が品格を宿すエディトリアル様式',
      ko: '세리프 타이포그래피와 절제된 품격의 럭셔리 에디토리얼',
    },
    accent: '#b45309',
    previewBadge: 'LUXURY',
  },
  {
    id: 'dark-futuristic',
    label: {
      vi: 'Dark Cyber Tech',
      en: 'Dark Cyber Tech',
      ja: 'ダークテック',
      ko: '다크 사이버 테크',
    },
    shortDesc: {
      vi: 'Nền tối công nghệ cao, ánh sáng neon mảnh và thông số kỹ thuật sắc bén',
      en: 'High-contrast obsidian canvas with crisp luminescent tech accents',
      ja: '精悍なダーク背景とシャープな発光アクセントの先進UI',
      ko: '고대비 다크 배경과 정밀한 발광 포인트의 첨단 테크 UI',
    },
    accent: '#8b5cf6',
    previewBadge: 'CYBER',
  },
  {
    id: 'aurora-gradient',
    label: {
      vi: 'Aurora Gradient',
      en: 'Aurora Gradient',
      ja: 'オーロラグラデ',
      ko: '오로라 그라디언트',
    },
    shortDesc: {
      vi: 'Chuyển sắc sống động đầy cảm xúc, thẻ mượt mà giàu chiều sâu thị giác',
      en: 'Expressive color-field gradients with fluid luminous storytelling',
      ja: '豊かなグラデーションが躍動感を生むビジュアル重視設計',
      ko: '감각적인 컬러 그라디언트와 부드러운 스토리텔링 UI',
    },
    accent: '#ec4899',
    previewBadge: 'AURORA',
  },
  {
    id: 'corporate-trust',
    label: {
      vi: 'Enterprise Trust',
      en: 'Enterprise Trust',
      ja: 'エンタープライズ',
      ko: '엔터프라이즈',
    },
    shortDesc: {
      vi: 'Cấu trúc cột chuẩn mực, chứng nhận uy tín và trải nghiệm B2B tin cậy',
      en: 'Authoritative structured grids engineered for enterprise credibility',
      ja: '信頼性と堅実さを重視したB2B・法人向けグリッド構成',
      ko: '신뢰성과 체계적 구조가 돋보이는 B2B 엔터프라이즈 UI',
    },
    accent: '#0284c7',
    previewBadge: 'B2B PRO',
  },
];

export const DESIGN_STYLE_MAP = Object.fromEntries(
  DESIGN_STYLES.map((s) => [s.id, s])
) as Record<DesignStyleMeta['id'], DesignStyleMeta>;
