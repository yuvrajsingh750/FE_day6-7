'use client';

import Image from 'next/image';
import Link from 'next/link';

import { useCountryStore } from '@/store/countryStore';
import type { CountryItem } from '@/types/country';

function pop(n: number) {
  return n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : n.toLocaleString();
}

export default function CountryCard({ country }: { country: CountryItem }) {
  const selected = useCountryStore((s) => s.selected);
  const pickCountry = useCountryStore((s) => s.pickCountry);
  const isSelected = selected?.id === country.id;

  return (
    <article className={`country-card${isSelected ? ' selected' : ''}`}>
      <button
        type="button"
        className="country-card-btn"
        onClick={() => pickCountry(country)}
      >
        <div className="country-card-body">
          <Image
            src={country.flag}
            alt=""
            width={44}
            height={30}
            className="country-flag"
          />
          <div>
            <h3 className="country-name">{country.name}</h3>
            <p className="country-meta">
              {country.capital} · {country.region}
            </p>
            <p className="country-pop">{pop(country.population)}</p>
          </div>
        </div>
      </button>
      <Link href="/map" className="text-link card-map-link">
        view on map
      </Link>
    </article>
  );
}
