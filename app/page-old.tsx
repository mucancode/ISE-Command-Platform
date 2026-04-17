import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  const sectors = [
    { name: 'Police Command', href: '/police-command', color: 'bg-navy' },
    { name: 'Interior Command', href: '/interior-command', color: 'bg-blue-700' },
    { name: 'National Defence', href: '/national-defence', color: 'bg-green-800' },
    { name: 'Agriculture', href: '/agriculture', color: 'bg-green-600' },
    { name: 'Judiciary', href: '/judiciary', color: 'bg-purple-800' },
    { name: 'Finance', href: '/finance', color: 'bg-blue-900' }
  ];

  return (
    <>
      {/* Hero Section - ISE Style */}
      <section className="relative pt-20 pb-12 md:pt-24 md:pb-16" data-reveal="section">
        <div className="section-container-wide">
          {/* Logo - Enlarged to 600x225 */}
          <div className="flex justify-center mb-16" data-reveal="text">
            <div className="text-center">
              <div className="w-[600px] h-[225px] mx-auto bg-gradient-to-r from-navy to-blue-600 rounded-2xl flex items-center justify-center text-white text-8xl font-bold shadow-2xl">
                ISE
              </div>
            </div>
          </div>

          {/* Headline with underlined blue text */}
          <div className="max-w-5xl mx-auto text-center mb-8 px-4" data-reveal="text" data-delay="120">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-6">
              We build the operating systems that{' '}
              <span className="font-bold underline decoration-2 underline-offset-8" style={{ color: '#2E5BA6' }}>
                secure, govern and sustain
              </span>{' '}
              the modern African state.
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-text-secondary max-w-3xl mx-auto">
              Connecting disparate data streams into a single source of truth for border 
              integrity and domestic safety operations.
            </p>
          </div>

          {/* YouTube Video Embed */}
          <div className="relative max-w-6xl mx-auto mt-12" data-reveal="image" data-delay="300">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black shadow-2xl border-4 border-gray-200">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/2Zt12eT3VkI?si=05O5E_eXsJxzDkZB"
                title="ISE POLICE COMMAND - Next-generation law enforcement platform"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
            <p className="text-center mt-4 text-sm text-text-secondary">
              ISE POLICE COMMAND is a next-generation law enforcement platform. Rugged, mobile and intelligent.
            </p>
          </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section id="sectors" className="py-20 md:py-32 scroll-mt-20 bg-gray-50/30" data-reveal="section">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-20" data-reveal="text">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">
              Platform Capabilities
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-text-secondary">
              Deploy enterprise-grade platforms across critical government functions.
            </p>
          </div>

          {/* Sector Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectors.map((sector, index) => (
              <Link
                key={sector.href}
                href={sector.href}
                data-reveal="card"
                data-stagger={index}
                className={`${sector.color} text-white p-8 rounded-xl hover:opacity-90 transition-all card-hover`}
              >
                <h3 className="text-2xl font-bold mb-3">{sector.name}</h3>
                <p className="text-white/80 leading-relaxed">
                  Enterprise-grade digital infrastructure for {sector.name.toLowerCase()} operations
                </p>
              </Link>
            ))}
          </div>

          {/* Link to Modules Page */}
          <div className="text-center mt-20" data-reveal="text" data-delay="200">
            <Link 
              href="/modules"
              className="inline-flex items-center gap-2 text-navy font-semibold text-lg hover:gap-3 transition-all"
            >
              <span>Explore All Platform Modules</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 md:py-32" data-reveal="section">
        <div className="section-container text-center">
          <div className="max-w-3xl mx-auto">
            <p className="overline mb-6 text-racing-green" data-reveal="text">TRUSTED BY GOVERNMENTS</p>
            <h2 className="text-4xl md:text-5xl font-medium mb-8" data-reveal="text" data-delay="120">
              Built for sovereign-grade operations
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-text-secondary mb-12" data-reveal="text" data-delay="200">
              Our platforms power critical infrastructure across multiple African nations, 
              delivering reliable, secure, and scalable solutions for government operations.
            </p>
            <div data-reveal="text" data-delay="300">
              <Link href="/about" className="btn-primary text-lg px-8 py-4 inline-block">
                Learn About Our Approach
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
