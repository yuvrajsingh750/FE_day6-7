import Link from 'next/link';

export default function Home() {
  return (
    <section className="home-intro">
      <h1 className="page-title">Countries</h1>
      <p>
        Browse countries, search by name or capital, then check where they sit
        on the map.
      </p>
      <div className="home-links">
        <Link href="/countries" className="btn btn-primary">
          open list
        </Link>
        <Link href="/map" className="btn">
          open map
        </Link>
      </div>
    </section>
  );
}
