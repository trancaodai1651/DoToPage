import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: 'doto-teacher-portfolio', brandName: "DoToTeacher Studio", industry: 'education',
  designStyle: 'minimal-editorial', defaultTheme: 'light-clean', accentHex: '#2e6282', secondaryHex: '#426970',
  collection: 'portfolio',
  tags: ["giảng viên","giáo án","portfolio đào tạo"],
  heroHeadline: t("Thiết kế lớp theo đầu ra", "Design classes around outcomes", "学習成果から授業を設計", "성과를 기준으로 수업 설계"),
  heroSubheadline: t("Châu trình bày bài tập đầu vào, nội dung lớp và tiêu chí đánh giá cho người học đã đi làm.", "Châu shows baseline tasks, lesson plans and assessment criteria for working adults.", "社会人向けの事前課題、授業計画、評価基準を紹介します。", "직장인을 위한 사전 과제, 수업 설계, 평가 기준을 소개합니다."),
}, {
  variant: 'teacher-curriculum',
  name: "Minh Châu", handle: "@minhchau.day",
  portrait: 'adult-teacher',
  facts: [],
  itemsTitle: t("Chương trình và bài tập mẫu", "Example programs and exercises", "講座・課題サンプル", "교육 과정과 과제 예시"),
  itemsDisplay: 'table', sectionOrder: ["steps","items","links"],
  primarySection: 'steps',
  socials: [socials.instagram, socials.email],
  items: [
    {
      title: t("Thuyết trình cho nhóm dự án", "Presenting to a project team", "プロジェクトチームでの発表", "프로젝트 팀 발표"), meta: t("4 buổi", "4 sessions", "4回", "4회"),
      description: t("Bài cuối là một bài nói 5 phút có dữ liệu. Chấm theo bố cục, dẫn chứng và phản hồi câu hỏi.", "A five-minute final talk uses data. Assess structure, evidence and Q&A handling.", "データを使った5分の発表を、構成、根拠、質疑応答で評価します。", "데이터를 사용한 5분 발표를 구조, 근거, 질의응답으로 평가합니다."),
    },
    {
      title: t("Viết email nội bộ", "Writing internal emails", "社内メール作成", "사내 이메일 작성"), meta: t("3 buổi", "3 sessions", "3回", "3회"),
      description: t("Chỉnh lại một email dài thành yêu cầu có người phụ trách, việc cần làm và hạn phản hồi.", "Rewrite a long email with a clear owner, action and response deadline.", "長いメールを書き直し、担当、対応事項、返信期限を明確にします。", "긴 이메일을 담당자, 요청 사항, 회신 기한이 명확하게 다시 씁니다."),
    },
  ],
  stepsTitle: t("Cách Châu thiết kế bài học", "Châu’s course design process", "授業の設計方法", "수업 설계 과정"),
  steps: [
    {
      title: t("Xem bài đầu vào", "Review baseline work", "事前課題を確認", "사전 과제 확인"),
      description: t("Dùng một nhiệm vụ thật để xác định kỹ năng lớp cần luyện trước.", "Use a real task to find the first skill to practice.", "実務課題を使って最初に練習する技能を決めます。", "실무 과제로 먼저 연습할 역량을 정합니다."),
    },
    {
      title: t("So sánh bài cuối kỳ", "Compare final work", "最終課題を比較", "최종 과제 비교"),
      description: t("Chấm cùng một bộ tiêu chí và trả góp ý áp dụng cho công việc tuần tới.", "Use the same rubric and give feedback for the next workweek.", "同じ基準で採点し、翌週の仕事に使える助言を返します。", "같은 기준표로 평가하고 다음 주 업무에 적용할 피드백을 제공합니다."),
    },
  ],
});
