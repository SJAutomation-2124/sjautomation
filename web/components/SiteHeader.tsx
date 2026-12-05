'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/nav';
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF } from '@/lib/contact';

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container util-row">
        <span>
          경기 화성 · 자동화 기계 제작 · 가공 · 로보틱스 · 임베디드 · PLC 솔루션
        </span>
        <span>
          <a href={PHONE_HREF}>T. {PHONE}</a>　·　<a href={EMAIL_HREF}>{EMAIL}</a>
        </span>
      </div>

      <div className="container main-row">
        <Link href="/" className="brand">
          <Image src="/brand/sj-emblem-dark.svg" alt="" width={54} height={54} className="brand-mark" priority unoptimized />
          <span className="brand-words">
            <span className="brand-name">SJ MOTION</span>
            <span className="brand-tag mono">산업자동화 설계 · 제작</span>
          </span>
        </Link>

        <nav className="nav-row" aria-label="주요 메뉴">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + '/');
            const pill = (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-pill${active ? ' is-active' : ''}`}
              >
                {link.label}
              </Link>
            );
            if (!link.children) return pill;
            // 클릭한 링크에 포커스가 남으면 하위 메뉴가 계속 펼쳐져 있으므로 클릭 뒤 포커스를 풉니다.
            return (
              <div className="nav-item" key={link.href} onClick={() => (document.activeElement as HTMLElement | null)?.blur()}>
                {pill}
                <div className="nav-sub">
                  <div className="nav-sub-inner">
                    {link.children.map((c, i) => (
                      <Fragment key={c.href + c.label}>
                        <Link href={c.href} className={pathname === c.href ? 'is-current' : undefined}>
                          {c.num && <span className="nav-sub-num mono">{c.num}</span>}
                          {c.label}
                        </Link>
                        {i === 0 && <span className="nav-sub-sep" />}
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
          <Link href="/request" className="nav-pill is-cta">
            견적 문의
          </Link>
        </nav>
      </div>
    </header>
  );
}
