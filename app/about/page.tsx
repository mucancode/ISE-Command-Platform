import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function AboutPage() {
  const leadership = [
    { role: 'CEO', name: 'Chief Executive Officer', description: 'Strategic vision and executive leadership' },
    { role: 'CTO', name: 'Chief Technology Officer', description: 'Platform architecture and technical direction' },
    { role: 'CPO', name: 'Chief Product Officer', description: 'Product strategy and sector development' },
    { role: 'Lead Engineer', name: 'Engineering Lead', description: 'Platform engineering and delivery' },
  ];

  return (
    <div className="min-h-screen pt-16">

      {/* ── HERO ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <div className="mb-12" data-reveal="image">
            <img
              src="/images/ISE_Sovereign_logo.jpg"
              alt="ISE — Intelligent Sovereign Ecosystem"
              className="h-20 w-auto object-contain"
            />
          </div>
          <span className="section-overline">Intelligent Enterprise Solutions</span>
          <h1 className="heading-xl text-black mb-6" data-reveal="text">
            Architects of the Modern African State
          </h1>
          <p className="text-xl text-[#5A5A5A] max-w-2xl leading-relaxed mb-4">
            We build sovereign operating systems for African governments.
          </p>
          <p className="text-sm font-bold uppercase tracking-widest" style={{ color: '#C9A84C' }}>
            Securing. Governing. Growing.
          </p>
        </div>
      </section>

      {/* ── MISSION + APPROACH ── */}
      <section className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <span className="section-overline">Mission</span>
              <h2 className="heading-lg text-black mb-8" data-reveal="text">
                We deploy national capability.
              </h2>
              <div className="space-y-6 text-[#5A5A5A] text-lg leading-relaxed">
                <p>
                  Operating at the intersection of security, governance, and innovation, we design and deploy
                  systems that are futuristic — yet grounded in Africa's realities.
                </p>
                <p>
                  From security and defence to agriculture, law, and justice, we don't just build software.
                </p>
                <p className="text-black font-bold text-xl">
                  We deploy national capability.
                </p>
              </div>
            </div>

            <div>
              <span className="section-overline">Approach</span>
              <div className="space-y-0 mb-10">
                <p className="text-[#1A1A1A] text-lg leading-relaxed border-t border-[#E5E5E5] py-5">
                  We are architects of the Modern African State. Blending first-principle thinking
                  with tactical execution, we reimagine how governments function at scale.
                </p>
                <p className="text-[#5A5A5A] text-lg leading-relaxed border-t border-[#E5E5E5] py-5">
                  From digital law enforcement and courtrooms to parliaments, food security, and military command,
                  our platforms transform core government functions into smart, sovereign digital infrastructure.
                </p>
                <p className="text-[#5A5A5A] text-lg leading-relaxed border-t border-[#E5E5E5] py-5">
                  We provide governments with the tools to act decisively, govern effectively, and build
                  lasting institutional strength.
                </p>
              </div>

              <div className="space-y-0">
                {[
                  { title: 'Built for national scale', desc: 'Millions of users, thousands of facilities' },
                  { title: 'Designed for real-world constraints', desc: 'Offline-capable, mobile-first, field-proven' },
                  { title: 'Trusted across Sub-Saharan Africa', desc: 'Sovereign deployment, local control' },
                ].map((item, i) => (
                  <div key={item.title}>
                    {i === 0 && <Separator />}
                    <div className="flex items-start gap-5 py-5">
                      <span className="text-black font-bold text-sm mt-0.5">—</span>
                      <div>
                        <p className="font-heading font-bold text-black text-sm">{item.title}</p>
                        <p className="text-[#5A5A5A] text-sm mt-1">{item.desc}</p>
                      </div>
                    </div>
                    <Separator />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ISE COMMAND PLATFORM ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-overline">Flagship Product</span>
              <h2 className="heading-lg text-black mb-6" data-reveal="text">
                ISE Command Platform
              </h2>
              <p className="text-[#5A5A5A] text-lg leading-relaxed mb-6">
                Our flagship product is ISE Command Platform — a sovereign-scale operating system serving
                twelve government sectors through unified architecture.
              </p>
              <p className="text-black font-bold text-2xl mb-8">
                One platform. Twelve pillars.<br />
                Complete national capability.
              </p>
              <Button variant="gold" asChild>
                <Link href="/platform">Explore Platform Architecture</Link>
              </Button>
            </div>
            <Card>
              <CardHeader>
                <p className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A]">Platform Coverage</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-0">
                  {[
                    'Security Operations',
                    'Governance & Oversight',
                    'Citizen Services',
                    'Presidential Command',
                    'Judicial Command',
                    'Financial Management',
                  ].map((item, i) => (
                    <div key={item}>
                      <Separator />
                      <div className="flex items-center gap-4 py-4">
                        <span className="w-2 h-2 bg-black shrink-0" />
                        <span className="text-[#1A1A1A] font-medium text-sm">{item}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section className="py-24" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">Leadership</span>
          <h2 className="heading-lg text-black mb-12" data-reveal="text">
            The Team
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E5E5]">
            {leadership.map((leader, index) => (
              <Card key={index} className="border-0">
                <CardHeader>
                  <div className="w-16 h-16 bg-[#1A1A1A] flex items-center justify-center mb-4">
                    <span className="text-white font-heading font-bold text-xs tracking-widest">{leader.role}</span>
                  </div>
                  <CardTitle className="text-base">{leader.name}</CardTitle>
                  <CardDescription>{leader.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPANY INFO ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <span className="section-overline">Headquarters</span>
              <h2 className="heading-lg text-black mb-6" data-reveal="text">
                Intelligent Enterprise Solutions
              </h2>
              <p className="text-[#5A5A5A] text-lg mb-8">
                Headquartered in Nairobi, Kenya with operations across Sub-Saharan Africa.
              </p>
              <p className="text-black font-bold text-xl">
                Built by Africans, for African governments.
              </p>
            </div>
            <Card>
              <CardHeader>
                <p className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A]">Contact</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-[#1A1A1A]">47 Shanzu Road</p>
                <p className="text-[#1A1A1A]">Nairobi, Kenya</p>
                <Separator className="my-3" />
                <p className="text-[#5A5A5A]">info@intelligentso.com</p>
                <div className="pt-4">
                  <Button variant="gold" asChild>
                    <Link href="/contact">Get In Touch</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 border-t-2 border-black" style={{ background: '#C9A84C' }}>
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <h2 className="font-heading font-bold text-3xl text-black">
              Ready to deploy sovereign digital capability?
            </h2>
            <Button variant="default" size="lg" className="flex-shrink-0" asChild>
              <Link href="/contact">Request Briefing</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
