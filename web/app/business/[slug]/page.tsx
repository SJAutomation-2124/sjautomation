import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ORGANIZATION_JSON_LD, SITE_URL, pageMeta } from '@/lib/seo';
import { SERVICES } from '@/lib/services';
import { WORKS } from '@/lib/works';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: '사업분야' };
  return {
    ...pageMeta({ title: service.seoTitle, description: service.description, path: `/business/${service.slug}`, image: service.img }),
    keywords: service.keywords,
  };
}

const workBySlug = (slug: string) => {
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) throw new Error(`services: unknown work slug ${slug}`);
  return work;
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = [...new Set(service.methods.flatMap((m) => m.works))].map(workBySlug);
  const url = `${SITE_URL}/business/${service.slug}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.seoTitle,
      description: service.description,
      url,
      areaServed: 'KR',
      provider: { '@type': 'Organization', name: ORGANIZATION_JSON_LD.name, alternateName: ORGANIZATION_JSON_LD.alternateName, url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: '사업분야', item: `${SITE_URL}/business` },
        { '@type': 'ListItem', position: 3, name: service.title, item: url },
      ],
    },
  ];

  return (
    <main className="bp-grid">
      <section className="section--tight section--panel">
        <div className="container">
          <div className="crumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <Link href="/business">BUSINESS</Link>
            <span>/</span>
            <span className="current">{service.tag}</span>
          </div>
          <div className="grid split-7-5" style={{ alignItems: 'center', gap: 40 }}>
            <div>
              <span className="badge" style={{ marginBottom: 20 }}>
                사업분야 · 특화 서비스
              </span>
              <h1 style={{ fontSize: 'clamp(30px, 4.4vw, 44px)', fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.025em', marginBottom: 20, wordBreak: 'keep-all' }}>
                {service.title}
              </h1>
              {service.lead.map((p) => (
                <p key={p} style={{ fontSize: 16, lineHeight: 1.85, color: 'var(--muted)', maxWidth: 640, marginBottom: 12 }}>
                  {p}
                </p>
              ))}
            </div>
            <div className="photo-frame" style={{ position: 'relative', height: 'clamp(180px, 28vw, 320px)', background: '#fff' }}>
              <Image src={service.img} alt={service.imgAlt} fill priority sizes="(max-width: 900px) 100vw, 480px" style={{ objectFit: 'contain', objectPosition: service.imgPosition }} />
            </div>
          </div>
        </div>
      </section>

      {/* 이럴 때 */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Eyebrow num="01" label="WHEN" />
          <h2 style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 28 }}>이럴 때 맡겨 주세요</h2>
          <div className="grid grid-2" style={{ gap: 1, background: 'var(--line)', border: '1px solid var(--line)' }}>
            {service.needs.map((n, i) => (
              <div
                key={n}
                style={{
                  background: '#fff',
                  padding: '22px 24px',
                  display: 'flex',
                  gap: 16,
                  alignItems: 'baseline',
                  // 개수가 홀수면 마지막 칸을 한 줄 전체로 늘려 빈 칸이 남지 않게 합니다.
                  gridColumn: service.needs.length % 2 === 1 && i === service.needs.length - 1 ? '1 / -1' : undefined,
                }}
              >
                <span className="mono" style={{ fontSize: 12, color: 'var(--accent)', flexShrink: 0 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{ fontSize: 15, lineHeight: 1.75, wordBreak: 'keep-all' }}>{n}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 이렇게 합니다 */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Eyebrow num="02" label="HOW" />
          <h2 style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 12 }}>이렇게 합니다</h2>
          <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--muted)', marginBottom: 28 }}>방법마다 실제로 해 온 실적을 함께 붙였습니다.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {service.methods.map((m, i) => (
              <div key={m.title} className="card" style={{ padding: 'clamp(20px, 3vw, 28px) clamp(20px, 3vw, 32px)' }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'baseline', marginBottom: 10 }}>
                  <span className="mono" style={{ fontSize: 13, color: 'var(--accent)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 style={{ fontSize: 19, fontWeight: 600, letterSpacing: '-0.01em', lineHeight: 1.5, wordBreak: 'keep-all' }}>{m.title}</h3>
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.85, color: 'var(--body)', margin: '0 0 14px' }}>{m.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px' }}>
                  {m.works.map((s) => {
                    const w = workBySlug(s);
                    return (
                      <Link key={s} href={`/works/${s}`} style={{ fontSize: 14, fontWeight: 500 }}>
                        실적 · {w.title}
                        {w.client ? ` (${w.client})` : ''} →
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {service.note && (
            <div style={{ marginTop: 24, borderLeft: '3px solid var(--accent)', background: '#fff', padding: '22px 26px' }}>
              <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8 }}>{service.note.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.85, color: 'var(--body)', margin: 0 }}>{service.note.text}</p>
            </div>
          )}
        </div>
      </section>

      {/* 관련 실적 */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
            <div>
              <Eyebrow num="03" label="WORKS" />
              <h2 style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em' }}>관련 실적</h2>
            </div>
            <Link href="/works" style={{ fontSize: 14, fontWeight: 500 }}>
              실적사례 전체 보기 →
            </Link>
          </div>
          <div className="grid grid-3">
            {related.map((w) => (
              <Link href={`/works/${w.slug}`} className="card link-card" key={w.slug}>
                <div style={{ position: 'relative', height: 200 }}>
                  <Image src={w.img} alt={w.title} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 400px" style={{ objectFit: 'cover', objectPosition: w.imgPosition }} />
                </div>
                <div className="card-body">
                  <span className="tag mono">{w.category}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.5, wordBreak: 'keep-all' }}>{w.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 자주 묻는 질문 */}
      <section className="section">
        <div className="container">
          <div className="card" style={{ padding: 'clamp(24px, 4vw, 36px) clamp(20px, 4vw, 36px)' }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--accent)', marginBottom: 10 }}>
              FAQ
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 20 }}>자주 묻는 질문</h2>
            <div className="faq-list">
              {service.faqs.map((f, i) => (
                <details key={f.q} className="faq-item">
                  <summary>
                    <span className="mono faq-q">Q{i + 1}</span>
                    <span className="faq-title">{f.q}</span>
                    <svg className="faq-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <div className="faq-answer">
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section--accent" style={{ padding: '76px 0' }}>
        <div className="container grid split-7-5" style={{ alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 32, fontWeight: 600, color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.4, marginBottom: 16, wordBreak: 'keep-all' }}>
              장비 상태부터 함께 보겠습니다
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.85, color: '#c5d6f2', maxWidth: 560 }}>
              지금 쓰시는 장비와 바라는 점을 알려 주시면, 할 수 있는 방법과 개략 견적을 말씀드립니다.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
            <Link href="/request/new" className="btn btn-on-dark" style={{ width: 260 }}>
              제작 · 견적 문의하기
            </Link>
            <Link href="/business" className="btn btn-on-dark-outline" style={{ width: 260 }}>
              사업분야 전체 보기
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}

function Eyebrow({ num, label }: { num: string; label: string }) {
  return (
    <div className="eyebrow">
      <span className="num mono">{num}</span>
      <span className="rule" />
      <span className="label mono">{label}</span>
    </div>
  );
}
