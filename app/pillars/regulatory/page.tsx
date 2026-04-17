import Link from 'next/link';

export default function PillarPage() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">PILLAR PAGE</h1>
          <p className="text-xl text-gray-700 mb-8">
            This pillar page is under construction. Please see the Police Command page for a complete example.
          </p>
          <Link href="/pillars/police" className="inline-block px-8 py-4 bg-black text-white rounded-lg hover:opacity-90">
            View Police Command Example
          </Link>
        </div>
      </section>
    </div>
  );
}
