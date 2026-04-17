'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const navigation = [
    { label: 'Platform', href: '/platform' },
    { label: 'Pillars', href: '/#sectors' },
    { label: 'Media', href: '/media' },
    { label: 'About', href: '/about' },
  ];

  const handlePillarsClick = (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      const element = document.getElementById('sectors');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">

          {/* Logo image */}
          <Link href="/" className="flex items-center">
            <img
              src="/images/ISE_Sovereign_logo.jpg"
              alt="ISE — Intelligent Sovereign Ecosystem"
              className="h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {navigation.map((item) => (
              item.label === 'Pillars' ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handlePillarsClick}
                  className="text-[#1A1A1A] hover:text-black text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[#1A1A1A] hover:text-black text-xs font-bold uppercase tracking-widest transition-colors"
                >
                  {item.label}
                </Link>
              )
            ))}
            <Link
              href="/contact"
              className="px-5 py-2 text-xs font-bold uppercase tracking-widest transition-colors"
              style={{ background: '#C9A84C', color: '#000000' }}
            >
              Contact
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-[#1A1A1A]">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
