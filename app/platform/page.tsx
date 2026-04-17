import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function PlatformPage() {
  return (
    <div className="min-h-screen pt-16">

      {/* ── HERO ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">ISE Command Platform</span>
          <h1 className="heading-xl text-black mb-6" data-reveal="text">
            Platform Architecture
          </h1>
          <p className="text-xl text-[#5A5A5A] max-w-3xl leading-relaxed">
            A sovereign-scale operating system for national digital transformation.
          </p>
        </div>
      </section>

      {/* ── ARCHITECTURAL PRINCIPLE ── */}
      <section className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">Core Principle</span>
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="heading-lg text-black mb-8" data-reveal="text">
                A sector is not a layer.
              </h2>
            </div>
            <div>
              <Card className="mb-8">
                <CardContent className="pt-6">
                  <p className="text-[#1A1A1A] text-lg leading-relaxed">
                    A sector is defined by its unique collection of native applications running on
                    shared platform infrastructure. Remove those applications and the sector
                    ceases to have meaning.
                  </p>
                </CardContent>
              </Card>

              <div className="space-y-0">
                {[
                  'Adding a new sector requires no architectural change — only new applications in the Module Layer.',
                  'All sectors share the same Core Layer services, the same Stakeholder entities, and the same administrative controls.',
                  'Presidential Command achieves cross-sector visibility by consuming the same Core Layer services every other sector uses — not through architectural privilege.',
                ].map((point, i) => (
                  <div key={i}>
                    <Separator />
                    <div className="flex gap-5 py-5">
                      <Badge variant="outline" className="shrink-0 font-heading">{`0${i + 1}`}</Badge>
                      <p className="text-[#5A5A5A] leading-relaxed">{point}</p>
                    </div>
                  </div>
                ))}
                <Separator />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE FIVE LAYERS ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">Architecture</span>
          <h2 className="heading-lg text-black mb-16" data-reveal="text">
            The Five Layers
          </h2>

          <Card data-reveal="section">
            {[
              {
                num: '05',
                title: 'Module Layer',
                subtitle: 'Application surface — twelve sectors defined by their unique native applications',
                yours: false,
                detail: 'This is where sectors come into existence. Each sector is a collection of domain-specific native applications that together define a complete operational domain. Creating a new sector requires no architectural change. Only the Module Layer grows.',
              },
              {
                num: '04',
                title: 'ISE Platform Admin',
                subtitle: 'Platform operator control plane — runtime, microservices, telemetry, infrastructure management',
                yours: false,
                detail: "ISE's control plane — invisible to government administrators and users. Ensures the platform runs reliably, scales appropriately, and maintains sovereign-grade security and performance standards.",
              },
              {
                num: '03',
                title: 'Client Admin',
                subtitle: 'Government administrator control plane — configuration, identity, compliance, device management',
                yours: true,
                detail: 'The administrative surface through which government system administrators configure, manage, and govern their deployment. Your IT team operates this layer — without ever needing to access the ISE platform layer beneath it. This separation is critical for sovereign trust.',
              },
              {
                num: '02',
                title: 'Stakeholders',
                subtitle: 'Entity model — all actors, locations, organizations, and operations within the sovereign domain',
                yours: true,
                detail: 'Citizens · Officers · Facilities · Organizations · Security Operations Centre (SOC). Defines the universe of entities that interact with or are governed by the platform.',
              },
              {
                num: '01',
                title: 'Core Services',
                subtitle: 'Foundation services — Data Lake · AI Engine · SOAR · Analytics & Visualization',
                yours: true,
                detail: "The irreducible foundation of ISE Command Platform. Every sector's applications consume services from these four components. This is what makes cross-sector intelligence possible.",
              },
            ].map((layer, i) => (
              <div key={layer.num} className={layer.yours ? 'bg-[#F7F7F7]' : 'bg-white'}>
                {i > 0 && <Separator />}
                <div className="grid grid-cols-[60px_1fr_auto] items-start gap-6 px-6 py-6">
                  <span className="text-[#5A5A5A] font-heading font-bold text-sm tracking-widest pt-1">{layer.num}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <p className="text-black font-heading font-semibold text-lg">{layer.title}</p>
                    </div>
                    <p className="text-[#5A5A5A] text-sm mb-4">{layer.subtitle}</p>
                    <p className="text-[#5A5A5A] text-sm leading-relaxed max-w-2xl">{layer.detail}</p>
                  </div>
                  {layer.yours && (
                    <Badge variant="gold" className="mt-1 whitespace-nowrap">Your Control</Badge>
                  )}
                </div>
              </div>
            ))}
          </Card>
        </div>
      </section>

      {/* ── CORE SERVICES DETAIL ── */}
      <section id="core-services" className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">Layer 01 — Core Services</span>
          <h2 className="heading-lg text-black mb-12" data-reveal="text">
            Foundation Services
          </h2>

          <div className="grid md:grid-cols-2 gap-px bg-[#E5E5E5]">
            {[
              {
                num: '01',
                title: 'Data Lake',
                desc: 'All sovereign data flows into one unified data lake. Whether from a police incident report, health facility alert, treasury disbursement, or customs declaration — the Core Layer stores it securely, routes it correctly, analyzes it intelligently.',
              },
              {
                num: '02',
                title: 'AI Engine',
                desc: 'Pattern recognition, predictive analytics, anomaly detection across all government operations. Every sector consumes the same AI engine — they simply present different views and enforce different access controls.',
              },
              {
                num: '03',
                title: 'Security Orchestration (SOAR)',
                desc: 'Automated threat response, access control enforcement, forensic audit trails. The Security Operations Centre sees everything the platform sees in real time across all twelve sectors.',
              },
              {
                num: '04',
                title: 'Analytics & Visualization',
                desc: 'Purpose-built dashboards for every level of government. From field officers to ministers to the presidency. Real-time KPIs, cross-sector intelligence fusion, operational visibility at national scale.',
              },
            ].map((service) => (
              <Card key={service.num} className="border-0">
                <CardHeader>
                  <Badge variant="outline" className="self-start font-heading">{service.num}</Badge>
                  <CardTitle className="text-xl mt-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{service.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── CROSS-SECTOR INTELLIGENCE ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">Presidential Command</span>
          <h2 className="heading-lg text-black mb-8" data-reveal="text">
            Cross-Sector Intelligence
          </h2>

          <Card className="mb-12 max-w-2xl">
            <CardContent className="pt-6">
              <p className="text-[#1A1A1A] text-lg leading-relaxed">
                Presidential Command achieves its integration capability not through architectural privilege
                but by consuming data and orchestration services from the same Core Layer that every other
                sector uses — it is the integration premium that justifies the entire platform investment.
              </p>
            </CardContent>
          </Card>

          <Card>
            {[
              { title: 'Cross-Sector Dashboard', desc: 'Aggregates real-time national KPIs from all operational sectors.' },
              { title: 'Intelligence Briefings', desc: 'Fuses multi-sector intelligence for presidential and cabinet consumption.' },
              { title: 'Crisis Coordination', desc: 'Enables national incident command with resource surge management across all sectors.' },
              { title: 'Strategic Allocation', desc: 'Budget priorities, personnel deployment, national development plan tracking.' },
            ].map((item, i) => (
              <div key={item.title}>
                {i > 0 && <Separator />}
                <div className="grid grid-cols-[1fr_2fr] gap-8 px-8 py-6">
                  <p className="font-heading font-bold text-black">{item.title}</p>
                  <p className="text-[#5A5A5A]">{item.desc}</p>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </section>

      {/* ── SOVEREIGN DEPLOYMENT MODEL ── */}
      <section className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">Deployment Model</span>
          <h2 className="heading-lg text-black mb-8" data-reveal="text">
            Sovereign Deployment
          </h2>
          <p className="text-[#5A5A5A] text-lg mb-12 max-w-2xl">
            When deployed to a new country, each layer adapts differently.
          </p>

          <Card>
            {[
              { layer: 'Layer 01 — Core Services', approach: 'Consistent across all countries' },
              { layer: 'Layer 02 — Stakeholders', approach: 'Deeply localized per country' },
              { layer: 'Layer 03 — Client Admin', approach: 'Configured per government' },
              { layer: 'Layer 04 — ISE Platform Admin', approach: 'Consistent platform operations' },
              { layer: 'Layer 05 — Module Layer', approach: 'Selectively deployed per priorities' },
            ].map((row, i) => (
              <div key={row.layer}>
                {i > 0 && <Separator />}
                <div className="grid grid-cols-2 gap-8 px-8 py-5">
                  <p className="font-heading font-semibold text-black text-sm">{row.layer}</p>
                  <p className="text-[#5A5A5A] text-sm">{row.approach}</p>
                </div>
              </div>
            ))}
          </Card>

          <div className="mt-12 border-t border-[#E5E5E5] pt-12">
            <p className="text-[#1A1A1A] font-bold text-xl max-w-3xl">
              Expanding across Sub-Saharan Africa is fundamentally a configuration and localization
              exercise, not a software development project.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 border-t-2 border-black" style={{ background: '#C9A84C' }}>
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-black/50 mb-3">Ready to Deploy</p>
              <h2 className="font-heading font-bold text-3xl text-black">
                Request technical documentation and deployment briefing.
              </h2>
            </div>
            <Button variant="default" size="lg" className="flex-shrink-0" asChild>
              <Link href="/contact">Request Platform Briefing</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
