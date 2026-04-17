import Link from 'next/link';
import { articles } from '@/data/articles';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

export default function MediaPage() {
  return (
    <div className="min-h-screen pt-16">

      {/* ── HERO ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">Media & Insights</span>
          <h1 className="heading-xl text-black mb-6" data-reveal="text">
            Thought Leadership
          </h1>
          <p className="text-xl text-[#5A5A5A] max-w-2xl leading-relaxed">
            Digital governance and sovereign technology for African governments.
          </p>
        </div>
      </section>

      {/* ── ARTICLES GRID ── */}
      <section className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">Latest Articles</span>
          <h2 className="heading-lg text-black mb-12" data-reveal="text">
            Articles
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E5E5]">
            {articles.map((article, index) => (
              <Card
                key={index}
                className="flex flex-col border-0 card-hover"
                data-reveal="card"
                data-stagger={String(index % 6)}
              >
                {/* Article image — colored placeholder by category */}
                <div
                  className="h-40 w-full flex items-end p-4"
                  style={{
                    background: article.category === 'Public Safety'
                      ? '#0D3B6E'
                      : article.category === 'Parliament'
                      ? '#6E1D3A'
                      : article.category === 'Healthcare'
                      ? '#1B7A6E'
                      : '#1A3C2A',
                  }}
                >
                  <Badge variant="outline" className="border-white/40 text-white/80 bg-transparent">
                    {article.category}
                  </Badge>
                </div>

                <CardHeader className="pb-2">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A] mb-1">
                    {article.date} · {article.readTime}
                  </p>
                  <CardTitle className="text-base leading-tight">{article.title}</CardTitle>
                </CardHeader>

                <CardContent className="flex flex-col flex-1 pt-0">
                  <CardDescription className="line-clamp-2 mb-6 flex-1">{article.summary}</CardDescription>
                  <Button variant="ghost" className="self-start px-0 text-black hover:text-[#C9A84C] hover:bg-transparent" asChild>
                    <Link href={`/media/${article.slug}`}>Read Article →</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNICAL DOCUMENTATION ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">Resources</span>
          <h2 className="heading-lg text-black mb-12" data-reveal="text">
            Technical Documentation
          </h2>

          <div className="grid md:grid-cols-2 gap-px bg-[#E5E5E5]">
            {[
              {
                title: 'Platform Architecture',
                desc: 'Comprehensive five-layer architecture reference documenting the ISE Command Platform.',
                href: '/platform',
                cta: 'View Architecture',
              },
              {
                title: 'Design System',
                desc: 'Bauhaus design principles and implementation guide for the platform.',
                href: '/platform',
                cta: 'View Design System',
              },
              {
                title: 'Deployment Playbook',
                desc: 'Sovereign deal strategy and rollout framework for national programmes.',
                href: '/contact',
                cta: 'Request Documentation',
              },
              {
                title: 'Security & Compliance',
                desc: 'Sovereign data protection and audit frameworks for government deployment.',
                href: '/contact',
                cta: 'Request Documentation',
              },
            ].map((doc) => (
              <Card key={doc.title} className="border-0 p-0">
                <CardHeader>
                  <CardTitle className="text-xl">{doc.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{doc.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="px-0 text-black hover:text-[#C9A84C] hover:bg-transparent" asChild>
                    <Link href={doc.href}>{doc.cta} →</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── STAY INFORMED ── */}
      <section className="py-20 border-t-2 border-black" style={{ background: '#C9A84C' }}>
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-black/50 mb-3">Newsletter</p>
              <h2 className="font-heading font-bold text-3xl text-black">
                Stay informed on digital governance and sovereign technology.
              </h2>
            </div>
            <form className="flex gap-0 flex-shrink-0 w-full md:w-auto">
              <Input
                type="email"
                placeholder="Your email address"
                className="border-black w-64 focus:border-black"
                required
              />
              <Button type="submit" variant="default" className="border-l-0">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
