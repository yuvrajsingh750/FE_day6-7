'use client';

import { useState } from 'react';

import CountryCard from '@/components/CountryCard';
import { useCountries } from '@/hooks/useCountries';
import { useCountryStore } from '@/store/countryStore';

export default function CountriesPage() {
  const [limit, setLimit] = useState(24);
  const search = useCountryStore((s) => s.search);
  const setSearch = useCountryStore((s) => s.setSearch);
  const clearAll = useCountryStore((s) => s.clearAll);
  const { countries, isLoading, isError, error, refetch } = useCountries();

  const shown = countries.slice(0, limit);

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Countries</h1>
        <div className="flex gap-2">
          <input
            className="border px-2 py-1 text-sm"
            placeholder="search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setLimit(24);
            }}
          />
          <button
            type="button"
            className="border px-2 py-1 text-sm"
            onClick={clearAll}
          >
            clear
          </button>
        </div>
      </div>

      {isLoading && <p>loading...</p>}
      {isError && (
        <p className="text-red-600">
          failed to fetch.{' '}
          <button type="button" className="underline" onClick={() => refetch()}>
            retry
          </button>
          {error instanceof Error ? ` (${error.message})` : null}
        </p>
      )}

      {!isLoading && !isError && shown.length === 0 && <p>nothing found</p>}

      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {shown.map((c) => (
          <CountryCard key={c.id} country={c} />
        ))}
      </div>

      {limit < countries.length && (
        <button
          type="button"
          className="mt-4 border px-3 py-1 text-sm"
          onClick={() => setLimit((n) => n + 24)}
        >
          show more
        </button>
      )}
    </>
  );
}
