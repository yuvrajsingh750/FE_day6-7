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
      <div className="page-toolbar">
        <h1 className="page-title">Countries</h1>
        <div className="toolbar-actions">
          <input
            type="search"
            placeholder="search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setLimit(24);
            }}
          />
          <button type="button" className="btn" onClick={clearAll}>
            clear
          </button>
        </div>
      </div>

      {isLoading && <p>loading...</p>}
      {isError && (
        <p className="error-text">
          failed to fetch.{' '}
          <button type="button" className="btn-link" onClick={() => refetch()}>
            retry
          </button>
          {error instanceof Error ? ` (${error.message})` : null}
        </p>
      )}

      {!isLoading && !isError && shown.length === 0 && <p>nothing found</p>}

      <div className="country-grid">
        {shown.map((c) => (
          <CountryCard key={c.id} country={c} />
        ))}
      </div>

      {limit < countries.length && (
        <button
          type="button"
          className="btn show-more"
          onClick={() => setLimit((n) => n + 24)}
        >
          show more
        </button>
      )}
    </>
  );
}
