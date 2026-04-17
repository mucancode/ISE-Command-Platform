'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    organization: '',
    country: '',
    ministry: '',
    programme: '',
    sectors: [] as string[],
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleSectorChange = (sector: string) => {
    setFormData(prev => ({
      ...prev,
      sectors: prev.sectors.includes(sector)
        ? prev.sectors.filter(s => s !== sector)
        : [...prev.sectors, sector]
    }));
  };

  return (
    <div className="min-h-screen pt-16">

      {/* ── HERO ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <span className="section-overline">Request a Briefing</span>
          <h1 className="heading-xl text-black mb-6" data-reveal="text">
            Deploy National Digital Capability
          </h1>
          <p className="text-xl text-[#5A5A5A] max-w-2xl leading-relaxed">
            ISE Command Platform serves national governments deploying digital transformation programmes.
          </p>
        </div>
      </section>

      {/* ── DESIGNED FOR ── */}
      <section className="py-20" style={{ background: '#F7F7F7' }}>
        <div className="section-container">
          <span className="section-overline">Designed For</span>
          <div className="grid md:grid-cols-2 gap-px bg-[#E5E5E5] max-w-3xl mt-8">
            {[
              'National governments and ministries',
              'Defence and security agencies',
              'Presidential offices and oversight bodies',
              'Large-scale public infrastructure programmes',
            ].map((item) => (
              <div key={item} className="flex items-start gap-4 px-6 py-5 bg-white">
                <Badge variant="default" className="shrink-0 mt-0.5">—</Badge>
                <p className="text-[#1A1A1A] text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
          <p className="text-[#5A5A5A] text-lg mt-8 max-w-2xl leading-relaxed">
            If your government has an active Vision 2030, ENDE, or National Digital Transformation Programme,
            we should talk.
          </p>
        </div>
      </section>

      {/* ── CONTACT FORM ── */}
      <section className="py-24 bg-white border-b border-[#E5E5E5]">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-20 items-start">
            <div>
              <span className="section-overline">Request Platform Briefing</span>
              <h2 className="heading-lg text-black mb-4 mt-6" data-reveal="text">
                Get In Touch
              </h2>
              <p className="text-[#5A5A5A] text-lg mb-8">
                Complete the form and our team will respond within 24 hours.
              </p>

              <div className="border border-[#E5E5E5] p-8 mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#5A5A5A] mb-6">Headquarters</p>
                <div className="text-[#1A1A1A] space-y-2">
                  <p className="font-bold text-sm">Intelligent Enterprise Solutions</p>
                  <p className="text-[#5A5A5A] text-sm">47 Shanzu Road</p>
                  <p className="text-[#5A5A5A] text-sm">Nairobi, Kenya</p>
                  <p className="text-[#5A5A5A] text-sm pt-3 mt-3 border-t border-[#E5E5E5]">
                    info@intelligentso.com
                  </p>
                </div>
              </div>

              <div className="border border-[#E5E5E5] p-8">
                <img
                  src="/images/ISE_Sovereign_logo.jpg"
                  alt="ISE"
                  className="h-16 w-auto object-contain"
                />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="border border-[#E5E5E5] p-8 space-y-6">

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    type="text"
                    required
                    placeholder="e.g., Principal Secretary"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="organization">Organization *</Label>
                <Input
                  id="organization"
                  type="text"
                  required
                  value={formData.organization}
                  onChange={(e) => setFormData({...formData, organization: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="country">Country *</Label>
                  <Input
                    id="country"
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({...formData, country: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ministry">Ministry / Department *</Label>
                  <Input
                    id="ministry"
                    type="text"
                    required
                    value={formData.ministry}
                    onChange={(e) => setFormData({...formData, ministry: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="programme">National Programme Reference *</Label>
                <Input
                  id="programme"
                  type="text"
                  required
                  placeholder="e.g., Kenya Vision 2030, Uganda ENDE 2025-2044"
                  value={formData.programme}
                  onChange={(e) => setFormData({...formData, programme: e.target.value})}
                />
              </div>

              <div className="space-y-3">
                <Label>Which sectors are you considering?</Label>
                {[
                  { value: 'security', label: 'Security Operations (Police, Military, Interior)' },
                  { value: 'governance', label: 'Governance & Oversight (Regulatory, Parliament, Judicial, Presidential)' },
                  { value: 'services', label: 'Citizen Services (Health, Trade, Education, Financial)' },
                ].map((sector) => (
                  <label key={sector.value} className="flex items-start gap-3 cursor-pointer">
                    <div className="relative mt-0.5 shrink-0">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={formData.sectors.includes(sector.value)}
                        onChange={() => handleSectorChange(sector.value)}
                      />
                      <div className={`w-4 h-4 border ${formData.sectors.includes(sector.value) ? 'bg-black border-black' : 'border-[#E5E5E5] bg-white'} flex items-center justify-center`}>
                        {formData.sectors.includes(sector.value) && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span className="text-sm text-[#1A1A1A] leading-relaxed">{sector.label}</span>
                  </label>
                ))}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <Button type="submit" variant="gold" className="w-full py-4 h-auto">
                Request Platform Briefing
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
