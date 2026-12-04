import { ChangelogView } from '@/components/changelog-view';
import { SectionHeading } from '@/components/section-heading';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata({
  locale: 'en',
  routeId: 'changelog',
  title: 'Engineering Changelog',
  description: 'Public-safe engineering changelog written as problem, approach, and result.',
});

export default function ChangelogPage() {
  return (
    <main className="page-shell">
      <SectionHeading
        eyebrow="Engineering Changelog"
        title="Monthly product engineering notes"
        description="Project changes are rewritten into public-safe monthly notes. Each entry keeps the context, the change, and the observed result."
      />
      <ChangelogView locale="en" />
    </main>
  );
}
