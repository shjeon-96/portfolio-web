'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

import { ChangelogArchiveList } from '@/components/changelog-archive-list';
import { ChangelogFocusPanel } from '@/components/changelog-focus-panel';
import { FeaturedChangelogList } from '@/components/featured-changelog-list';
import { getChangelogFocusState, getVisibleChangelogEntries } from '@/lib/changelog-focus';
import { changelogEntries, getFeaturedChangelogEntries, groupChangelogEntriesByDate } from '@/lib/data';
import { changelogEntriesKo } from '@/lib/data-ko';
import type { Locale } from '@/lib/routes';

const copy = {
  en: {
    activeArchiveDescription: 'Monthly records matching the selected evidence filter.',
    activeArchiveTitle: (label: string) => `${label} archive`,
    activeFeaturedTitle: (label: string) => `${label} to review first`,
    defaultArchiveDescription:
      'The default view leads with representative evidence; the full monthly record stays available as an archive.',
    defaultArchiveTitle: 'Full monthly archive',
    defaultFeaturedDescription:
      'Design-system distribution checks, idempotent workers, and release gates are the clearest current signals in this portfolio.',
    defaultFeaturedTitle: 'Three changes to review first',
  },
  ko: {
    activeArchiveDescription: '선택한 근거 필터에 맞는 월별 기록입니다.',
    activeArchiveTitle: (label: string) => `${label} 전체 기록`,
    activeFeaturedTitle: (label: string) => `${label} 핵심 변경`,
    defaultArchiveDescription: '기본 화면에서는 대표 근거를 먼저 보여주고, 전체 월별 기록은 보관 영역으로 분리합니다.',
    defaultArchiveTitle: '월별 전체 기록',
    defaultFeaturedDescription:
      '디자인 시스템 배포 검증, 다시 실행해도 같은 결과가 나는 워커, 릴리즈 게이트처럼 현재 포트폴리오의 방향을 가장 잘 보여주는 변경입니다.',
    defaultFeaturedTitle: '작업 방식을 잘 보여주는 핵심 변경 3개',
  },
};

// The site is a static export, so the ?focus= filter is read in the browser.
// The Suspense fallback is the unfiltered view, which is what the static HTML contains.
export function ChangelogView({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <Suspense fallback={<ChangelogContent focus={undefined} locale={locale} />}>
      <ChangelogFromUrl locale={locale} />
    </Suspense>
  );
}

function ChangelogFromUrl({ locale }: Readonly<{ locale: Locale }>) {
  const values = useSearchParams().getAll('focus');

  return <ChangelogContent focus={values.length > 1 ? values : values[0]} locale={locale} />;
}

function ChangelogContent({ focus, locale }: Readonly<{ focus: string | string[] | undefined; locale: Locale }>) {
  const text = copy[locale];
  const focusState = getChangelogFocusState(focus);
  const visibleEntries = getVisibleChangelogEntries(locale === 'ko' ? changelogEntriesKo : changelogEntries, focusState);
  const featuredEntries = getFeaturedChangelogEntries(visibleEntries);
  const groupedEntries = groupChangelogEntriesByDate(visibleEntries);
  const active = focusState.kind === 'active' ? focusState : null;

  return (
    <>
      <ChangelogFocusPanel focusState={focusState} locale={locale} resultCount={visibleEntries.length} />
      {focusState.kind !== 'invalid' && featuredEntries.length > 0 ? (
        <FeaturedChangelogList
          description={active ? active.rule.description[locale] : text.defaultFeaturedDescription}
          entries={featuredEntries}
          locale={locale}
          title={active ? text.activeFeaturedTitle(active.rule.label[locale]) : text.defaultFeaturedTitle}
        />
      ) : null}
      <ChangelogArchiveList
        defaultOpen={active !== null}
        description={active ? text.activeArchiveDescription : text.defaultArchiveDescription}
        groups={groupedEntries}
        locale={locale}
        title={active ? text.activeArchiveTitle(active.rule.label[locale]) : text.defaultArchiveTitle}
      />
    </>
  );
}
