type NavLink = { href: string; label: string; children?: { href: string; label: string }[] };

// children이 있으면 넓은 화면에서 메뉴에 마우스를 올렸을 때 아래로 펼쳐집니다 (휴대폰에서는 감춤).
export const NAV_LINKS: NavLink[] = [
  { href: '/about', label: '회사소개' },
  {
    href: '/business',
    label: '사업분야',
    children: [
      { href: '/business', label: '사업분야 전체' },
      { href: '/business/retrofit', label: '노후 장비 개조 · 리트로핏' },
      { href: '/business/motion-tuning', label: '모션 제어 · 서보 튜닝' },
    ],
  },
  { href: '/works', label: '실적사례' },
  { href: '/archive', label: '자료실' },
  { href: '/notice', label: '공지 · 칼럼' },
];
