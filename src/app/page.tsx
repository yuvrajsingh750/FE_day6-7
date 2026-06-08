import Link from 'next/link';

export default function Home() {
  return (
    <section>
      <h1 className="text-2xl font-bold">Countries</h1>
      <p className="mt-2 max-w-lg text-gray-700">
        Browse countries, search by name or capital, then check where they sit
        on the map.
      </p>
      <div className="mt-6 flex gap-3 text-sm">
        <Link href="/countries" className="bg-black px-3 py-2 text-white">
          open list
        </Link>
        <Link href="/map" className="border px-3 py-2">
          open map
        </Link>
      </div>
    </section>
  );
}
