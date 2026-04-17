import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const sectors = {
    security: [
      { href: '/pillars/police', title: 'Police Command', description: 'Incident Management, Criminal Intelligence, Investigations, Custody Management, Community Policing', color: '#0D3B6E' },
      { href: '/pillars/military', title: 'Military Command', description: 'Armoury, Troop Management, Military Logistics, Intelligence Fusion, Joint Operations', color: '#1A3C2A' },
      { href: '/pillars/interior', title: 'Interior & Civil Authority', description: 'Immigration, Border Management, Civil Registry, National ID, Disaster Management', color: '#2C3E50' },
    ],
    governance: [
      { href: '/pillars/regulatory', title: 'Regulatory & Compliance', description: 'Licensing, Inspections, Legislative Tracking, Parliamentary Affairs', color: '#6B2D3E' },
      { href: '/pillars/parliament', title: 'Parliament Command', description: 'Session Management, Committee Coordination, Voting Records, Legislative Workflow', color: '#6E1D3A' },
      { href: '/pillars/judicial', title: 'Judicial Command', description: 'Case Management, Court Scheduling, Judgment Tracking, Legal Registry', color: '#5B1A1A' },
      { href: '/pillars/presidential', title: 'Presidential Command', description: 'Cross-Sector Dashboard, Intelligence Briefings, Crisis Coordination, Strategic Allocation', color: '#111111' },
    ],
    citizen: [
      { href: '/pillars/citizen-services', title: 'Citizen Services', description: 'Citizen Portal, Permits, Complaints, Social Welfare', color: '#2B6CB0' },
      { href: '/pillars/health', title: 'Health Command', description: 'Facility Management, Disease Surveillance, Pharmaceutical Supply Chain, Patient Registries', color: '#1B7A6E' },
      { href: '/pillars/trade', title: 'Trade & Commerce', description: 'Customs, Import/Export, Trade Licensing, Market Regulation', color: '#2D6A4F' },
      { href: '/pillars/education', title: 'Education Command', description: 'School Management, Teacher Registry, Examinations, Scholarships', color: '#34396B' },
      { href: '/pillars/financial', title: 'Financial Management', description: 'Treasury, Revenue, Budget Management, Procurement, Pensions', color: '#1A5C5C' },
    ],
  };

  return (
    <div className="min-h-screen">

      {/* ── HERO ── */}
      <section className="pt-24 pb-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container text-center">
          <div className="mb-12 flex justify-center" data-reveal="image">
            <img
              src="/images/ISE_Sovereign_logo.jpg"
              alt="ISE — Intelligent Sovereign Ecosystem"
              className="max-w-3xl w-full h-auto object-contain"
            />
          </div>
          <span className="section-overline">Intelligent Security Ecosystem</span>
          <h1
            className="font-heading font-bold text-6xl md:text-7xl lg:text-8xl text-black leading-none tracking-tight mb-8"
            data-reveal="text"
          >
            ISE Command Platform
          </h1>
          <p
            className="text-3xl md:text-4xl text-[#5A5A5A] leading-snug mb-10 max-w-4xl mx-auto"
            data-reveal="text"
          >
            The sovereign operating system for national security,
            governance, and growth across Africa.
          </p>
          <div className="flex justify-center" data-reveal="text">
            <Button
              variant="gold"
              asChild
              className="px-14 py-7 h-auto text-2xl"
            >
              <Link href="/contact">Request Platform Briefing</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">The Problem</span>
          <div className="grid md:grid-cols-2 gap-16 items-start mt-8">
            <div>
              <p className="text-[#1A1A1A] font-bold text-2xl border-t-2 border-black pt-6">
                This is a national capability problem. With a technology solution.
              </p>
            </div>
            <div data-reveal="text">
              {[
                "Police command can't see what their officers know.",
                'Military operates disconnected from civilian oversight.',
                "Health facilities don't report to decision-makers.",
                'Revenue data never reaches budget planners.',
              ].map((item) => (
                <div key={item} className="border-t border-[#E5E5E5] py-5">
                  <p className="text-[#5A5A5A] text-2xl leading-relaxed">{item}</p>
                </div>
              ))}
              <div className="border-t border-[#E5E5E5] py-5">
                <p className="text-[#1A1A1A] text-sm font-bold uppercase tracking-widest">
                  Intelligence is fragmented. Response is delayed. Coordination breaks under pressure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS — POLICE OPERATIONS ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">How It Works</span>
          <h2 className="font-heading font-bold text-5xl md:text-6xl text-black mb-4" data-reveal="text">
            Police Operations
          </h2>
          <p className="text-[#5A5A5A] text-2xl mb-12 max-w-2xl">
            Here's what changes when governments deploy ISE Command Platform.
          </p>

          {/* Before / After */}
          <div className="grid md:grid-cols-2 mb-12">
            <Card className="border-[#E5E5E5] p-0">
              <CardContent className="p-10">
                <Badge variant="secondary" className="mb-6">Before</Badge>
                <p className="text-[#1A1A1A] text-xl leading-relaxed">
                  A citizen takes time out of their day to report a crime. Police write it in
                  a ledger. Hours pass before the citizen hears any response. Little coordination
                  between stations. Difficult to track criminals.
                </p>
              </CardContent>
            </Card>
            <Card className="border-[#E5E5E5] p-0 bg-[#F7F7F7]">
              <CardContent className="p-10">
                <Badge variant="gold" className="mb-6">After</Badge>
                <p className="text-[#1A1A1A] text-xl leading-relaxed">
                  Instant digital reporting. Real-time dispatch. Immediate coordination. Criminal
                  intelligence shared across all stations. Every case tracked from report to resolution.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Video */}
          <p className="text-sm font-bold uppercase tracking-widest text-[#5A5A5A] mb-6">
            Watch how ISE Police Command transforms law enforcement
          </p>
          <div className="aspect-video border border-[#E5E5E5] overflow-hidden bg-[#F7F7F7]">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/2Zt12eT3VkI"
              title="ISE Police Command"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {/* Transformation statement */}
          <div className="mt-12 border-t border-[#E5E5E5] pt-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <p className="font-heading font-bold text-3xl text-black max-w-xl">
                This same transformation happens across all twelve government sectors.
              </p>
              <Button variant="outline" asChild>
                <Link href="/#sectors">Explore All Sectors</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── BUILT FOR AFRICAN GOVERNMENTS ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">Deployment Context</span>
          <h2 className="font-heading font-bold text-5xl md:text-6xl text-black mb-12" data-reveal="text">
            Built for African Governments
          </h2>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A] mb-6">Deployment Environments</p>
            {[
              'Mobile-first (works on phones, not just computers)',
              'Offline-capable (syncs when connection returns)',
              'Field-proven (dust, heat, intermittent power)',
              'Single-hand operation (designed for officers on patrol)',
              'Universal interface design (accessible to every user)',
            ].map((item) => (
              <div key={item} className="flex items-start gap-4 border-t border-[#E5E5E5] py-5">
                <span className="font-bold text-xl mt-0.5 shrink-0" style={{ color: '#C9A84C' }}>✓</span>
                <p className="text-[#1A1A1A] text-xl">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOVEREIGN ARCHITECTURE ── */}
      <section className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">Architecture</span>
          <div className="grid md:grid-cols-2 gap-16 mb-16">
            <div>
              <h2 className="font-heading font-bold text-5xl md:text-6xl text-black mb-4" data-reveal="text">
                Sovereign Architecture
              </h2>
              <p className="text-[#5A5A5A] text-2xl">
                Five layers. Complete control. Zero vendor lock-in.
              </p>
            </div>
            <Card>
              <CardContent className="p-6">
                <p className="text-[#1A1A1A] leading-relaxed text-xl">
                  Your government controls Layers 1–3. Your data never leaves your infrastructure.
                  Your team grants all access permissions. ISE maintains Layer 4 platform operations.
                  You maintain complete sovereignty.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card data-reveal="section">
            {[
              { num: '05', label: 'Module Layer', desc: 'Twelve sector-specific application portfolios', yours: false },
              { num: '04', label: 'ISE Platform Admin', desc: 'Platform infrastructure management (ISE team)', yours: false },
              { num: '03', label: 'Client Admin', desc: 'Access control and configuration (Your IT team)', yours: true },
              { num: '02', label: 'Stakeholders', desc: 'Citizens, officers, facilities, organizations, SOC', yours: true },
              { num: '01', label: 'Core Services', desc: 'Data Lake · AI Engine · SOAR · Analytics', yours: true },
            ].map((layer, i) => (
              <div key={layer.num}>
                <div className={`grid grid-cols-[60px_1fr_auto] items-center gap-6 px-6 py-5 ${layer.yours ? 'bg-[#F7F7F7]' : 'bg-white'}`}>
                  <span className="text-[#5A5A5A] font-heading font-bold text-sm tracking-widest">{layer.num}</span>
                  <div>
                    <p className="text-black font-heading font-semibold">{layer.label}</p>
                    <p className="text-[#5A5A5A] text-sm mt-0.5">{layer.desc}</p>
                  </div>
                  {layer.yours && (
                    <Badge variant="gold">Your Control</Badge>
                  )}
                </div>
                {i < 4 && <Separator />}
              </div>
            ))}
          </Card>
        </div>
      </section>

      {/* ── FOUNDATION SERVICES ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">Layer 1 — Foundation</span>
          <h2 className="font-heading font-bold text-5xl md:text-6xl text-black mb-4" data-reveal="text">Foundation Services</h2>
          <p className="text-[#5A5A5A] text-2xl mb-12 max-w-2xl">
            The Core Layer powers every government sector with four unified services.
          </p>

          <div className="grid md:grid-cols-2 gap-px bg-[#E5E5E5]">
            {[
              { title: 'Data Lake', desc: 'All government data — from police reports to health records to treasury transactions — flows into one secure, unified data lake. Every sector accesses the same source of truth.' },
              { title: 'AI Engine', desc: 'Pattern recognition, predictive analytics, and anomaly detection across all sectors. Intelligence that learns from every transaction and improves with scale.' },
              { title: 'Security Orchestration (SOAR)', desc: 'Automated threat response, access control enforcement, and complete audit trails. Real-time security monitoring across all twelve sectors simultaneously.' },
              { title: 'Analytics & Visualization', desc: 'Purpose-built dashboards for every decision-maker — from field officers to ministers to the presidency. Real-time visibility at every level of government.' },
            ].map((service, i) => (
              <Card key={service.title} className="border-0" data-reveal="card" data-stagger={String(i)}>
                <CardHeader>
                  <Badge variant="outline" className="w-fit mb-2">{`0${i + 1}`}</Badge>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 pt-12 border-t border-[#E5E5E5] text-center">
            <p className="text-[#1A1A1A] font-bold text-xl">Every sector's applications consume these same four services.</p>
            <p className="text-[#5A5A5A] mt-2 text-lg">This is what makes cross-sector intelligence possible.</p>
          </div>
        </div>
      </section>

      {/* ── TWELVE SECTORS ── */}
      <section id="sectors" className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">Sectors</span>
          <h2 className="font-heading font-bold text-5xl md:text-6xl text-black mb-4" data-reveal="text">The Twelve Sectors</h2>
          <p className="text-[#5A5A5A] text-2xl mb-4 max-w-3xl">
            Each sector runs its own specialized applications with appropriate access controls,
            data sharing rules, and transfer protocols. All sectors share the same Core Layer services.
          </p>
          <p className="text-[#1A1A1A] font-semibold text-xl mb-16 max-w-3xl">
            A sector is defined by its unique collection of native applications running on the shared platform infrastructure.
          </p>

          {/* Security */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <Badge variant="default">Security Operations</Badge>
              <Separator className="flex-1" />
            </div>
            <div className="grid md:grid-cols-3 gap-px bg-[#E5E5E5]">
              {sectors.security.map((sector) => (
                <Card key={sector.href} className="border-0 border-t-2 card-hover p-0" style={{ borderTopColor: sector.color }}>
                  <Link href={sector.href} className="block hover:bg-[#F7F7F7] transition-colors">
                    <CardHeader>
                      <CardTitle>{sector.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{sector.description}</CardDescription>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </div>

          {/* Governance */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <Badge variant="default">Governance & Oversight</Badge>
              <Separator className="flex-1" />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E5E5]">
              {sectors.governance.map((sector) => (
                <Card key={sector.href} className="border-0 border-t-2 card-hover p-0" style={{ borderTopColor: sector.color }}>
                  <Link href={sector.href} className="block hover:bg-[#F7F7F7] transition-colors">
                    <CardHeader>
                      <CardTitle>{sector.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{sector.description}</CardDescription>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </div>

          {/* Citizen */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <Badge variant="default">Citizen Services</Badge>
              <Separator className="flex-1" />
            </div>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-px bg-[#E5E5E5]">
              {sectors.citizen.map((sector) => (
                <Card key={sector.href} className="border-0 border-t-2 card-hover p-0" style={{ borderTopColor: sector.color }}>
                  <Link href={sector.href} className="block hover:bg-[#F7F7F7] transition-colors">
                    <CardHeader>
                      <CardTitle>{sector.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{sector.description}</CardDescription>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 border-t-2 border-black" style={{ background: '#C9A84C' }}>
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-black/50 mb-3">Deploy National Digital Capability</p>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-black leading-tight">
                ISE Command Platform is ready<br className="hidden md:block" /> for sovereign deployment.
              </h2>
            </div>
            <Button variant="default" size="lg" asChild className="flex-shrink-0">
              <Link href="/contact">Request Platform Briefing</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
