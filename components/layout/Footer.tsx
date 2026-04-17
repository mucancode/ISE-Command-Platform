import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="text-white" style={{ background: '#000000', borderTop: '2px solid #C9A84C' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="md:col-span-1">
            <div
              className="font-heading font-bold text-white text-sm tracking-widest uppercase mb-3"
            >
              ISE Command Platform
            </div>
            <div className="text-sm mb-4 tracking-widest uppercase font-bold" style={{ color: '#C9A84C' }}>
              Securing. Governing. Growing.
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              The sovereign operating system for national security, governance, and growth across Africa.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-widest mb-5"
              style={{ color: '#C9A84C' }}
            >
              Platform
            </h3>
            <ul className="space-y-3 text-sm text-white/50">
              <li><Link href="/platform" className="hover:text-white transition-colors">Architecture</Link></li>
              <li><Link href="/#sectors" className="hover:text-white transition-colors">Twelve Pillars</Link></li>
              <li><Link href="/platform#core-services" className="hover:text-white transition-colors">Core Services</Link></li>
            </ul>
          </div>

          {/* Pillars */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-widest mb-5"
              style={{ color: '#C9A84C' }}
            >
              Pillars
            </h3>
            <ul className="space-y-3 text-sm text-white/50">
              <li><Link href="/pillars/police" className="hover:text-white transition-colors">Police Command</Link></li>
              <li><Link href="/pillars/military" className="hover:text-white transition-colors">Military Command</Link></li>
              <li><Link href="/pillars/health" className="hover:text-white transition-colors">Health Command</Link></li>
              <li><Link href="/pillars/presidential" className="hover:text-white transition-colors">Presidential Command</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-widest mb-5"
              style={{ color: '#C9A84C' }}
            >
              Company
            </h3>
            <ul className="space-y-3 text-sm text-white/50 mb-8">
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/media" className="hover:text-white transition-colors">Media</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
            <div className="text-sm text-white/40 space-y-1">
              <p className="text-white/70 font-semibold text-xs uppercase tracking-wider mb-2">Intelligent Enterprise Solutions</p>
              <p>47 Shanzu Road</p>
              <p>Nairobi, Kenya</p>
              <p className="mt-2">info@intelligentso.com</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-xs text-white/30 uppercase tracking-widest">
            © 2026 Intelligent Enterprise Solutions. All rights reserved.
          </p>
          <p className="text-xs text-white/20 uppercase tracking-widest">
            ISE Command Platform
          </p>
        </div>
      </div>
    </footer>
  );
}
