import type { ChangelogEntry, ChangelogFocusKey } from '@/lib/data';
import { getRoutePath, type Locale } from '@/lib/routes';

type ChangelogCategory = ChangelogEntry['category'];

type ChangelogFocusRule = {
  categories: ChangelogCategory[];
  description: Record<Locale, string>;
  label: Record<Locale, string>;
  tags: Record<Locale, string[]>;
};

export type ChangelogFocusState =
  | {
      kind: 'all';
    }
  | {
      kind: 'active';
      key: ChangelogFocusKey;
      rule: ChangelogFocusRule;
    }
  | {
      kind: 'invalid';
      value: string;
    };

export const changelogFocusRules: Record<ChangelogFocusKey, ChangelogFocusRule> = {
  editor: {
    categories: ['editor-engine', 'export-deploy', 'testing-ci', 'performance'],
    description: {
      en: 'Filtered to entries that support the editor-state, output-parity, regression, and performance story.',
      ko: '에디터 상태, 결과물 일관성, 회귀 검증, 성능 근거를 뒷받침하는 항목만 모았습니다.',
    },
    label: {
      en: 'Editor Evidence',
      ko: '에디터 근거',
    },
    tags: {
      en: ['editor engine', 'export/deploy', 'regression', 'performance'],
      ko: ['에디터 엔진', '내보내기/배포', '회귀 검증', '성능'],
    },
  },
  ops: {
    categories: ['ops-platform', 'admin-ops', 'pos-system', 'realtime-backend'],
    description: {
      en: 'Filtered to entries that support the B2B operations-console, workflow-state, migration, and realtime operations story.',
      ko: 'B2B 운영 콘솔, 업무 상태, 마이그레이션, 실시간 운영 흐름을 뒷받침하는 항목만 모았습니다.',
    },
    label: {
      en: 'Operations Evidence',
      ko: '운영 콘솔 근거',
    },
    tags: {
      en: ['B2B console', 'workflow state', 'migration', 'realtime ops'],
      ko: ['B2B 콘솔', '업무 상태', '마이그레이션', '실시간 운영'],
    },
  },
  'mobile-release': {
    categories: ['mobile-release', 'native-product', 'app-review-tooling'],
    description: {
      en: 'Filtered to mobile product entries where UI delivery, native configuration, store review, and release evidence move together.',
      ko: 'UI 구현, 네이티브 설정, 스토어 검토, 릴리즈 근거가 함께 움직이는 모바일 제품 항목만 모았습니다.',
    },
    label: {
      en: 'Mobile Release Evidence',
      ko: '모바일 릴리즈 근거',
    },
    tags: {
      en: ['mobile release', 'native product', 'store review'],
      ko: ['모바일 릴리즈', '네이티브 제품', '스토어 검토'],
    },
  },
  'design-system': {
    categories: ['design-system'],
    description: {
      en: 'Filtered to entries about shared component contracts, distribution, lint rules, and upgrade paths.',
      ko: '공용 컴포넌트 계약, 배포 경로, 린트 규칙, 올리는 방법을 다룬 항목만 모았습니다.',
    },
    label: {
      en: 'Design System Evidence',
      ko: '디자인 시스템 근거',
    },
    tags: {
      en: ['distribution', 'lint rules', 'server/client boundary', 'accessibility'],
      ko: ['배포 경로', '린트 규칙', '서버·클라이언트 경계', '접근성'],
    },
  },
  'game-systems': {
    categories: ['game-runtime'],
    description: {
      en: 'Filtered to entries about game rules, level tooling, release loops, and the metrics behind each fix.',
      ko: '게임 규칙, 판 도구, 출시 루프, 수정의 근거가 된 지표를 다룬 항목만 모았습니다.',
    },
    label: {
      en: 'Game Runtime Evidence',
      ko: '게임 런타임 근거',
    },
    tags: {
      en: ['rules core', 'level tooling', 'release loop', 'metrics'],
      ko: ['규칙 코어', '판 도구', '출시 루프', '지표'],
    },
  },
};

export function getChangelogFocusHref(locale: Locale, focus: ChangelogFocusKey) {
  const pathname = getChangelogIndexHref(locale);

  return `${pathname}?focus=${focus}`;
}

export function getChangelogIndexHref(locale: Locale) {
  return getRoutePath('changelog', locale);
}

export function getChangelogFocusState(focus: string | string[] | undefined): ChangelogFocusState {
  if (focus === undefined) {
    return { kind: 'all' };
  }

  if (Array.isArray(focus)) {
    return { kind: 'invalid', value: focus.join(', ') };
  }

  if (isChangelogFocusKey(focus)) {
    return { kind: 'active', key: focus, rule: changelogFocusRules[focus] };
  }

  return { kind: 'invalid', value: focus };
}

export function getVisibleChangelogEntries(entries: ChangelogEntry[], focusState: ChangelogFocusState) {
  if (focusState.kind === 'all') {
    return entries;
  }

  if (focusState.kind === 'invalid') {
    return [];
  }

  return entries.filter((entry) => focusState.rule.categories.includes(entry.category));
}

function isChangelogFocusKey(value: string): value is ChangelogFocusKey {
  return value in changelogFocusRules;
}
