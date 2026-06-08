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

  return (
    <article
      className={`border p-3 ${selected?.id === country.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}
    >
      <button
        type="button"
        className="w-full text-left"
        onClick={() => pickCountry(country)}
      >
        <div className="flex gap-3">
          <Image
            src={country.flag}
            alt=""
            width={44}
            height={30}
            className="border object-cover"
          />
          <div>
            <h3 className="font-medium">{country.name}</h3>
            <p className="text-sm text-gray-600">
              {country.capital} · {country.region}
            </p>
            <p className="text-xs text-gray-500">{pop(country.population)}</p>
          </div>
        </div>
      </button>
      <Link
        href="/map"
        className="mt-2 inline-block text-xs text-blue-700 underline"
      >
        view on map
      </Link>
    </article>
  );
}
