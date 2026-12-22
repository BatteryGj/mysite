export const site = {
  name: '김건지',
  meta: {
    title: '김건지 | 사이버보안 포트폴리오',
    description:
      '서울여자대학교 사이버보안전공 · 정보보호 소학회 SWLUG 학회장 김건지의 포트폴리오입니다.',
  },
  nav: [
    { id: 'about', label: '소개' },
    { id: 'projects', label: '프로젝트' },
    { id: 'activities', label: '활동' },
    { id: 'skills', label: '기술' },
    { id: 'contact', label: '연락처' },
  ],
  hero: {
    title: '미래의 보안 전문가, 김건지입니다.',
    subtitle: '서울여자대학교 사이버보안전공 · 정보보호 소학회 SWLUG 학회장',
    photo: { src: '/profile.jpg', alt: '김건지 프로필 사진' },
    primaryCta: { label: '프로젝트 보기', target: 'projects' },
    githubCta: { label: 'GitHub', href: 'https://github.com/BatteryGj' },
  },
  about: {
    heading: '소개',
    items: [
      { label: '제1전공', value: '사이버보안전공' },
      { label: '제2전공', value: '개인정보보호전공' },
      { label: '강점', value: '커뮤니케이션 능력' },
      { label: '관심 분야', value: '암호학, 개발, 웹 보안' },
    ],
  },
  projects: {
    heading: '프로젝트',
    featured: [
      {
        title: 'IDOR 방어 접근 제어 구현',
        year: '2026',
        description: '타인 개인정보 노출 0건, 검증 항목 10개 모두 통과',
        metrics: [
          { value: '0건', label: '타인 개인정보 노출' },
          { value: '10/10 통과', label: '검증 항목' },
        ],
        tags: [] as string[],
      },
      {
        title: 'TOTP 기반 다중인증',
        year: '2025',
        description: 'Python으로 구현 후 SWLUG 종강 세미나에서 발표',
        metrics: [] as { value: string; label: string }[],
        tags: ['Python'],
      },
    ],
    compact: [
      {
        title: '스마트홈 보일러 제어 시스템',
        year: '2026',
        description: 'C 소켓 통신으로 두 클라이언트 동시 처리',
        tags: ['C', 'Socket'],
      },
      {
        title: 'AI 기반 분리수거 도우미',
        year: '2025',
        description: '4인 팀, Streamlit 웹 데모 제작',
        tags: ['Streamlit'],
      },
    ],
  },
  activities: {
    heading: '활동 및 수상',
    items: [
      {
        period: '2025 ~ 현재',
        title: '서울여대 정보보호 소학회 SWLUG',
        roles: [
          { label: '학회장', period: '2026.12 ~ 2027', current: true },
          { label: '2학년 기장', period: '2026', current: false },
        ],
      },
      {
        period: '2026.08',
        title: 'Programming GURU1 해커톤',
        detail: 'Python 부문 개인상 수상',
        roles: [],
      },
    ],
  },
  skills: {
    heading: '기술',
    groups: [
      { label: '프로그래밍 언어', items: ['Python', 'C'] },
      { label: '개발 도구', items: ['VS Code', 'Postman'] },
    ],
  },
  contact: {
    heading: '연락처',
    email: 'kunji0526@gmail.com',
    github: 'https://github.com/BatteryGj',
    copiedLabel: '복사했어요',
    copyLabel: '복사',
  },
}

export type SiteData = typeof site
