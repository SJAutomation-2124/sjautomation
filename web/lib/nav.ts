type NavChild = { href: string; label: string; num?: string };
type NavLink = { href: string; label: string; children?: NavChild[] };

// children이 있으면 넓은 화면에서 메뉴에 마우스를 올렸을 때 아래로 펼쳐집니다 (휴대폰에서는 감춤).
// 사업분야 하위 메뉴는 사업분야 페이지의 순서 · 번호와 똑같이 맞춥니다 (#machine 등은 app/business/page.tsx의 AREAS id).
export const NAV_LINKS: NavLink[] = [
  { href: '/about', label: '회사소개' },
  {
    href: '/business',
    label: '사업분야',
    children: [
      { href: '/business', label: '사업분야 전체' },
      { href: '/business#machine', label: '자동화 기계 제작', num: '01' },
      { href: '/business/retrofit', label: '노후 장비 개조 · 리트로핏', num: '+' },
      { href: '/business/motion-tuning', label: '서보 · 모션 튜닝 외주', num: '+' },
      { href: '/business#machining', label: '설계 · 가공', num: '02' },
      { href: '/business#control', label: '모션 · 제어', num: '03' },
      { href: '/business#smart-factory', label: '스마트팩토리 · 고도화', num: '04' },
    ],
  },
  { href: '/works', label: '실적사례' },
  { href: '/archive', label: '자료실' },
  { href: '/notice', label: '공지 · 칼럼' },
];
