import { ChangelogView } from '@/components/changelog-view';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata({
  locale: 'ko',
  routeId: 'changelog',
  title: '엔지니어링 체인지로그',
  description: '월별로 정리한 공개 가능한 엔지니어링 체인지로그입니다.',
});

export default function KoreanChangelogPage() {
  return (
    <main className="page-shell">
      <SectionHeading
        eyebrow="변경 기록"
        title="월별 제품 엔지니어링 기록"
        description="프로젝트별 변경을 공개 가능한 월별 기록으로 정리합니다. 각 항목은 문제 배경, 실제 변경, 확인한 내용만 남깁니다."
      />
      <ChangelogView locale="ko" />
    </main>
  );
}
