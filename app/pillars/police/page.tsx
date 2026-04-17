import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const SECTOR_COLOR = '#0D3B6E';

export default function PoliceCommandPage() {
  const applications = [
    {
      num: '01',
      name: 'Incident Management',
      description: 'Case filing, dispatch, response coordination',
      details: 'Citizens report incidents through digital channels. Dispatch routes cases to nearest available units. Every incident tracked from report to resolution. Real-time visibility across all stations. Coordinated response replaces isolated action.',
    },
    {
      num: '02',
      name: 'Criminal Intelligence',
      description: 'Pattern analysis, watch lists, informant management',
      details: 'AI-powered pattern recognition across all incidents. Automatic flagging of repeat offenders and trends. Intelligence shared instantly across all stations. Predictive policing replaces reactive response.',
    },
    {
      num: '03',
      name: 'Investigations',
      description: 'Case tracking, evidence chain-of-custody, witness management',
      details: 'Digital case files with complete investigation history. Evidence tracking with blockchain-verified custody chain. Witness protection and interview scheduling. Every investigation documented, nothing lost.',
    },
    {
      num: '04',
      name: 'Custody Management',
      description: 'Detainee records, transfers, cell allocation',
      details: 'Biometric registration at intake. Automated tracking of detention periods and court dates. Transfer coordination between facilities. Complete accountability, zero lost detainees.',
    },
    {
      num: '05',
      name: 'Community Policing',
      description: 'Patrol scheduling, community tips, engagement tracking',
      details: 'Optimized patrol routes based on incident patterns. Community tip submission through mobile app. Trust-building initiatives tracked and measured. Proactive engagement replaces reactive enforcement.',
    },
  ];

  return (
    <div className="min-h-screen pt-16">

      {/* ── HERO — keep sector color ── */}
      <section className="py-24 text-white border-b border-white/10" style={{ background: SECTOR_COLOR }}>
        <div className="section-container">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="outline" className="border-white/30 text-white/70 bg-transparent">Security Operations</Badge>
            <span className="text-white/30">—</span>
            <Badge variant="outline" className="border-white/30 text-white/70 bg-transparent">Pillar 01</Badge>
          </div>
          <h1 className="heading-xl text-white mb-6" data-reveal="text">
            Police Command
          </h1>
          <p className="text-xl text-white/70 max-w-2xl leading-relaxed">
            Real-time intelligence, from grassroots insights to strategic national action.
          </p>
        </div>
      </section>

      {/* ── THE CHALLENGE ── */}
      <section className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">01 — The Challenge</span>
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="heading-lg text-black mb-8" data-reveal="text">
                Response is reactive. Coordination is manual. Intelligence is siloed.
              </h2>
            </div>
            <div className="space-y-0">
              {[
                'Police operations today run on ledgers, disconnected radio systems, and fragmented databases.',
                "Officers in the field don't know what their colleagues across town are handling. Incident reports sit in station logbooks for hours before action.",
                'Criminal intelligence never reaches the officers who need it.',
              ].map((para, i) => (
                <p key={i} className="text-[#5A5A5A] text-lg leading-relaxed border-t border-[#E5E5E5] py-5">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FIVE NATIVE APPLICATIONS ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">02 — Applications</span>
          <h2 className="heading-lg text-black mb-4" data-reveal="text">
            Five Native Applications
          </h2>
          <p className="text-[#5A5A5A] text-lg mb-12 max-w-2xl">
            ISE Police Command replaces fragmentation with unified, real-time law enforcement capability.
          </p>

          <Card>
            {applications.map((app, index) => (
              <div
                key={index}
                data-reveal="card"
                data-stagger={String(index)}
              >
                {index > 0 && <Separator />}
                <div
                  className="grid grid-cols-[60px_1fr] gap-6 p-8"
                  style={{ borderLeftWidth: '3px', borderLeftStyle: 'solid', borderLeftColor: SECTOR_COLOR }}
                >
                  <span className="text-[#5A5A5A] font-heading font-bold text-sm tracking-widest pt-1">{app.num}</span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-3 mb-2">
                      <h3 className="font-heading font-bold text-black text-xl">{app.name}</h3>
                      <Badge variant="secondary">{app.description}</Badge>
                    </div>
                    <p className="text-[#5A5A5A] leading-relaxed">{app.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </section>

      {/* ── PLATFORM FOUNDATION ── */}
      <section className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">03 — Platform Foundation</span>
          <h2 className="heading-lg text-black mb-4" data-reveal="text">
            Powered by ISE Command Platform
          </h2>
          <p className="text-[#5A5A5A] text-lg mb-12 max-w-2xl">
            Police Command runs on the same Core Layer services that power all twelve government sectors.
          </p>

          <Card>
            {[
              { service: 'Data Lake', desc: 'All incidents, intelligence, cases in one unified database' },
              { service: 'AI Engine', desc: 'Pattern recognition, predictive analytics, anomaly detection' },
              { service: 'SOAR', desc: 'Access control, audit trails, threat monitoring' },
              { service: 'Analytics', desc: 'Real-time dashboards from station level to national command' },
            ].map((row, i) => (
              <div key={row.service}>
                {i > 0 && <Separator />}
                <div className="grid grid-cols-[180px_1fr] gap-8 px-8 py-5">
                  <p className="font-heading font-bold text-black text-sm">{row.service}</p>
                  <p className="text-[#5A5A5A] text-sm">{row.desc}</p>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </section>

      {/* ── CROSS-SECTOR INTEGRATION ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">04 — Integration</span>
          <h2 className="heading-lg text-black mb-4" data-reveal="text">
            Cross-Sector Integration
          </h2>
          <p className="text-[#5A5A5A] text-lg mb-12 max-w-2xl">
            Police Command doesn't operate in isolation.
          </p>

          <Card className="mb-6">
            <CardHeader>
              <Badge variant="gold" className="self-start">Primary Integration Chain</Badge>
              <CardTitle className="text-xl mt-2">Police + Interior + Judicial</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {[
                  'Criminal arrested by Police',
                  "Biometric check against Interior's National ID",
                  'Case file automatically created in Judicial system',
                  'Court date scheduled',
                  'All parties notified automatically',
                ].map((step, i) => (
                  <div key={i}>
                    {i > 0 && <Separator />}
                    <div className="flex items-start gap-4 py-4">
                      <Badge variant="gold" className="shrink-0">{`0${i + 1}`}</Badge>
                      <p className="text-[#5A5A5A] text-sm">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="my-6" />
              <p className="font-heading font-bold text-black text-lg">
                Complete justice cycle. Zero manual handoffs.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-px bg-[#E5E5E5]">
            {[
              { label: 'Police + Health', desc: 'Emergency medical response coordinated between police dispatch and ambulance services.' },
              { label: 'Police + Presidential', desc: 'National security incidents flagged to Presidential Command in real time.' },
              { label: 'Police + Military', desc: 'Joint operations coordination and intelligence sharing across security forces.' },
            ].map((item) => (
              <Card key={item.label} className="border-0">
                <CardHeader>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A]">{item.label}</p>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">{item.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── AFTER DEPLOYMENT ── */}
      <section className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">05 — Impact</span>
          <h2 className="heading-lg text-black mb-4" data-reveal="text">
            After Deployment
          </h2>
          <p className="text-[#5A5A5A] text-lg mb-12">
            What changes when Police Command goes live:
          </p>

          <div className="grid md:grid-cols-3 gap-px bg-[#E5E5E5]">
            {[
              {
                category: 'Operational',
                items: [
                  'Incident response time reduced from hours to minutes',
                  'National visibility across all police stations',
                  'Real-time coordination between units',
                  "Criminal intelligence at every officer's fingertips",
                  'Evidence chain-of-custody digitally verified',
                ],
              },
              {
                category: 'Institutional',
                items: [
                  'Police leadership has real-time operational visibility',
                  'Data-driven resource allocation replaces guesswork',
                  'Performance measurement becomes accurate and fair',
                  'Corruption reduced through complete audit trails',
                  'Capacity building through standardized training',
                ],
              },
              {
                category: 'National',
                items: [
                  'Crime rates measurably reduced',
                  'Public confidence in law enforcement restored',
                  'Cross-border criminal tracking enabled',
                  'Presidential oversight of national security improved',
                ],
              },
            ].map((col) => (
              <Card key={col.category} className="border-0">
                <CardHeader>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A]">{col.category} Impact</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-0">
                    {col.items.map((item, i) => (
                      <div key={item}>
                        <Separator />
                        <div className="flex items-start gap-3 py-4">
                          <span className="text-black font-bold text-sm mt-0.5 shrink-0">—</span>
                          <p className="text-[#1A1A1A] text-sm leading-relaxed">{item}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEPLOYMENT APPROACH ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">06 — Deployment</span>
          <h2 className="heading-lg text-black mb-4" data-reveal="text">
            Deployment Approach
          </h2>
          <p className="text-[#5A5A5A] text-lg mb-12">90-day first win, then phased expansion.</p>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A] mb-6">90-Day First Win</p>
              <Card>
                {[
                  { period: 'Week 1–2', title: 'Mobilize', desc: 'Deploy advance team, onboard government counterparts, confirm infrastructure readiness.' },
                  { period: 'Week 3–6', title: 'Deploy', desc: 'Deploy Incident Management module at pilot stations, train officers, go live with digital incident reporting.' },
                  { period: 'Week 7–12', title: 'Expand', desc: 'Expand to all stations, activate Criminal Intelligence and Investigations modules, deliver first intelligence briefing to command.' },
                ].map((step, i) => (
                  <div key={step.period}>
                    {i > 0 && <Separator />}
                    <div className="px-8 py-6">
                      <div className="flex items-baseline gap-3 mb-2">
                        <Badge variant="secondary">{step.period}</Badge>
                        <span className="font-heading font-bold text-black">{step.title}</span>
                      </div>
                      <p className="text-[#5A5A5A] text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
                <div className="px-8 py-6" style={{ background: SECTOR_COLOR }}>
                  <p className="text-white text-sm font-medium">
                    Within 90 days: Visible operational improvement, political cover for expansion.
                  </p>
                </div>
              </Card>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A] mb-6">Phased Expansion</p>
              <Card className="mb-8">
                {[
                  { period: 'Months 4–6', desc: 'Full rollout across all police facilities' },
                  { period: 'Months 7–12', desc: 'Integration with Interior and Judicial' },
                  { period: 'Months 13–18', desc: 'Presidential Command oversight activated' },
                  { period: 'Months 19–24', desc: 'Advanced analytics and predictive policing' },
                ].map((row, i) => (
                  <div key={row.period}>
                    {i > 0 && <Separator />}
                    <div className="grid grid-cols-[140px_1fr] gap-4 px-8 py-5">
                      <Badge variant="secondary" className="self-start">{row.period}</Badge>
                      <p className="text-[#1A1A1A] text-sm">{row.desc}</p>
                    </div>
                  </div>
                ))}
              </Card>

              <p className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A] mb-4">Field Conditions</p>
              <div className="grid grid-cols-2 gap-px bg-[#E5E5E5]">
                {[
                  { title: 'Mobile-first', desc: 'Designed for officers on patrol' },
                  { title: 'Offline operation', desc: 'Automatic sync when connection returns' },
                  { title: 'Rugged device support', desc: 'Demanding field environments' },
                  { title: 'Single-hand operation', desc: 'Optimized for field use' },
                ].map((item) => (
                  <Card key={item.title} className="border-0">
                    <CardHeader className="pb-1">
                      <CardTitle className="text-sm">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{item.desc}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 border-t-2 border-black" style={{ background: '#C9A84C' }}>
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-black/50 mb-3">Deploy Police Command</p>
              <h2 className="font-heading font-bold text-3xl text-black">
                Transform law enforcement operations with ISE Police Command.
              </h2>
            </div>
            <Button variant="default" size="lg" className="flex-shrink-0" asChild>
              <Link href="/contact">Request Police Command Briefing</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
